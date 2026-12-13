const DEFAULT_HANDLE = 'NicoJohnColo';
const CACHE_TTL_MS = 10 * 60 * 1000;

const telemetryCache = new Map();

const FALLBACK_EVENTS = [
  {
    id: 'fb-1',
    type: 'PushEvent',
    repo: 'NicoJohnColo/my-portfolio',
    branch: 'main',
    summary: 'Refactored feature architecture, added NICO-BOT & contact APIs, showcase covers, and 9-angle sprite tracker',
    url: 'https://github.com/NicoJohnColo/my-portfolio',
    createdAt: '2026-12-12T16:53:00Z'
  },
  {
    id: 'fb-2',
    type: 'PushEvent',
    repo: 'NicoJohnColo/ChromaProof',
    branch: 'main',
    summary: 'Built OKLCH perceptual theme studio with live WCAG/APCA contrast checks & Smart Fix Lightness',
    url: 'https://github.com/NicoJohnColo/ChromaProof',
    createdAt: '2026-12-10T10:15:00Z'
  },
  {
    id: 'fb-3',
    type: 'PushEvent',
    repo: 'NicoJohnColo/Vocaboo',
    branch: 'deploymentV2.0',
    summary: 'Tuned HikariCP transaction pooler & @EntityGraph queries cleanly ahead of 79/79 QA sign-off',
    url: 'https://github.com/NicoJohnColo/Vocaboo',
    createdAt: '2026-12-07T08:40:00Z'
  }
];

function formatGithubEvents(rawEvents, limit = 4) {
  if (!Array.isArray(rawEvents)) return [];

  const supported = [];
  for (const ev of rawEvents) {
    if (!ev || !ev.repo?.name) continue;
    const repoName = ev.repo.name;
    const repoUrl = `https://github.com/${repoName}`;

    if (ev.type === 'PushEvent') {
      const ref = ev.payload?.ref || '';
      const branch = ref.replace(/^refs\/heads\//, '') || 'main';
      const commits = Array.isArray(ev.payload?.commits) ? ev.payload.commits : [];
      const firstMsg = commits[0]?.message?.split('\n')[0]?.trim();
      const summary =
        firstMsg ||
        `Pushed ${ev.payload?.size || commits.length || 1} update(s) to ${branch}`;
      supported.push({
        id: String(ev.id || `${repoName}-${ev.created_at}`),
        type: 'PushEvent',
        repo: repoName,
        branch,
        summary: summary.slice(0, 120),
        url: repoUrl,
        createdAt: ev.created_at || null
      });
    } else if (ev.type === 'CreateEvent' && ev.payload?.ref_type) {
      const refLabel = ev.payload.ref ? ` ${ev.payload.ref}` : '';
      supported.push({
        id: String(ev.id || `${repoName}-${ev.created_at}`),
        type: 'CreateEvent',
        repo: repoName,
        branch: ev.payload.ref || 'main',
        summary: `Created ${ev.payload.ref_type}${refLabel}`,
        url: repoUrl,
        createdAt: ev.created_at || null
      });
    } else if (ev.type === 'PullRequestEvent' && ev.payload?.pull_request) {
      const pr = ev.payload.pull_request;
      supported.push({
        id: String(ev.id || `${repoName}-${ev.created_at}`),
        type: 'PullRequestEvent',
        repo: repoName,
        branch: pr.head?.ref || 'main',
        summary: `${ev.payload.action || 'updated'} PR: ${pr.title || 'Pull request'}`.slice(0, 120),
        url: pr.html_url || repoUrl,
        createdAt: ev.created_at || null
      });
    }

    if (supported.length >= limit) break;
  }

  return supported;
}

/**
 * Fetches and caches recent public GitHub push/PR telemetry with graceful snapshot fallback.
 */
async function fetchGithubTelemetry({
  handle = DEFAULT_HANDLE,
  fetchImpl = globalThis.fetch,
  cacheTtlMs = CACHE_TTL_MS,
  now = () => Date.now()
} = {}) {
  const safeHandle = String(handle || DEFAULT_HANDLE).replace(/[^a-zA-Z0-9-]/g, '') || DEFAULT_HANDLE;
  const cached = telemetryCache.get(safeHandle);
  const currentTime = now();

  if (cached && currentTime - cached.fetchedAt < cacheTtlMs) {
    return { ...cached.payload, cached: true };
  }

  if (typeof fetchImpl !== 'function') {
    return { source: 'snapshot', cached: false, events: FALLBACK_EVENTS };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetchImpl(
      `https://api.github.com/users/${encodeURIComponent(safeHandle)}/events/public?per_page=15`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'nico-john-colo-portfolio'
        },
        signal: controller.signal
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub status ${response.status}`);
    }

    const raw = await response.json();
    const events = formatGithubEvents(raw, 4);
    const payload = {
      source: events.length > 0 ? 'live' : 'snapshot',
      events: events.length > 0 ? events : FALLBACK_EVENTS
    };

    telemetryCache.set(safeHandle, { fetchedAt: currentTime, payload });
    return { ...payload, cached: false };
  } catch (err) {
    if (cached) {
      return { ...cached.payload, cached: true, stale: true };
    }
    return { source: 'snapshot', cached: false, events: FALLBACK_EVENTS };
  } finally {
    clearTimeout(timeoutId);
  }
}

function clearGithubTelemetryCache() {
  telemetryCache.clear();
}

module.exports = {
  FALLBACK_EVENTS,
  clearGithubTelemetryCache,
  fetchGithubTelemetry,
  formatGithubEvents
};
