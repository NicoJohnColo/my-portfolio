const test = require('node:test');
const assert = require('node:assert/strict');
const {
  FALLBACK_EVENTS,
  clearGithubTelemetryCache,
  fetchGithubTelemetry,
  formatGithubEvents
} = require('./githubService');
const { createAppServer } = require('./index');

test('formatGithubEvents parses PushEvent and PullRequestEvent entries cleanly', () => {
  const events = formatGithubEvents([
    {
      id: '101',
      type: 'PushEvent',
      repo: { name: 'NicoJohnColo/my-portfolio' },
      payload: {
        ref: 'refs/heads/main',
        commits: [{ message: 'feat: add role lens switcher\n\ndetailed body' }]
      },
      created_at: '2026-12-12T10:00:00Z'
    },
    {
      id: '102',
      type: 'WatchEvent',
      repo: { name: 'other/ignored' }
    },
    {
      id: '103',
      type: 'PullRequestEvent',
      repo: { name: 'NicoJohnColo/Vocaboo' },
      payload: {
        action: 'opened',
        pull_request: {
          title: 'Tune HikariCP pool size',
          html_url: 'https://github.com/NicoJohnColo/Vocaboo/pull/12',
          head: { ref: 'deploymentV2.0' }
        }
      },
      created_at: '2026-12-11T09:00:00Z'
    }
  ]);

  assert.equal(events.length, 2);
  assert.deepEqual(events[0], {
    id: '101',
    type: 'PushEvent',
    repo: 'NicoJohnColo/my-portfolio',
    branch: 'main',
    summary: 'feat: add role lens switcher',
    url: 'https://github.com/NicoJohnColo/my-portfolio',
    createdAt: '2026-12-12T10:00:00Z'
  });
  assert.equal(events[1].url, 'https://github.com/NicoJohnColo/Vocaboo/pull/12');
});

test('fetchGithubTelemetry caches live responses and falls back cleanly on network errors', async () => {
  clearGithubTelemetryCache();
  let calls = 0;

  const mockFetch = async () => {
    calls += 1;
    return {
      ok: true,
      json: async () => [
        {
          id: '201',
          type: 'PushEvent',
          repo: { name: 'NicoJohnColo/ChromaProof' },
          payload: { ref: 'refs/heads/main', commits: [{ message: 'Add Smart Fix L contrast audit' }] },
          created_at: '2026-12-12T12:00:00Z'
        }
      ]
    };
  };

  let fakeNow = 1000;
  const first = await fetchGithubTelemetry({ handle: 'NicoJohnColo', fetchImpl: mockFetch, now: () => fakeNow });
  assert.equal(first.source, 'live');
  assert.equal(first.cached, false);
  assert.equal(first.events.length, 1);

  fakeNow += 5000;
  const second = await fetchGithubTelemetry({ handle: 'NicoJohnColo', fetchImpl: mockFetch, now: () => fakeNow });
  assert.equal(second.cached, true);
  assert.equal(calls, 1);

  clearGithubTelemetryCache();
  const offline = await fetchGithubTelemetry({
    handle: 'NicoJohnColo',
    fetchImpl: async () => {
      throw new Error('offline');
    }
  });
  assert.equal(offline.source, 'snapshot');
  assert.deepEqual(offline.events, FALLBACK_EVENTS);
});

test('HTTP server serves /api/github telemetry cleanly', async () => {
  const server = createAppServer({
    fetchGithubImpl: async () => ({
      source: 'live',
      cached: false,
      events: [
        {
          id: 'evt-1',
          type: 'PushEvent',
          repo: 'NicoJohnColo/my-portfolio',
          branch: 'main',
          summary: 'Shipped live telemetry',
          url: 'https://github.com/NicoJohnColo/my-portfolio',
          createdAt: '2026-12-13T00:00:00Z'
        }
      ]
    })
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/github`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.source, 'live');
    assert.equal(body.events[0].summary, 'Shipped live telemetry');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
