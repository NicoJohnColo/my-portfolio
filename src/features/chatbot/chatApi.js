import { findAnswer } from '../../data/faqData';

const CHAT_ENDPOINT = '/api/chat';
const CLIENT_TIMEOUT_MS = 16000;

/**
 * Requests an AI reply from the backend Gemini proxy and falls back to the
 * local weighted FAQ matcher whenever the API is unconfigured, rate-limited,
 * or unreachable.
 */
export async function requestBotReply(userText, history, externalSignal) {
  const payloadMessages = [...history, { from: 'user', text: userText }]
    .filter((msg) => msg && (msg.from === 'user' || msg.from === 'bot') && typeof msg.text === 'string')
    .slice(-8)
    .map((msg) => ({ from: msg.from, text: msg.text }));

  if (typeof fetch !== 'function') {
    return findAnswer(userText);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException('Aborted', 'AbortError');
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const response = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: payloadMessages }),
      signal: controller.signal
    });

    if (!response.ok) {
      return findAnswer(userText);
    }

    const data = await response.json();
    if (typeof data?.text === 'string' && data.text.trim()) {
      return {
        text: data.text.trim(),
        actions: Array.isArray(data.actions) ? data.actions : []
      };
    }
  } catch (err) {
    if (err && err.name === 'AbortError' && externalSignal?.aborted) {
      throw err;
    }
  } finally {
    clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }

  return findAnswer(userText);
}
