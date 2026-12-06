import React, { useEffect } from 'react';

const VideoDemoModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!project || !project.videoUrl) return null;

  return (
    <div
      className="comic-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div className="comic-modal-card pdf-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="pdf-modal-header">
          <div className="pdf-header-left">
            <span id="video-modal-title" className="pdf-modal-heading">
              {project.title} &mdash; Video Walkthrough Demo
            </span>
          </div>

          <div className="pdf-header-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pdf-link-btn"
              >
                LIVE APP &#8599;
              </a>
            )}
            {project.videoDriveUrl && (
              <a
                href={project.videoDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pdf-link-btn"
              >
                DRIVE VIDEO &#8599;
              </a>
            )}
            <button
              type="button"
              className="comic-modal-close"
              onClick={onClose}
              aria-label="Close video modal"
            >
              &#10005;
            </button>
          </div>
        </div>

        <div className="pdf-stage video-stage">
          <video
            className="demo-video-player"
            controls
            autoPlay
            playsInline
            poster={project.previewImage}
            aria-label={`${project.title} walkthrough video`}
          >
            <source src={project.videoUrl} type="video/mp4" />
            Your browser does not support embedded video playback.
          </video>
          <p className="gallery-screen-caption">
            {project.videoCaption || project.summary}
          </p>
        </div>

        <div className="pdf-modal-footer">
          <span className="pdf-page-counter">
            Level 3 Full-Stack Walkthrough &bull; Deployed HTTPS on Render
          </span>
          <button
            type="button"
            className="pdf-step-btn primary"
            onClick={onClose}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoDemoModal;
