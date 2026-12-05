import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Chatbot.css';
import {
  BOT_NAME,
  GREETING_MESSAGE,
  QUICK_REPLIES,
  findAnswer,
  getAnswerById
} from '../data/faqData';

const TYPING_DELAY_MS = 600;

const Chatbot = ({ isOpen, onToggle, onNavigate }) => {
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: GREETING_MESSAGE.text, actions: GREETING_MESSAGE.actions }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);

  const nextId = useRef(2);
  const timerRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // Keep the newest message in view (scroll the chat box only, never the page)
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping, isOpen]);

  // Focus the input when the chat opens
  useEffect(() => {
    if (isOpen) {
      setHasOpenedOnce(true);
      const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 150);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Close with Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onToggle(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onToggle]);

  // Clear any pending bot reply on unmount
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const pushMessage = useCallback((msg) => {
    setMessages((prev) => [...prev, { id: nextId.current++, ...msg }]);
  }, []);

  const reply = useCallback(
    (userText, getResponse) => {
      pushMessage({ from: 'user', text: userText });
      setIsTyping(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        const response = getResponse();
        setIsTyping(false);
        pushMessage({ from: 'bot', text: response.text, actions: response.actions });
      }, TYPING_DELAY_MS);
    },
    [pushMessage]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;
    setInput('');
    reply(text, () => findAnswer(text));
  };

  const handleQuickReply = (chip) => {
    if (isTyping) return;
    reply(chip.label, () => getAnswerById(chip.id));
  };

  const handleReset = () => {
    clearTimeout(timerRef.current);
    setIsTyping(false);
    nextId.current = 2;
    setMessages([
      { id: 1, from: 'bot', text: GREETING_MESSAGE.text, actions: GREETING_MESSAGE.actions }
    ]);
  };

  const renderAction = (action, idx) => {
    if (action.type === 'nav') {
      return (
        <button
          key={idx}
          type="button"
          className="chatbot-action-btn"
          onClick={() => onNavigate && onNavigate(action.target)}
        >
          {action.label}
        </button>
      );
    }
    const isExternal = /^https?:/.test(action.target);
    return (
      <a
        key={idx}
        className="chatbot-action-btn"
        href={action.target}
        target={isExternal || action.target.endsWith('.pdf') ? '_blank' : undefined}
        rel="noopener noreferrer"
      >
        {action.label}
      </a>
    );
  };

  return (
    <div className="chatbot-widget">
      {/* Chat window */}
      <section
        id="chatbot-panel"
        className={`chatbot-panel ${isOpen ? 'chatbot-panel-open' : ''}`}
        role="dialog"
        aria-label={`${BOT_NAME} chat assistant`}
        aria-hidden={!isOpen}
      >
        <header className="chatbot-header">
          <div className="chatbot-avatar" aria-hidden="true">NB</div>
          <div className="chatbot-title-block">
            <span className="chatbot-title">{BOT_NAME}</span>
            <span className="chatbot-status">
              <i className="chatbot-status-dot" /> ONLINE • ASK ME ANYTHING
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
            onClick={() => onToggle(false)}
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
                <p>{m.text}</p>
                {m.actions && m.actions.length > 0 && (
                  <div className="chatbot-actions">{m.actions.map(renderAction)}</div>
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

        <div className="chatbot-quick">
          {QUICK_REPLIES.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className="chatbot-chip"
              onClick={() => handleQuickReply(chip)}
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
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={200}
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
            SEND
          </button>
        </form>
      </section>

      {/* Floating launcher */}
      <button
        type="button"
        id="chatbot-launcher"
        className={`chatbot-launcher ${isOpen ? 'chatbot-launcher-open' : ''} ${hasOpenedOnce ? '' : 'chatbot-launcher-pulse'}`}
        onClick={() => onToggle(!isOpen)}
        aria-label={isOpen ? 'Close chat' : `Chat with ${BOT_NAME}`}
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
      >
        {isOpen ? (
          <span className="chatbot-launcher-x">✕</span>
        ) : (
          <>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="12" r="0.8" fill="currentColor" />
              <circle cx="12.5" cy="12" r="0.8" fill="currentColor" />
              <circle cx="16" cy="12" r="0.8" fill="currentColor" />
            </svg>
            <span className="chatbot-launcher-tag">ASK ME!</span>
          </>
        )}
      </button>
    </div>
  );
};

export default Chatbot;
