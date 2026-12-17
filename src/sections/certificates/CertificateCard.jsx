import React, { useState } from 'react';
import useCardSpotlight from '../../shared/hooks/useCardSpotlight';

/**
 * Memoized credential card with pointer spotlight, zero clipping across multi-line titles,
 * and special violet/gold framing for featured honors.
 */
const CertificateCard = ({ cert, index = 0 }) => {
  const [imgError, setImgError] = useState(false);
  const { ref, spotlightProps } = useCardSpotlight(true);

  return (
    <div
      ref={ref}
      className={`comic-certificate-card-horizontal has-spotlight comic-reflow-item ${
        cert.featured ? 'is-featured gradient-border-card' : ''
      }`}
      style={{ '--stagger-i': index }}
      {...spotlightProps}
    >
      {/* Header Ribbon */}
      <div className="cert-card-header">
        <div className="cert-header-left">
          <span className="cert-badge-tag">{cert.badgeTag}</span>
          <span
            className="cert-issuer-tag"
            style={{ backgroundColor: cert.issuerColor || '#FF2E63' }}
          >
            {cert.issuerTag}
          </span>
        </div>
        <span className="cert-verified-stamp">
          {cert.featured ? '★ BEST PRESENTER' : '✓ VERIFIED'}
        </span>
      </div>

      {/* Certificate Body */}
      <div className="cert-card-body">
        <div className="cert-emblem-showcase-box">
          <div className="cert-box-halftone-bg" aria-hidden="true" />
          {cert.isCanva ? (
            <div className="canva-custom-badge-large">
              <div className="canva-gradient-disc-large">
                <span className="canva-wordmark-large">Canva</span>
                <span className="canva-badge-subtitle-large">DESIGN SCHOOL</span>
                <span className="canva-star-sparkle-large">&#10022;</span>
              </div>
            </div>
          ) : !imgError && cert.imageUrl ? (
            <img
              src={cert.imageUrl}
              alt={`${cert.title} official badge`}
              className="cert-real-badge-img-large"
              width="120"
              height="96"
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="cert-fallback-icon-large">
              <span>&#127942;</span>
            </div>
          )}
        </div>

        <div className="cert-meta-info">
          <span className="cert-issuer">{cert.issuer}</span>
          <h3 className="cert-title" title={cert.title}>
            {cert.title}
          </h3>
          <span className="cert-date">{cert.date}</span>
        </div>

        <p className="cert-description">{cert.description}</p>

        <div className="cert-skills-pills">
          {cert.skills.map((skill) => (
            <span key={skill} className="cert-skill-pill">
              {skill}
            </span>
          ))}
        </div>

        <div className="cert-action-box">
          <a
            href={cert.credentialUrl}
            className="comic-btn btn-secondary-speech cert-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{cert.featured ? 'VIEW CERTIFICATE ↗' : 'VERIFY CREDENTIAL ↗'}</span>
          </a>
        </div>
      </div>

      <div className="cert-paper-crease" />
    </div>
  );
};

export default React.memo(CertificateCard);
