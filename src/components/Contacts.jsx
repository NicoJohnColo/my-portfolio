import React, { useState } from 'react';
import './Contacts.css';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4500);
  };

  return (
    <div className="comic-contacts-section">
      {/* Background Dots & Sunburst */}
      <div className="comic-contacts-bg" aria-hidden="true">
        <div className="contacts-dots-screen" />
        <div className="contacts-halftone-glow" />
      </div>

      <div className="comic-contacts-container">
        {/* Comic Header */}
        <div className="comic-section-header">
          <div className="comic-header-badge">
            <span className="badge-issue">HERO HOTLINE</span>
            <span className="badge-rule">COMM FREQUENCY: ACTIVE</span>
          </div>

          <h2 className="comic-section-title">
            TRANSMIT A <span className="title-highlight">SIGNAL</span>
          </h2>

          <p className="comic-section-subtitle">
            HAVE A MISSION, CONTRACT OR COLLABORATIVE BUILD? DISPATCH YOUR MESSAGE TO NICO JOHN COLO!
          </p>
        </div>

        {/* 2-Column Comic Spread */}
        <div className="contacts-comic-spread">
          
          {/* ======================================================== */}
          {/* LEFT PANEL: HERO DISPATCH HQ & DIRECT CHANNELS           */}
          {/* ======================================================== */}
          <div className="contacts-dossier-panel panel-dispatch-hq">
            <div className="dossier-panel-tag">
              <span>COMM HQ &bull; DIRECT CHANNELS</span>
            </div>

            {/* Speech Bubble */}
            <div className="contacts-speech-bubble">
              <p className="speech-quote">
                &ldquo;The hero transmission line is always open! Whether you have an agile contract, a full-stack startup build, or want to discuss modern UI engineering—let&apos;s connect!&rdquo;
              </p>
              <div className="speech-tail" />
            </div>

            {/* Direct Channel Cards */}
            <div className="direct-channels-list">
              <div className="channel-comic-card">
                <span className="channel-icon">📧</span>
                <div className="channel-info">
                  <span className="channel-label">EMAIL &amp; DIRECT LINE</span>
                  <div className="channel-links-inline">
                    <a href="mailto:nicojohncolo26@gmail.com" className="channel-link">
                      nicojohncolo26@gmail.com
                    </a>
                    <span className="channel-sep" aria-hidden="true">&bull;</span>
                    <a href="tel:+639467089631" className="channel-link">
                      +63 946 708 9631
                    </a>
                  </div>
                </div>
              </div>

              <div className="channel-comic-card">
                <span className="channel-icon">📍</span>
                <div className="channel-info">
                  <span className="channel-label">BASE OF OPERATIONS</span>
                  <span className="channel-value">Cebu, Central Visayas, Philippines</span>
                </div>
              </div>

              <div className="channel-comic-card">
                <span className="channel-icon">⚡</span>
                <div className="channel-info">
                  <span className="channel-label">MISSION READINESS</span>
                  <span className="channel-value status-online">Available for Hire &amp; Contracts</span>
                </div>
              </div>

              <div className="channel-comic-card">
                <span className="channel-icon">⏱️</span>
                <div className="channel-info">
                  <span className="channel-label">RESPONSE GUARANTEE</span>
                  <span className="channel-value">Under 24 Hours Response Time</span>
                </div>
              </div>
            </div>

            {/* Social Badges Cluster */}
            <div className="contacts-social-box">
              <span className="social-box-title">BROADCAST NETWORKS:</span>
              <div className="contacts-social-pills">
                <a 
                  href="https://github.com/NicoJohnColo" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-pill"
                >
                  <span>GITHUB &#8599;</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/nico-john-colo-694b1a3a3/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-pill"
                >
                  <span>LINKEDIN &#8599;</span>
                </a>
                <a 
                  href="https://www.instagram.com/niconhoj" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-pill instagram"
                >
                  <span>INSTAGRAM &#8599;</span>
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <span>RESUME &#8599;</span>
                </a>
              </div>
            </div>

            <div className="contacts-crease-overlay" />
          </div>

          {/* ======================================================== */}
          {/* RIGHT PANEL: TRANSMISSION CONSOLE (FORM)                 */}
          {/* ======================================================== */}
          <div className="contacts-dossier-panel panel-transmission-console">
            <div className="console-header-bar">
              <span className="console-label">ENCRYPTED DISPATCH TERMINAL</span>
              <div className="console-lights">
                <span className="light-green" />
                <span className="light-yellow" />
                <span className="light-red" />
              </div>
            </div>

            {submitted ? (
              <div className="transmission-success-box">
                <div className="success-starburst">
                  <span>KAPOW!</span>
                </div>
                <h3 className="success-title">TRANSMISSION SENT!</h3>
                <p className="success-desc">
                  Your dispatch has been successfully recorded in the hero logs. I will respond to your frequency shortly!
                </p>
                <button 
                  className="comic-btn btn-primary-explode"
                  onClick={() => setSubmitted(false)}
                >
                  <span>TRANSMIT ANOTHER MESSAGE ⚡</span>
                </button>
              </div>
            ) : (
              <form className="comic-dispatch-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="comic-form-label">
                    CALLSIGN / YOUR NAME <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Commander Bruce Wayne"
                    className="comic-form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="comic-form-label">
                    COMM FREQUENCY / YOUR EMAIL <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="e.g. bruce@wayne-enterprises.com"
                    className="comic-form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="comic-form-label">
                    MISSION OBJECTIVE / SUBJECT
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. New Web App Development / UI Redesign"
                    className="comic-form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="comic-form-label">
                    TRANSMISSION DETAILS / MESSAGE <span className="req">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Describe your vision, timeline, or collaboration ideas..."
                    className="comic-form-textarea"
                  />
                </div>

                <button type="submit" className="comic-btn btn-primary-explode submit-btn">
                  <span>SEND TRANSMISSION 💥</span>
                </button>
              </form>
            )}

            <div className="contacts-crease-overlay left" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contacts;