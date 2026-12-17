const fs = require('fs');
const http = require('http');
const path = require('path');
const zlib = require('zlib');
const { askGemini, loadKnowledgeBase } = require('./chatService');
const { deliverContactMessage } = require('./contactService');
const { fetchGithubTelemetry } = require('./githubService');

const ROOT_DIR = path.resolve(__dirname, '..');
const DEFAULT_BUILD_DIR = path.join(ROOT_DIR, 'build');
const DEFAULT_ENV_PATH = path.join(ROOT_DIR, '.env');
const MAX_BODY_BYTES = 16 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

/**
 * Loads local .env key-value pairs without overwriting process environment variables.
 */
function loadEnvFile(envPath = DEFAULT_ENV_PATH) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    const rawValue = line.slice(eqIndex + 1).trim();
    const value = rawValue.replace(/^(['"])(.*)\1$/, '$2');
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

/**
 * Fixed-window per-IP rate limiter to protect Gemini free-tier daily/minute quotas.
 */
function createRateLimiter({ windowMs = 60 * 1000, maxRequests = 20 } = {}) {
  const hits = new Map();

  return function isRateLimited(ip) {
    const now = Date.now();
    if (hits.size > 1000) {
      for (const [key, entry] of hits.entries()) {
        if (now >= entry.resetAt) hits.delete(key);
      }
    }

    const existing = hits.get(ip);
    if (!existing || now >= existing.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return false;
    }

    existing.count += 1;
    return existing.count > maxRequests;
  };
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        const parseErr = new Error('Invalid JSON request body');
        parseErr.statusCode = 400;
        reject(parseErr);
      }
    });

    req.on('error', reject);
  });
}

const COMPRESSIBLE_EXTS = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt', '.map']);

function serveFile(req, res, filePath, stat) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl =
    ext === '.html' ? 'no-cache' : filePath.includes(`${path.sep}static${path.sep}`) ? 'public, max-age=31536000, immutable' : 'public, max-age=3600';
  const etag = `"${stat.size}-${Math.trunc(stat.mtimeMs).toString(36)}"`;

  const headers = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'ETag': etag,
    'Vary': 'Accept-Encoding',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  };

  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, headers);
    res.end();
    return;
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const shouldGzip =
    COMPRESSIBLE_EXTS.has(ext) && stat.size >= 512 && /\bgzip\b/i.test(acceptEncoding);

  if (shouldGzip) {
    headers['Content-Encoding'] = 'gzip';
  } else {
    headers['Content-Length'] = stat.size;
  }

  res.writeHead(200, headers);

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filePath);
  if (shouldGzip) {
    stream.pipe(zlib.createGzip({ level: 6 })).pipe(res);
  } else {
    stream.pipe(res);
  }
}

function serveStaticAsset(req, res, pathname, buildDir) {
  if (!fs.existsSync(buildDir)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Frontend build not found. Run "npm run build" first.');
    return;
  }

  let decodedPath = '/';
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch (err) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
  const resolved = path.resolve(buildDir, relativePath);

  if (resolved !== buildDir && !resolved.startsWith(buildDir + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(resolved)) {
    const stat = fs.statSync(resolved);
    if (stat.isFile()) {
      serveFile(req, res, resolved, stat);
      return;
    }
    if (stat.isDirectory()) {
      const subIndex = path.join(resolved, 'index.html');
      if (fs.existsSync(subIndex)) {
        const subStat = fs.statSync(subIndex);
        if (subStat.isFile()) {
          serveFile(req, res, subIndex, subStat);
          return;
        }
      }
    }
  }

  // Missing explicit file extension should 404 rather than silently returning HTML.
  if (path.extname(decodedPath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const indexPath = path.join(buildDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    const indexStat = fs.statSync(indexPath);
    serveFile(req, res, indexPath, indexStat);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
}

/**
 * Creates the HTTP server serving the CRA build and /api/chat Gemini proxy.
 */
function createAppServer({
  buildDir = DEFAULT_BUILD_DIR,
  askGeminiImpl = askGemini,
  deliverContactImpl = deliverContactMessage,
  fetchGithubImpl = fetchGithubTelemetry,
  rateLimitMax = 20,
  contactRateLimitMax = 6,
  rateLimitWindowMs = 60 * 1000
} = {}) {
  const isRateLimited = createRateLimiter({ windowMs: rateLimitWindowMs, maxRequests: rateLimitMax });
  const isContactRateLimited = createRateLimiter({
    windowMs: rateLimitWindowMs,
    maxRequests: contactRateLimitMax
  });

  return http.createServer(async (req, res) => {
    const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const { pathname } = requestUrl;

    if (pathname === '/api/health' && req.method === 'GET') {
      sendJson(res, 200, {
        ok: true,
        aiConfigured: Boolean(process.env.GEMINI_API_KEY),
        contactEmailConfigured: Boolean(process.env.RESEND_API_KEY || process.env.CONTACT_WEBHOOK_URL)
      });
      return;
    }

    if (pathname === '/api/github') {
      if (req.method !== 'GET') {
        sendJson(res, 405, { error: 'Method not allowed' });
        return;
      }

      const handle = requestUrl.searchParams.get('user') || undefined;
      const payload = await fetchGithubImpl({ handle });
      sendJson(res, 200, payload);
      return;
    }

    if (pathname === '/api/contact') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { error: 'Method not allowed' });
        return;
      }

      const clientIp = getClientIp(req);
      if (isContactRateLimited(clientIp)) {
        sendJson(res, 429, { error: 'Too many messages sent. Please wait a minute or email directly.' });
        return;
      }

      try {
        const body = await readJsonBody(req);
        const result = await deliverContactImpl(body, { ip: clientIp });
        sendJson(res, 201, result);
      } catch (err) {
        const status = err.statusCode || 500;
        if (status >= 500) {
          console.error('[api/contact]', err.message);
        }
        sendJson(res, status, { error: status === 400 ? err.message : 'Unable to process message right now.' });
      }
      return;
    }

    if (pathname === '/api/chat') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { error: 'Method not allowed' });
        return;
      }

      if (isRateLimited(getClientIp(req))) {
        sendJson(res, 429, { error: 'Too many requests. Please wait a moment and try again.' });
        return;
      }

      try {
        const body = await readJsonBody(req);
        const result = await askGeminiImpl({ messages: body.messages });
        sendJson(res, 200, {
          text: result.text,
          actions: result.actions,
          mode: 'gemini'
        });
      } catch (err) {
        const status = err.statusCode || 502;
        if (status >= 500) {
          console.error('[api/chat]', err.message);
        }
        sendJson(res, status, { error: status === 400 ? err.message : 'AI assistant unavailable' });
      }
      return;
    }

    if (pathname.startsWith('/api/')) {
      sendJson(res, 404, { error: 'Not found' });
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method Not Allowed');
      return;
    }

    serveStaticAsset(req, res, pathname, buildDir);
  });
}

if (require.main === module) {
  loadEnvFile();
  loadKnowledgeBase();
  const port = Number(process.env.PORT) || 5000;
  const server = createAppServer();
  server.listen(port, () => {
    console.log(`Portfolio server running on http://localhost:${port} (AI configured: ${Boolean(process.env.GEMINI_API_KEY)})`);
  });
}

module.exports = {
  createAppServer,
  createRateLimiter,
  loadEnvFile
};
