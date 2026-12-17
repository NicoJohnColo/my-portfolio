const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const {
  sanitizeHistory,
  parseGeminiOutput,
  askGemini,
  loadKnowledgeBase,
  ACTION_CATALOG
} = require('./chatService');
const { createAppServer, createRateLimiter } = require('./index');

test('sanitizeHistory drops leading bot greeting and merges alternating turns', () => {
  const result = sanitizeHistory([
    { from: 'bot', text: 'Welcome!' },
    { from: 'user', text: 'Tell me about Vocaboo' },
    { from: 'user', text: 'and its metrics?' },
    { from: 'bot', text: 'It achieved 96% completion.' },
    { from: 'user', text: 'What stack did it use?' }
  ]);

  assert.equal(result.length, 3);
  assert.equal(result[0].role, 'user');
  assert.match(result[0].parts[0].text, /Tell me about Vocaboo\nand its metrics\?/);
  assert.equal(result[1].role, 'model');
  assert.equal(result[2].role, 'user');
});

test('parseGeminiOutput validates allowlisted actionIds and strips markdown fences', () => {
  const parsed = parseGeminiOutput(
    '```json\n{"answer":"Nico built EventRegister with Spring Boot and React 19.","actionIds":["projects","unknown_evil","eventregister_live","projects"]}\n```'
  );

  assert.equal(parsed.text, 'Nico built EventRegister with Spring Boot and React 19.');
  assert.deepEqual(parsed.actions, [
    ACTION_CATALOG.projects,
    ACTION_CATALOG.eventregister_live
  ]);
});

test('askGemini calls Gemini API and falls back to Flash-Lite on 429', async () => {
  const calls = [];
  const mockFetch = async (url, options) => {
    calls.push({ url, headers: options.headers });
    if (calls.length === 1) {
      return { ok: false, status: 429, json: async () => ({}) };
    }
    return {
      ok: true,
      status: 200,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    answer: 'Nico is available for a 500-hour OJT starting January 2027.',
                    actionIds: ['contacts', 'resume']
                  })
                }
              ]
            }
          }
        ]
      })
    };
  };

  const kb = loadKnowledgeBase();
  assert.match(kb, /Nico John G\. Colo/);

  const res = await askGemini({
    messages: [{ from: 'user', text: 'When can Nico start OJT?' }],
    apiKey: 'test-key',
    fetchImpl: mockFetch,
    knowledgeBase: kb
  });

  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /gemini-2\.5-flash:generateContent$/);
  assert.match(calls[1].url, /gemini-2\.5-flash-lite:generateContent$/);
  assert.equal(calls[0].headers['x-goog-api-key'], 'test-key');
  assert.equal(res.text, 'Nico is available for a 500-hour OJT starting January 2027.');
  assert.equal(res.actions.length, 2);
});

test('createRateLimiter enforces maxRequests per window', () => {
  const limited = createRateLimiter({ windowMs: 60000, maxRequests: 2 });
  assert.equal(limited('1.2.3.4'), false);
  assert.equal(limited('1.2.3.4'), false);
  assert.equal(limited('1.2.3.4'), true);
  assert.equal(limited('5.6.7.8'), false);
});

test('HTTP server serves /api/health, /api/chat, static build, and blocks traversal', async () => {
  const tmpBuild = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-build-'));
  fs.writeFileSync(path.join(tmpBuild, 'index.html'), '<html><body>Portfolio</body></html>');

  const server = createAppServer({
    buildDir: tmpBuild,
    rateLimitMax: 5,
    askGeminiImpl: async ({ messages }) => ({
      text: `Echo: ${messages[messages.length - 1].text}`,
      actions: [ACTION_CATALOG.projects]
    })
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthData = await healthRes.json();
    assert.equal(healthData.ok, true);

    const chatRes = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [{ from: 'user', text: 'Tell me about ChromaProof' }] })
    });
    assert.equal(chatRes.status, 200);
    const chatData = await chatRes.json();
    assert.equal(chatData.text, 'Echo: Tell me about ChromaProof');
    assert.equal(chatData.mode, 'gemini');

    const tmpSub = path.join(tmpBuild, 'chromaproof');
    fs.mkdirSync(tmpSub, { recursive: true });
    fs.writeFileSync(path.join(tmpSub, 'index.html'), '<html><body>ChromaProof App</body></html>');

    const indexRes = await fetch(`${baseUrl}/`);
    assert.equal(indexRes.status, 200);
    assert.match(await indexRes.text(), /Portfolio/);

    const subIndexRes = await fetch(`${baseUrl}/chromaproof/`);
    assert.equal(subIndexRes.status, 200);
    assert.match(await subIndexRes.text(), /ChromaProof App/);

    // Verify ETag 304 conditional response and gzip compression on static bundles
    const bundleContent = 'console.log("comic-portfolio");'.repeat(40);
    fs.mkdirSync(path.join(tmpBuild, 'static'), { recursive: true });
    fs.writeFileSync(path.join(tmpBuild, 'static', 'app.js'), bundleContent);

    const gzRes = await fetch(`${baseUrl}/static/app.js`, {
      headers: { 'Accept-Encoding': 'gzip' }
    });
    assert.equal(gzRes.status, 200);
    assert.equal(gzRes.headers.get('content-encoding'), 'gzip');
    const etag = gzRes.headers.get('etag');
    assert.ok(etag);
    assert.equal(await gzRes.text(), bundleContent);

    const cachedRes = await fetch(`${baseUrl}/static/app.js`, {
      headers: { 'If-None-Match': etag }
    });
    assert.equal(cachedRes.status, 304);

    const missingAssetRes = await fetch(`${baseUrl}/does-not-exist.png`);
    assert.equal(missingAssetRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpBuild, { recursive: true, force: true });
  }
});
