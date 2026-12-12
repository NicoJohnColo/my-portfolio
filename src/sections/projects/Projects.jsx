import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './Projects.css';
import ProjectCard from './ProjectCard';
import PdfShowcaseModal from './PdfShowcaseModal';
import ScreenGalleryModal from './ScreenGalleryModal';
import VideoDemoModal from './VideoDemoModal';
import SectionHeader from '../../shared/components/SectionHeader';
import FilterTabBar from '../../shared/components/FilterTabBar';
import TrackNavControls from '../../shared/components/TrackNavControls';
import ComicModal from '../../shared/components/ComicModal';
import useHorizontalScroll from '../../shared/hooks/useHorizontalScroll';
import { copyToClipboard } from '../../shared/hooks/useToast';
import { PROJECTS_DATA, CATEGORIES } from './projectsData';

function updateQueryParam(key, value) {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  const url = new URL(window.location.href);
  if (value) {
    url.searchParams.set(key, value);
  } else {
    url.searchParams.delete(key);
  }
  window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
}

const Projects = ({ requestedProjectId, requestedFilter, onRequestHandled, onToast }) => {
  const [activeFilter, setActiveFilter] = useState('ALL MISSIONS');
  const [selectedProject, setSelectedProject] = useState(null);
  const [pdfModalIndex, setPdfModalIndex] = useState(null);
  const [galleryProject, setGalleryProject] = useState(null);
  const [galleryInitialIndex, setGalleryInitialIndex] = useState(0);
  const [videoProject, setVideoProject] = useState(null);
  const [copiedLinkId, setCopiedLinkId] = useState(null);

  const pdfProjects = useMemo(() => PROJECTS_DATA.filter((p) => Boolean(p.pdfUrl)), []);

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'ALL MISSIONS'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.filterCategories.includes(activeFilter)),
    [activeFilter]
  );

  const isCarousel = filteredProjects.length > 4;

  const {
    trackRef,
    canScrollLeft,
    canScrollRight,
    isDragging,
    handleMouseDown,
    scrollBy,
    scrollReset
  } = useHorizontalScroll(filteredProjects.length, {
    threshold: 8,
    dragSpeed: 1.4,
    ignoreInteractive: true
  });

  useEffect(() => {
    if (requestedFilter && CATEGORIES.includes(requestedFilter)) {
      setActiveFilter(requestedFilter);
      scrollReset();
    }
    if (requestedProjectId !== null && requestedProjectId !== undefined) {
      const target = PROJECTS_DATA.find((p) => p.id === requestedProjectId);
      if (target) {
        setPdfModalIndex(null);
        setGalleryProject(null);
        setVideoProject(null);
        setSelectedProject(target);
        updateQueryParam('project', target.slug || String(target.id));
      }
    }
    if ((requestedFilter || (requestedProjectId !== null && requestedProjectId !== undefined)) && onRequestHandled) {
      onRequestHandled();
    }
  }, [requestedProjectId, requestedFilter, onRequestHandled, scrollReset]);

  const openBriefModal = useCallback((project) => {
    setPdfModalIndex(null);
    setGalleryProject(null);
    setVideoProject(null);
    setSelectedProject(project);
    setCopiedLinkId(null);
    updateQueryParam('project', project.slug || String(project.id));
  }, []);

  const openPdfModal = useCallback(
    (project) => {
      const idx = pdfProjects.findIndex((p) => p.id === project.id);
      if (idx !== -1) {
        setSelectedProject(null);
        setGalleryProject(null);
        setVideoProject(null);
        setPdfModalIndex(idx);
      }
    },
    [pdfProjects]
  );

  const openGalleryModal = useCallback((project, screenIdx = 0) => {
    if (project?.screens?.length) {
      setSelectedProject(null);
      setPdfModalIndex(null);
      setVideoProject(null);
      setGalleryInitialIndex(screenIdx);
      setGalleryProject(project);
    }
  }, []);

  const openVideoModal = useCallback((project) => {
    if (project?.videoUrl) {
      setSelectedProject(null);
      setPdfModalIndex(null);
      setGalleryProject(null);
      setVideoProject(project);
    }
  }, []);

  const handleFilterChange = useCallback(
    (cat) => {
      setActiveFilter(cat);
      updateQueryParam('filter', cat === 'ALL MISSIONS' ? '' : cat);
      scrollReset();
    },
    [scrollReset]
  );

  const handleShareProject = useCallback(
    async (project) => {
      const shareUrl = `${window.location.origin}${window.location.pathname}?project=${encodeURIComponent(
        project.slug || String(project.id)
      )}#projects`;
      await copyToClipboard(shareUrl);
      setCopiedLinkId(project.id);
      if (onToast) onToast(`Copied direct link for ${project.title}!`, 'success');
    },
    [onToast]
  );

  const closeBrief = useCallback(() => {
    setSelectedProject(null);
    setCopiedLinkId(null);
    updateQueryParam('project', '');
  }, []);
  const closePdf = useCallback(() => setPdfModalIndex(null), []);
  const closeGallery = useCallback(() => {
    setGalleryProject(null);
    setGalleryInitialIndex(0);
  }, []);
  const closeVideo = useCallback(() => setVideoProject(null), []);

  return (
    <div className="comic-projects-section">
      {/* Subtle Background Halftone */}
      <div className="comic-projects-bg" aria-hidden="true">
        <div className="projects-dots-screen" />
      </div>

      <div className="comic-projects-container">
        <SectionHeader
          issue="CHAPTER 03"
          rule="SHIPPED PROJECTS"
          title="FEATURED"
          highlight="MISSIONS"
          subtitle="FULL-STACK PLATFORMS, MOBILE RESEARCH, UI/UX CASE STUDIES & ENTERPRISE PORTALS"
        >
          <div className="projects-controls-bar">
            <FilterTabBar
              items={CATEGORIES}
              activeItem={activeFilter}
              ariaLabel="Filter projects by category"
              onSelect={handleFilterChange}
            />

            {(isCarousel || canScrollLeft || canScrollRight) && (
              <TrackNavControls
                canScrollLeft={canScrollLeft}
                canScrollRight={canScrollRight}
                onPrev={() => scrollBy(-300)}
                onNext={() => scrollBy(300)}
                prevAriaLabel="Scroll projects left"
                nextAriaLabel="Scroll projects right"
                containerClassName="projects-nav-arrows"
                buttonClassName="projects-arrow-btn"
              />
            )}
          </div>
        </SectionHeader>

        {/* Project Cards Grid / Scrollable Runway */}
        <div
          ref={trackRef}
          className={`comic-projects-grid count-${filteredProjects.length} ${isCarousel ? 'is-carousel' : ''} ${isDragging ? 'is-dragging' : ''}`}
          onMouseDown={handleMouseDown}
          tabIndex={filteredProjects.length > 1 ? 0 : undefined}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') scrollBy(-300);
            if (e.key === 'ArrowRight') scrollBy(300);
          }}
          aria-label="Projects showcase track"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenBrief={openBriefModal}
              onOpenVideo={openVideoModal}
              onOpenPdf={openPdfModal}
              onOpenGallery={openGalleryModal}
            />
          ))}
        </div>
      </div>

      {/* Minimal, Functional Brief Modal */}
      {selectedProject && (
        <ComicModal
          onClose={closeBrief}
          titleId="project-modal-title"
          cardClassName="minimal-brief-card"
        >
          <div className="comic-modal-header">
            <div className="modal-header-tag">
              <span>
                {selectedProject.questNumber} • {selectedProject.category}
              </span>
            </div>
            <button
              type="button"
              className="comic-modal-close"
              onClick={closeBrief}
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          <div className="comic-modal-body">
            <h3 id="project-modal-title" className="modal-title">
              {selectedProject.title}
            </h3>
            <p className="modal-tagline">
              {selectedProject.tagline}
              {selectedProject.role ? ` — ${selectedProject.role}` : ''}
            </p>
            <p className="modal-summary-text">{selectedProject.summary}</p>

            {selectedProject.caseStudy && (
              <div className="modal-brief-panel modal-case-study-panel">
                <h4>UI/UX CASE STUDY</h4>
                <div className="modal-arch-list">
                  <div className="modal-arch-row">
                    <strong>Problem:</strong>
                    <span>{selectedProject.caseStudy.challenge}</span>
                  </div>
                  <div className="modal-arch-row">
                    <strong>UX Fix:</strong>
                    <span>{selectedProject.caseStudy.solution}</span>
                  </div>
                  <div className="modal-arch-row">
                    <strong>Outcome:</strong>
                    <span>{selectedProject.caseStudy.outcome}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="modal-brief-panel">
              <h4>KEY FEATURES &amp; OUTCOMES</h4>
              <ul className="modal-feature-list">
                {selectedProject.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="modal-brief-panel">
              <h4>TECH STACK</h4>
              <div className="modal-arch-list">
                {selectedProject.architecture.map((layer, i) => (
                  <div key={i} className="modal-arch-row">
                    <strong>{layer.label}:</strong>
                    <span>{layer.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedProject.screens?.length > 0 && (
              <div className="modal-brief-panel">
                <h4>SCREENSHOTS &amp; VISUAL PROOF ({selectedProject.screens.length})</h4>
                <div className="modal-screens-strip">
                  {selectedProject.screens.slice(0, 6).map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      className="modal-screen-thumb"
                      onClick={() => openGalleryModal(selectedProject, idx)}
                      aria-label={`Inspect ${scr.label} screenshot`}
                    >
                      <img src={scr.src} alt={scr.label} loading="lazy" decoding="async" />
                      <span>{scr.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-actions">
              <button
                type="button"
                className="comic-card-btn secondary modal-action-link"
                onClick={() => handleShareProject(selectedProject)}
                aria-label={`Copy share link for ${selectedProject.title}`}
              >
                <span>{copiedLinkId === selectedProject.id ? 'LINK COPIED ✓' : 'COPY LINK 🔗'}</span>
              </button>
              {selectedProject.videoUrl && (
                <button
                  type="button"
                  className="comic-card-btn video-link modal-action-link"
                  onClick={() => openVideoModal(selectedProject)}
                >
                  <span>WATCH VIDEO 🎬</span>
                </button>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-card-btn primary modal-action-link"
                >
                  <span>LIVE APP ↗</span>
                </a>
              )}
              {selectedProject.pdfUrl && (
                <button
                  type="button"
                  className="comic-card-btn pdf-link modal-action-link"
                  onClick={() => openPdfModal(selectedProject)}
                >
                  <span>SHOWCASE PDF 📄</span>
                </button>
              )}
              {selectedProject.screens && (
                <button
                  type="button"
                  className="comic-card-btn pdf-link modal-action-link"
                  onClick={() => openGalleryModal(selectedProject)}
                >
                  <span>UI SCREENS 🖼️</span>
                </button>
              )}
              {selectedProject.codeUrl && (
                <a
                  href={selectedProject.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-card-btn secondary modal-action-link"
                >
                  <span>GITHUB REPO ⚡</span>
                </a>
              )}
              {selectedProject.figmaUrl && (
                <a
                  href={selectedProject.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-card-btn secondary modal-action-link"
                >
                  <span>FIGMA DESIGN 🎨</span>
                </a>
              )}
              {selectedProject.secondaryCodeUrl && (
                <a
                  href={selectedProject.secondaryCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-card-btn secondary modal-action-link"
                >
                  <span>{selectedProject.secondaryCodeLabel}</span>
                </a>
              )}
            </div>
          </div>
        </ComicModal>
      )}

      {/* Minimal, Functional Interactive PDF Modal */}
      {pdfModalIndex !== null && (
        <PdfShowcaseModal
          projects={pdfProjects}
          activeIndex={pdfModalIndex}
          onSelectProject={setPdfModalIndex}
          onClose={closePdf}
        />
      )}

      {/* Minimal, Functional UI/UX Screen Gallery Modal */}
      {galleryProject && (
        <ScreenGalleryModal
          project={galleryProject}
          initialIndex={galleryInitialIndex}
          onClose={closeGallery}
        />
      )}

      {/* Video Walkthrough Demo Modal (EventRegister) */}
      {videoProject && (
        <VideoDemoModal project={videoProject} onClose={closeVideo} />
      )}
    </div>
  );
};

export default React.memo(Projects);
