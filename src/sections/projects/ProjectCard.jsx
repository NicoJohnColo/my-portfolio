import React from 'react';
import useCardSpotlight from '../../shared/hooks/useCardSpotlight';

/**
 * Memoized mission showcase card with pointer spotlight, animated flagship border,
 * and smooth filter reflow entrance.
 */
const ProjectCard = ({
  project,
  index = 0,
  onOpenBrief,
  onOpenVideo,
  onOpenPdf,
  onOpenGallery
}) => {
  const { ref, spotlightProps } = useCardSpotlight(true);
  const isFlagship = project.id === 0 || String(project.questNumber || '').includes('FLAGSHIP');
  const hasSecondarySlot = Boolean(project.videoUrl || project.pdfUrl || project.screens?.length);
  const hasLiveSlot = Boolean(!project.videoUrl && project.liveUrl);
  const hasCodeOrFigma = Boolean(project.codeUrl || project.figmaUrl);
  const actionCount = 1 + (hasSecondarySlot ? 1 : 0) + (hasLiveSlot ? 1 : 0) + (hasCodeOrFigma ? 1 : 0);

  return (
    <article
      ref={ref}
      className={`comic-project-card has-spotlight comic-reflow-item${
        project.previewImage ? '' : ' no-preview'
      }${isFlagship ? ' gradient-border-card is-flagship' : ''}`}
      style={{ '--stagger-i': index }}
      {...spotlightProps}
    >
      <div className="project-card-topbar">
        <span className="project-quest-tag">{project.questNumber}</span>
        <span
          className="project-status-pill"
          style={{
            backgroundColor: project.statusColor,
            color: project.statusTextColor || '#FFFFFF'
          }}
        >
          {project.status}
        </span>
      </div>

      {project.previewImage && (
        <button
          type="button"
          className="comic-wireframe-frame"
          onClick={() => (project.videoUrl ? onOpenVideo(project) : onOpenBrief(project))}
          aria-label={
            project.videoUrl
              ? `Watch walkthrough video for ${project.title}`
              : `Open mission brief for ${project.title}`
          }
        >
          <img
            src={project.previewImage}
            alt={project.previewAlt}
            className="project-preview-img"
            width="480"
            height="270"
            loading="lazy"
            decoding="async"
          />
          {project.videoUrl && (
            <span className="project-video-badge" aria-hidden="true">
              &#9654; VIDEO DEMO
            </span>
          )}
        </button>
      )}

      <div className="project-card-body">
        <div className="project-heading-group">
          <div className="project-category-row">
            <span className="project-category-flag">{project.category}</span>
            {project.role && <span className="project-role-tag">{project.role}</span>}
          </div>
          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-tagline">{project.tagline}</p>
        </div>

        <p className="project-card-summary">{project.summary}</p>

        {project.metrics && project.metrics.length > 0 && (
          <div className="project-metrics-row" aria-label="Project outcomes">
            {project.metrics.map((metric) => (
              <span key={metric} className="project-metric-pill">
                &#9733; {metric}
              </span>
            ))}
          </div>
        )}

        <div className="project-tech-badges">
          {project.cardTech.map((tech) => (
            <span key={tech} className="comic-tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className={`project-actions-row ${actionCount >= 4 ? 'is-four-up' : ''}`}>
          <button
            type="button"
            className="comic-card-btn primary"
            onClick={() => onOpenBrief(project)}
          >
            <span>BRIEF 📖</span>
          </button>

          {project.videoUrl ? (
            <button
              type="button"
              className="comic-card-btn video-link"
              onClick={() => onOpenVideo(project)}
              title={`Watch ${project.title} video walkthrough`}
            >
              <span>VIDEO 🎬</span>
            </button>
          ) : project.pdfUrl ? (
            <button
              type="button"
              className="comic-card-btn pdf-link"
              onClick={() => onOpenPdf(project)}
              title={`Open ${project.title} Product Showcase PDF`}
            >
              <span>PDF 📄</span>
            </button>
          ) : project.screens?.length ? (
            <button
              type="button"
              className="comic-card-btn pdf-link"
              onClick={() => onOpenGallery(project)}
              title={`Preview ${project.title} UI screens`}
            >
              <span>SCREENS 🖼️</span>
            </button>
          ) : null}

          {!project.videoUrl && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-card-btn secondary"
              title={`Open live ${project.title} portal`}
            >
              <span>LIVE ↗</span>
            </a>
          )}

          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-card-btn secondary"
              title={`View ${project.title} repository on GitHub`}
            >
              <span>CODE ⚡</span>
            </a>
          ) : (
            project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-card-btn secondary figma-link"
                title={`Open ${project.title} design in Figma`}
              >
                <span>FIGMA 🎨</span>
              </a>
            )
          )}
        </div>
      </div>
    </article>
  );
};

export default React.memo(ProjectCard);
