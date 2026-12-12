const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { validateContactPayload, deliverContactMessage } = require('./contactService');
const { createAppServer } = require('./index');

test('validateContactPayload validates fields, defaults subject, and filters honeypot', () => {
  assert.throws(() => validateContactPayload({ name: 'A', email: 'a@b.com', message: 'Hello world test' }), {
    statusCode: 400
  });
  assert.throws(() => validateContactPayload({ name: 'Alice', email: 'bad-email', message: 'Hello world test' }), {
    statusCode: 400
  });
  assert.throws(() => validateContactPayload({ name: 'Alice', email: 'alice@example.com', message: 'Short' }), {
    statusCode: 400
  });

  const clean = validateContactPayload({
    name: '  Alice  ',
    email: 'alice@example.com',
    message: 'Interested in discussing a January 2027 OJT role.'
  });
  assert.equal(clean.filtered, false);
  assert.equal(clean.name, 'Alice');
  assert.equal(clean.subject, 'Portfolio Inquiry');

  const bot = validateContactPayload({
    name: 'Spam',
    email: 'bot@spam.com',
    message: 'Buy something now please',
    website: 'http://spam.invalid'
  });
  assert.equal(bot.filtered, true);
});

test('deliverContactMessage logs submission to JSONL file and optionally dispatches via Resend', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-contact-'));
  const inboxFile = path.join(tmpDir, 'submissions.jsonl');

  try {
    const localResult = await deliverContactMessage(
      {
        name: 'Recruiter One',
        email: 'recruiter@company.ph',
        subject: 'OJT Interview',
        message: 'We would love to schedule a technical chat this week.'
      },
      { inboxFile, env: {} }
    );
    assert.equal(localResult.ok, true);
    assert.equal(localResult.mode, 'inbox_log');

    const lines = fs.readFileSync(inboxFile, 'utf8').trim().split('\n');
    assert.equal(lines.length, 1);
    assert.equal(JSON.parse(lines[0]).email, 'recruiter@company.ph');

    const sentRequests = [];
    const resendResult = await deliverContactMessage(
      {
        name: 'Recruiter Two',
        email: 'hiring@studio.com',
        subject: 'UI/UX Intern',
        message: 'Checking your availability starting January 2027.'
      },
      {
        inboxFile,
        env: { RESEND_API_KEY: 're_test_123', CONTACT_TO_EMAIL: 'nicojohncolo26@gmail.com' },
        fetchImpl: async (url, init) => {
          sentRequests.push({ url, init });
          return { ok: true, status: 200 };
        }
      }
    );

    assert.equal(resendResult.ok, true);
    assert.equal(resendResult.mode, 'resend');
    assert.equal(sentRequests.length, 1);
    assert.match(sentRequests[0].url, /resend\.com\/emails$/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('HTTP server exposes /api/contact with validation and rate limiting', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-contact-http-'));
  const server = createAppServer({
    buildDir: tmpDir,
    contactRateLimitMax: 2,
    deliverContactImpl: async (body) => {
      validateContactPayload(body);
      return { ok: true, id: 'msg_test', mode: 'inbox_log' };
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const badRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'X', email: 'bad', message: 'hi' })
    });
    assert.equal(badRes.status, 400);

    const okRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Maya Santos',
        email: 'maya@example.com',
        subject: 'Frontend OJT',
        message: 'Hi Nico, are you open to a quick intro call?'
      })
    });
    assert.equal(okRes.status, 201);
    const data = await okRes.json();
    assert.equal(data.ok, true);
    assert.equal(data.id, 'msg_test');

    const limitedRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Maya Santos',
        email: 'maya@example.com',
        message: 'Third request triggers contact rate limit cleanly.'
      })
    });
    assert.equal(limitedRes.status, 429);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
