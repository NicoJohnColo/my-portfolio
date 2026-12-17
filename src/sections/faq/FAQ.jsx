import React, { useState, useCallback } from 'react';
import './FAQ.css';
import { FAQ_ITEMS } from '../../data/faqData';
import ActionLink from '../../shared/components/ActionLink';
import Reveal from '../../shared/components/Reveal';
import { ChapterBackdropScene } from '../../shared/components/ChapterSceneArtwork';
import useCardSpotlight from '../../shared/hooks/useCardSpotlight';
import { playComicPop } from '../../shared/utils/comicSfx';

// Accent colors cycle down the list for a comic-panel rhythm
const ACCENTS = ['#FF2E63', '#00C2FF', '#FFE600', '#00C853'];

const FAQ = ({ onNavigate, onOpenChat }) => {
  const [openId, setOpenId] = useState(null);
  const headerSpot = useCardSpotlight(true);

  const toggle = useCallback((id) => {
    playComicPop();
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className="comic-faq-section">
      <div className="comic-faq-bg" aria-hidden="true">
        <div className="comic-ambient-wash" />
        <div className="faq-dots-screen has-halftone-parallax" />
        <ChapterBackdropScene chapter="faq" />
        <div className="faq-glow faq-glow-top" />
        <div className="faq-glow faq-glow-bottom" />
      </div>

      <div className="comic-faq-container">
        {/* Left: Rich Sticky Comic Field Manual Card */}
        <Reveal className="faq-header-reveal">
          <header
            ref={headerSpot.ref}
            className="faq-header has-spotlight"
            {...headerSpot.spotlightProps}
          >
            <div className="comic-header-badge faq-kicker-badge">
              <span className="badge-issue">CHAPTER 06</span>
              <span className="badge-rule">FIELD MANUAL</span>
            </div>

            <h2 className="faq-title">
              GOT <span className="faq-title-highlight title-gradient-word">QUESTIONS?</span>
            </h2>

            <p className="faq-subtitle">
              Quick answers about Nico&apos;s engineering stack, January 2027 OJT availability, and how to collaborate.
            </p>

            <div className="faq-burst-stage" aria-hidden="true">
              <div className="faq-burst">
                <span>?</span>
              </div>
              <div className="faq-burst-caption">
                <strong>{FAQ_ITEMS.length} BRIEFINGS</strong>
                <span>INSTANT ANSWERS</span>
              </div>
            </div>

            <div className="faq-manual-callout">
              <p className="faq-manual-note">
                Need a custom answer about Vocaboo, ChromaProof, or OJT scheduling?
              </p>
              <div className="faq-manual-actions">
                {onOpenChat && (
                  <button
                    type="button"
                    className="comic-btn btn-primary-explode faq-bot-cta"
                    onClick={onOpenChat}
                  >
                    <span>ASK NICO-BOT LIVE ⚡</span>
                  </button>
                )}
                <button
                  type="button"
                  className="comic-btn btn-secondary-speech faq-contact-cta"
                  onClick={() => onNavigate && onNavigate('contacts')}
                >
                  <span>MESSAGE HQ →</span>
                </button>
              </div>
            </div>
          </header>
        </Reveal>

        {/* Right: Accordion List */}
        <Reveal delay={90}>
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
                          <div className="faq-answer-actions">
                            {item.actions.map((action, actionIdx) => (
                              <ActionLink
                                key={`${item.id}-${actionIdx}`}
                                action={action}
                                className="faq-link"
                                onNavigate={onNavigate}
                                suffix=" →"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default React.memo(FAQ);
