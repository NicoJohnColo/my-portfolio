import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Chatbot.css';
import {
  BOT_NAME,
  GREETING_MESSAGE,
  QUICK_REPLIES,
  getAnswerById
} from '../../data/faqData';
import { requestBotReply } from './chatApi';
import ActionLink from '../../shared/components/ActionLink';
import NicoAvatar from '../../shared/components/NicoAvatar';
import useEscapeKey from '../../shared/hooks/useEscapeKey';
import { playComicPop, playComicZap, playSheetClose } from '../../shared/utils/comicSfx';

const TYPING_DELAY_MS = 600;

const Chatbot = ({ isOpen, onToggle, onNavigate }) => {
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: GREETING_MESSAGE.text, actions: GREETING_MESSAGE.actions }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [isLauncherHovered, setIsLauncherHovered] = useState(false);

  const nextId = useRef(2);
  const timerRef = useRef(null);
  const abortRef = useRef(null);
  const requestSeqRef = useRef(0);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  const handleClose = useCallback(() => {
    playSheetClose();
    onToggle(false);
  }, [onToggle]);
  useEscapeKey(isOpen, handleClose);

  // Keep the newest message in view (scroll the chat box only, never the page)
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping, isOpen]);

  // Focus the input when the chat opens
  useEffect(() => {
    if (!isOpen) return undefined;
    setHasOpenedOnce(true);
    const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 150);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Clear any pending bot reply or active request on unmount
  useEffect(() => () => {
    clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();
  }, []);

  const pushMessage = useCallback((msg) => {
    setMessages((prev) => [...prev, { id: nextId.current++, ...msg }]);
  }, []);

  const reply = useCallback(
    (userText, getResponse) => {
      const reqId = ++requestSeqRef.current;
      if (abortRef.current) abortRef.current.abort();
      pushMessage({ from: 'user', text: userText });
      setIsTyping(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (reqId !== requestSeqRef.current) return;
        const response = getResponse();
        setIsTyping(false);
        pushMessage({ from: 'bot', text: response.text, actions: response.actions });
      }, TYPING_DELAY_MS);
    },
    [pushMessage]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;
    playComicZap();
    setInput('');
    const historySnapshot = messages;
    pushMessage({ from: 'user', text });
    setIsTyping(true);
    clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();

    const controller = new AbortController();
    abortRef.current = controller;
    const reqId = ++requestSeqRef.current;

    try {
      const response = await requestBotReply(text, historySnapshot, controller.signal);
      if (reqId !== requestSeqRef.current || controller.signal.aborted) return;
      setIsTyping(false);
      pushMessage({ from: 'bot', text: response.text, actions: response.actions });
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      if (reqId === requestSeqRef.current) {
        setIsTyping(false);
      }
    }
  };

  const handleQuickReply = (chip) => {
    if (isTyping) return;
    reply(chip.label, () => getAnswerById(chip.id));
  };

  const handleReset = () => {
    requestSeqRef.current += 1;
    clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();
    setIsTyping(false);
    nextId.current = 2;
    setMessages([
      { id: 1, from: 'bot', text: GREETING_MESSAGE.text, actions: GREETING_MESSAGE.actions }
    ]);
  };

  return (
    <div className={`chatbot-widget ${isOpen ? 'is-open' : ''}`}>
      {/* Chat window */}
      <section
        id="chatbot-panel"
        className={`chatbot-panel ${isOpen ? 'chatbot-panel-open' : ''}`}
        role="dialog"
        aria-label={`${BOT_NAME} chat assistant`}
        aria-hidden={!isOpen}
      >
        <header className="chatbot-header">
          <div className="chatbot-avatar-frame" aria-hidden="true">
            <NicoAvatar
              size={44}
              variant="badge"
              isThinking={isTyping}
              isExcited={isLauncherHovered}
            />
          </div>
          <div className="chatbot-title-block">
            <div className="chatbot-title-row">
              <span className="chatbot-title">{BOT_NAME}</span>
              <span className="chatbot-mode-badge">HERO AI</span>
            </div>
            <span className="chatbot-status">
              <i className={`chatbot-status-dot ${isTyping ? 'is-thinking' : ''}`} />{' '}
              {isTyping ? 'THINKING...' : 'ONLINE • ASK ME ANYTHING'}
            </span>
          </div>
          <button
            type="button"
            className="chatbot-icon-btn"
            onClick={handleReset}
            aria-label="Restart conversation"
            title="Restart conversation"
            tabIndex={isOpen ? 0 : -1}
          >
            ↺
          </button>
          <button
            type="button"
            id="chatbot-close"
            className="chatbot-icon-btn"
            onClick={handleClose}
            aria-label="Close chat"
            tabIndex={isOpen ? 0 : -1}
          >
            ✕
          </button>
        </header>

        <div className="chatbot-messages" ref={scrollRef} aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`chatbot-row chatbot-row-${m.from}`}>
              <div className={`chatbot-bubble chatbot-bubble-${m.from}`}>
                <span className="chatbot-sender-label" aria-hidden="true">
                  {m.from === 'bot' ? `${BOT_NAME} ⚡` : 'YOU'}
                </span>
                <p>{m.text}</p>
                {m.actions && m.actions.length > 0 && (
                  <div className="chatbot-actions">
                    {m.actions.map((action, idx) => (
                      <ActionLink
                        key={`${m.id}-${idx}`}
                        action={action}
                        className="chatbot-action-btn"
                        onNavigate={onNavigate}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="chatbot-row chatbot-row-bot">
              <div className="chatbot-bubble chatbot-bubble-bot chatbot-typing" aria-label="Typing">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>

        <div className="chatbot-quick" aria-label="Suggested prompts">
          {QUICK_REPLIES.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className="chatbot-chip"
              onClick={() => {
                playComicPop();
                handleQuickReply(chip);
              }}
              disabled={isTyping}
              tabIndex={isOpen ? 0 : -1}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <form className="chatbot-form" onSubmit={handleSubmit}>
          <input
            id="chatbot-input"
            ref={inputRef}
            type="text"
            className="chatbot-input"
            placeholder="Ask about Vocaboo, OJT, skills..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={300}
            autoComplete="off"
            aria-label="Type your question"
            tabIndex={isOpen ? 0 : -1}
          />
          <button
            type="submit"
            className="chatbot-send"
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
            tabIndex={isOpen ? 0 : -1}
          >
            SEND ⚡
          </button>
        </form>
      </section>

      {/* Floating launcher */}
      <button
        type="button"
        id="chatbot-launcher"
        className={`chatbot-launcher ${isOpen ? 'chatbot-launcher-open' : ''} ${hasOpenedOnce ? '' : 'chatbot-launcher-pulse'}`}
        onClick={() => {
          if (isOpen) {
            playSheetClose();
          } else {
            playComicPop();
          }
          onToggle(!isOpen);
        }}
        onMouseEnter={() => setIsLauncherHovered(true)}
        onMouseLeave={() => setIsLauncherHovered(false)}
        aria-label={isOpen ? 'Close chat' : `Chat with ${BOT_NAME}`}
        title={isOpen ? 'Close chat' : `Ask ${BOT_NAME}`}
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
      >
        {isOpen ? (
          <span className="chatbot-launcher-x">✕</span>
        ) : (
          <>
            <NicoAvatar
              size={30}
              variant="badge"
              isExcited={isLauncherHovered}
              className="chatbot-launcher-avatar"
            />
            <span className="chatbot-launcher-tag">ASK ME!</span>
          </>
        )}
      </button>
    </div>
  );
};

export default React.memo(Chatbot);
