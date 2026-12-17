import React from 'react';
import { MediaModalShell } from '../../shared/components/ComicModal';

const VideoDemoModal = ({ project, onClose }) => {
  if (!project || !project.videoUrl) return null;

  return (
    <MediaModalShell
      titleId="video-modal-title"
      heading={<>{project.title} &mdash; Video Walkthrough Demo</>}
      closeLabel="Close video modal"
      stageClassName="video-stage"
      onClose={onClose}
      headerActions={
        <>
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
        </>
      }
      footer={
        <>
          <span className="pdf-page-counter">
            Level 3 Full-Stack Walkthrough &bull; Deployed HTTPS on Render
          </span>
          <button type="button" className="pdf-step-btn primary" onClick={onClose}>
            Done
          </button>
        </>
      }
    >
      <video
        className="demo-video-player"
        controls
        autoPlay
        playsInline
        preload="metadata"
        poster={project.previewImage}
        aria-label={`${project.title} walkthrough video`}
      >
        <source src={project.videoUrl} type="video/mp4" />
        Your browser does not support embedded video playback.
      </video>
      <p className="gallery-screen-caption">
        {project.videoCaption || project.summary}
      </p>
    </MediaModalShell>
  );
};

export default React.memo(VideoDemoModal);
