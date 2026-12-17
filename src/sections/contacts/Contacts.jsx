import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Contacts.css';
import SectionHeader from '../../shared/components/SectionHeader';
import Reveal from '../../shared/components/Reveal';
import { ChapterBackdropScene } from '../../shared/components/ChapterSceneArtwork';
import useCardSpotlight from '../../shared/hooks/useCardSpotlight';
import { IDENTITY, SOCIAL_PROFILES } from '../../data/profile';
import { copyToClipboard } from '../../shared/hooks/useToast';
import { playComicZap } from '../../shared/utils/comicSfx';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: ''
};

const FORM_FIELDS = [
  {
    id: 'name',
    label: 'CALLSIGN / YOUR NAME',
    type: 'text',
    required: true,
    minLength: 2,
    placeholder: 'e.g. Commander Bruce Wayne'
  },
  {
    id: 'email',
    label: 'COMM FREQUENCY / YOUR EMAIL',
    type: 'email',
    required: true,
    placeholder: 'e.g. bruce@wayne-enterprises.com'
  },
  {
    id: 'subject',
    label: 'MISSION OBJECTIVE / SUBJECT',
    type: 'text',
    required: false,
    placeholder: 'e.g. OJT Role / Web App / UI Audit'
  },
  {
    id: 'message',
    label: 'TRANSMISSION DETAILS / MESSAGE',
    type: 'textarea',
    rows: 4,
    required: true,
    minLength: 10,
    placeholder: 'Describe your project scope, timeline, or OJT team details...'
  }
];

const STATIC_CHANNELS = [
  { icon: '📍', label: 'BASE OF OPERATIONS', value: IDENTITY.contactsLocation },
  { icon: '⚡', label: 'MISSION READINESS', value: '500-hr OJT (Jan 2027) & Contracts', highlight: true },
  { icon: '⏱️', label: 'RESPONSE GUARANTEE', value: 'Under 24 Hours Response Time' }
];

function isFieldReady(field, value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return false;
  if (field.minLength && trimmed.length < field.minLength) return false;
  if (field.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  return true;
}

const Contacts = ({ onToast }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  const hqSpot = useCardSpotlight(true);
  const consoleSpot = useCardSpotlight(true);
  const copyTimerRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(copyTimerRef.current);
      if (abortRef.current) abortRef.current.abort();
    },
    []
  );

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitError('');
  }, []);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => (prev[name] ? prev : { ...prev, [name]: true }));
  }, []);

  const handleCopy = useCallback(
    async (key, text, label) => {
      try {
        await copyToClipboard(text);
        playComicZap();
        setCopiedKey(key);
        clearTimeout(copyTimerRef.current);
        copyTimerRef.current = setTimeout(() => setCopiedKey(null), 2200);
        if (onToast) onToast(label, 'success');
      } catch (err) {
        if (onToast) onToast('Unable to copy automatically — please copy manually.', 'error');
      }
    },
    [onToast]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      setIsSubmitting(true);
      setSubmitError('');

      if (abortRef.current) abortRef.current.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
          signal: controller.signal
        });

        const payload = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            payload.error || 'Contact server unavailable right now. Please email Nico directly below.'
          );
        }

        setSubmittedInfo({
          id: payload.id || 'SENT',
          mode: payload.mode || 'inbox_log'
        });
        setFormData(INITIAL_FORM);
        setTouched({});
        playComicZap();
        if (onToast) onToast('Message dispatched to Nico!', 'success');
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        setSubmitError(
          err?.message ||
            `Could not reach /api/contact right now. Email ${IDENTITY.email} directly instead.`
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, isSubmitting, onToast]
  );

  return (
    <div className="comic-contacts-section">
      {/* Background Dots & Chromatic Wash */}
      <div className="comic-contacts-bg" aria-hidden="true">
        <div className="comic-ambient-wash" />
        <div className="contacts-dots-screen has-halftone-parallax" />
        <ChapterBackdropScene chapter="contacts" />
        <div className="contacts-halftone-glow" />
      </div>

      <div className="comic-contacts-container">
        <SectionHeader
          issue="HERO HOTLINE"
          rule="COMM FREQUENCY: ACTIVE"
          title="TRANSMIT A"
          highlight="SIGNAL"
          subtitle="OJT ROLES, FULL-STACK CONTRACTS & UI/UX COLLABORATIONS — SEND YOUR BRIEF BELOW"
        />

        {/* 2-Column Comic Spread */}
        <div className="contacts-comic-spread">
          {/* LEFT PANEL: HERO DISPATCH HQ & DIRECT CHANNELS */}
          <Reveal className="contacts-reveal-slot">
            <div
              ref={hqSpot.ref}
              className="contacts-dossier-panel panel-dispatch-hq has-spotlight"
              {...hqSpot.spotlightProps}
            >
              <div className="dossier-panel-tag">
                <span>COMM HQ &bull; DIRECT CHANNELS</span>
              </div>

              <div className="contacts-speech-bubble">
                <p className="speech-quote">
                  &ldquo;The hero transmission line is always open! Whether you have an OJT role, a full-stack startup build, or want to discuss modern UI engineering&mdash;let&apos;s connect!&rdquo;
                </p>
                <div className="speech-tail" />
              </div>

              <div className="direct-channels-list">
                <div className="channel-comic-card">
                  <span className="channel-icon" aria-hidden="true">📧</span>
                  <div className="channel-info">
                    <span className="channel-label">EMAIL &amp; DIRECT LINE</span>
                    <div className="channel-copy-row">
                      <a href={IDENTITY.emailHref} className="channel-link">
                        {IDENTITY.email}
                      </a>
                      <button
                        type="button"
                        className={`copy-mini-btn ${copiedKey === 'email' ? 'is-copied' : ''}`}
                        onClick={() => handleCopy('email', IDENTITY.email, 'Email copied to clipboard!')}
                        aria-label="Copy email address"
                      >
                        {copiedKey === 'email' ? 'COPIED ✓' : 'COPY'}
                      </button>
                    </div>
                    <div className="channel-copy-row">
                      <a href={IDENTITY.phoneHref} className="channel-link">
                        {IDENTITY.phone}
                      </a>
                      <button
                        type="button"
                        className={`copy-mini-btn ${copiedKey === 'phone' ? 'is-copied' : ''}`}
                        onClick={() => handleCopy('phone', IDENTITY.phone, 'Phone number copied!')}
                        aria-label="Copy phone number"
                      >
                        {copiedKey === 'phone' ? 'COPIED ✓' : 'COPY'}
                      </button>
                    </div>
                  </div>
                </div>

                {STATIC_CHANNELS.map((channel) => (
                  <div key={channel.label} className="channel-comic-card">
                    <span className="channel-icon" aria-hidden="true">{channel.icon}</span>
                    <div className="channel-info">
                      <span className="channel-label">{channel.label}</span>
                      <span className={`channel-value ${channel.highlight ? 'status-online' : ''}`}>
                        {channel.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="contacts-social-box">
                <span className="social-box-title">BROADCAST NETWORKS:</span>
                <div className="contacts-social-pills">
                  {SOCIAL_PROFILES.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`social-pill ${profile.className || ''}`.trim()}
                    >
                      <span>{profile.shortLabel} &#8599;</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="contacts-crease-overlay" />
            </div>
          </Reveal>

          {/* RIGHT PANEL: TRANSMISSION CONSOLE (FORM) */}
          <Reveal delay={90} className="contacts-reveal-slot">
            <div
              ref={consoleSpot.ref}
              className="contacts-dossier-panel panel-transmission-console has-spotlight"
              {...consoleSpot.spotlightProps}
            >
              <div className="console-header-bar">
                <span className="console-label">ENCRYPTED DISPATCH TERMINAL</span>
                <div className="console-lights" aria-hidden="true">
                  <span className="light-green" />
                  <span className="light-yellow" />
                  <span className="light-red" />
                </div>
              </div>

              {submittedInfo ? (
                <div className="transmission-success-box" role="status" aria-live="polite">
                  <div className="success-starburst">
                    <span>KAPOW!</span>
                  </div>
                  <h3 className="success-title">TRANSMISSION DELIVERED!</h3>
                  <p className="success-desc">
                    Ref <strong>#{submittedInfo.id}</strong> recorded{' '}
                    {submittedInfo.mode === 'resend'
                      ? 'and forwarded to Nico’s email inbox.'
                      : 'in the server inbox logs. Nico will reply shortly!'}
                  </p>
                  <button
                    type="button"
                    className="comic-btn btn-primary-explode"
                    onClick={() => setSubmittedInfo(null)}
                  >
                    <span>TRANSMIT ANOTHER MESSAGE ⚡</span>
                  </button>
                </div>
              ) : (
                <form className="comic-dispatch-form" onSubmit={handleSubmit}>
                  {/* Silent anti-bot honeypot field */}
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="contact-hp-field"
                  />

                  {FORM_FIELDS.map((field) => {
                    const ready = isFieldReady(field, formData[field.id]);
                    const showWarn = touched[field.id] && field.required && !ready;
                    return (
                      <div key={field.id} className="form-group">
                        <div className="form-label-row">
                          <label htmlFor={field.id} className="comic-form-label">
                            {field.label} {field.required && <span className="req">*</span>}
                          </label>
                          {ready && (
                            <span className="field-status-pill is-ready" aria-hidden="true">
                              LOCKED ✓
                            </span>
                          )}
                          {showWarn && (
                            <span className="field-status-pill is-warn" aria-hidden="true">
                              {field.type === 'email' ? 'VALID EMAIL NEEDED' : `MIN ${field.minLength || 2} CHARS`}
                            </span>
                          )}
                        </div>
                        {field.type === 'textarea' ? (
                          <textarea
                            id={field.id}
                            name={field.id}
                            rows={field.rows}
                            value={formData[field.id]}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            required={field.required}
                            minLength={field.minLength}
                            placeholder={field.placeholder}
                            className={`comic-form-textarea ${ready ? 'is-valid' : ''}`}
                          />
                        ) : (
                          <input
                            type={field.type}
                            id={field.id}
                            name={field.id}
                            value={formData[field.id]}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            required={field.required}
                            minLength={field.minLength}
                            placeholder={field.placeholder}
                            className={`comic-form-input ${ready ? 'is-valid' : ''}`}
                          />
                        )}
                      </div>
                    );
                  })}

                  {submitError && (
                    <div className="contact-error-banner" role="alert">
                      <span>{submitError}</span>
                      <a
                        href={`mailto:${IDENTITY.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(formData.message)}`}
                        className="contact-mailto-fallback"
                      >
                        Open Email Client ↗
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="comic-btn btn-primary-explode submit-btn has-burst-trigger"
                    disabled={isSubmitting}
                  >
                    <span className="comic-burst-tag" aria-hidden="true">ZAP!</span>
                    <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND TRANSMISSION 💥'}</span>
                  </button>
                </form>
              )}

              <div className="contacts-crease-overlay left" />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Contacts);
