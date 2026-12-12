const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DEFAULT_INBOX_FILE = path.resolve(__dirname, 'data', 'contact-submissions.jsonl');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanField(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

/**
 * Validates and normalizes an incoming contact form payload.
 * Returns { filtered: true } when an automated honeypot field is populated.
 */
function validateContactPayload(body) {
  if (!body || typeof body !== 'object') {
    const err = new Error('Invalid contact payload.');
    err.statusCode = 400;
    throw err;
  }

  // Silent filter if hidden honeypot field is filled by automated spam
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { filtered: true };
  }

  const name = cleanField(body.name, 100);
  const email = cleanField(body.email, 160);
  const subject = cleanField(body.subject, 160) || 'Portfolio Inquiry';
  const message = cleanField(body.message, 2500);

  if (name.length < 2) {
    const err = new Error('Please enter your name (at least 2 characters).');
    err.statusCode = 400;
    throw err;
  }

  if (!EMAIL_PATTERN.test(email)) {
    const err = new Error('Please enter a valid email address.');
    err.statusCode = 400;
    throw err;
  }

  if (message.length < 10) {
    const err = new Error('Please enter a short message (at least 10 characters).');
    err.statusCode = 400;
    throw err;
  }

  return { filtered: false, name, email, subject, message };
}

function appendInboxRecord(inboxFile, record) {
  const dir = path.dirname(inboxFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.appendFileSync(inboxFile, `${JSON.stringify(record)}\n`, 'utf8');
}

/**
 * Records every validated contact submission to disk and forwards it to Resend
 * or a configured webhook when credentials are present in the environment.
 */
async function deliverContactMessage(
  body,
  {
    ip = 'unknown',
    inboxFile = DEFAULT_INBOX_FILE,
    fetchImpl = typeof fetch === 'function' ? fetch : null,
    env = process.env
  } = {}
) {
  const validated = validateContactPayload(body);
  const id = `msg_${crypto.randomBytes(6).toString('hex')}`;

  if (validated.filtered) {
    return { ok: true, id, mode: 'filtered' };
  }

  const record = {
    id,
    receivedAt: new Date().toISOString(),
    name: validated.name,
    email: validated.email,
    subject: validated.subject,
    message: validated.message,
    ip
  };

  appendInboxRecord(inboxFile, record);

  const toEmail = env.CONTACT_TO_EMAIL || 'nicojohncolo26@gmail.com';
  const resendKey = (env.RESEND_API_KEY || '').trim();
  const webhookUrl = (env.CONTACT_WEBHOOK_URL || '').trim();

  if (resendKey && fetchImpl) {
    const fromEmail = env.CONTACT_FROM_EMAIL || 'Portfolio Dispatch <onboarding@resend.dev>';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: record.email,
          subject: `[Portfolio] ${record.subject} — ${record.name}`,
          text: `From: ${record.name} <${record.email}>\nSubject: ${record.subject}\nReceived: ${record.receivedAt}\n\n${record.message}`
        }),
        signal: controller.signal
      });

      if (res.ok) {
        return { ok: true, id, mode: 'resend' };
      }
    } catch (err) {
      // Fall through cleanly — record is already persisted to inboxFile
    } finally {
      clearTimeout(timer);
    }
  }

  if (webhookUrl && fetchImpl) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetchImpl(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `**New Portfolio Dispatch** (${record.id})\n**From:** ${record.name} (${record.email})\n**Subject:** ${record.subject}\n\n${record.message}`,
          ...record
        }),
        signal: controller.signal
      });

      if (res.ok) {
        return { ok: true, id, mode: 'webhook' };
      }
    } catch (err) {
      // Fall through cleanly — record is already persisted to inboxFile
    } finally {
      clearTimeout(timer);
    }
  }

  return { ok: true, id, mode: 'inbox_log' };
}

module.exports = {
  DEFAULT_INBOX_FILE,
  validateContactPayload,
  deliverContactMessage
};
