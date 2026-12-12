import React, { useState } from 'react';

/**
 * Memoized credential card; manages its own image-load fallback locally
 * so individual fallback transitions never re-render sibling cards.
 */
const CertificateCard = ({ cert }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`comic-certificate-card-horizontal ${cert.featured ? 'is-featured' : ''}`}>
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
