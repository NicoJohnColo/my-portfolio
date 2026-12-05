import React, { useState } from 'react';
import './FAQ.css';
import { FAQ_ITEMS } from '../data/faqData';

// Accent colors cycle down the list for a comic-panel rhythm
const ACCENTS = ['#FF2E63', '#00C2FF', '#FFE600', '#00E676'];

const FAQ = ({ onNavigate }) => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  const renderAction = (action, idx) => {
    if (action.type === 'nav') {
      return (
        <button
          key={idx}
          type="button"
          className="faq-link"
          onClick={() => onNavigate && onNavigate(action.target)}
        >
          {action.label} →
        </button>
      );
    }
    const isExternal = /^https?:/.test(action.target);
    return (
      <a
        key={idx}
        className="faq-link"
        href={action.target}
        target={isExternal || action.target.endsWith('.pdf') ? '_blank' : undefined}
        rel="noopener noreferrer"
      >
        {action.label} →
      </a>
    );
  };

  return (
    <div className="comic-faq-section">
      <div className="comic-faq-bg" aria-hidden="true">
        <div className="faq-dots-screen" />
        <div className="faq-glow faq-glow-top" />
        <div className="faq-glow faq-glow-bottom" />
      </div>

      <div className="comic-faq-container">
        {/* Left: title block */}
        <header className="faq-header">
          <h2 className="faq-title">
            GOT <span className="faq-title-highlight">QUESTIONS?</span>
          </h2>

          <p className="faq-subtitle">
            Quick answers about Nico, his skills and how to work together.
          </p>

          <div className="faq-burst" aria-hidden="true">
            <span>?</span>
          </div>
        </header>

        {/* Right: accordion */}
        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}
                style={{ '--faq-accent': ACCENTS[idx % ACCENTS.length] }}
              >
                <h3 className="faq-question-heading">
                  <button
                    type="button"
                    id={`faq-q-${item.id}`}
                    className="faq-question"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${item.id}`}
                  >
                    <span className="faq-number">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="faq-question-text">{item.question}</span>
                    <span className="faq-toggle-icon" aria-hidden="true" />
                  </button>
                </h3>

                <div
                  id={`faq-a-${item.id}`}
                  className="faq-answer-wrap"
                  role="region"
                  aria-labelledby={`faq-q-${item.id}`}
                >
                  <div className="faq-answer-inner">
                    <div className="faq-bubble">
                      <p className="faq-answer">{item.answer}</p>
                      {item.actions && item.actions.length > 0 && (
                        <div className="faq-answer-actions">{item.actions.map(renderAction)}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
