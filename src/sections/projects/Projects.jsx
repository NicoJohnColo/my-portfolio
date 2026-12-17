import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './Projects.css';
import ProjectCard from './ProjectCard';
import PdfShowcaseModal from './PdfShowcaseModal';
import ScreenGalleryModal from './ScreenGalleryModal';
import VideoDemoModal from './VideoDemoModal';
import SectionHeader from '../../shared/components/SectionHeader';
import FilterTabBar from '../../shared/components/FilterTabBar';
import RoleLensBar from '../../shared/components/RoleLensBar';
import TrackNavControls from '../../shared/components/TrackNavControls';
import ComicModal from '../../shared/components/ComicModal';
import Reveal from '../../shared/components/Reveal';
import { ChapterBackdropScene } from '../../shared/components/ChapterSceneArtwork';
import useHorizontalScroll from '../../shared/hooks/useHorizontalScroll';
import { copyToClipboard } from '../../shared/hooks/useToast';
import { playPageTurn, playComicPop, playComicZap, playSheetClose } from '../../shared/utils/comicSfx';
import { updateQueryParam } from '../../shared/utils/urlParams';
import { getRoleLens, prioritizeProjectsByRole } from '../../data/roleLenses';
import { PROJECTS_DATA, ADDITIONAL_MISSIONS, CATEGORIES } from './projectsData';

const ALL_PROJECT_DOSSIERS = [...PROJECTS_DATA, ...ADDITIONAL_MISSIONS];

const Projects = ({
  requestedProjectId,
  requestedFilter,
  activeRole = 'all',
  onSelectRole,
  onRequestHandled,
  onToast
}) => {
  const [activeFilter, setActiveFilter] = useState('ALL MISSIONS');
  const [selectedProject, setSelectedProject] = useState(null);
  const [pdfModalIndex, setPdfModalIndex] = useState(null);
  const [galleryProject, setGalleryProject] = useState(null);
  const [videoProject, setVideoProject] = useState(null);
  const [copiedLinkId, setCopiedLinkId] = useState(null);

  const lens = useMemo(() => getRoleLens(activeRole), [activeRole]);
  const pdfProjects = useMemo(() => PROJECTS_DATA.filter((p) => Boolean(p.pdfUrl)), []);

  const roleOrderedProjects = useMemo(
    () => prioritizeProjectsByRole(PROJECTS_DATA, activeRole),
    [activeRole]
  );

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'ALL MISSIONS'
        ? roleOrderedProjects
        : roleOrderedProjects.filter((p) => p.filterCategories.includes(activeFilter)),
    [activeFilter, roleOrderedProjects]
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
      const target = ALL_PROJECT_DOSSIERS.find((p) => p.id === requestedProjectId);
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
    playPageTurn();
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
        playPageTurn();
        setSelectedProject(null);
        setGalleryProject(null);
        setVideoProject(null);
        setPdfModalIndex(idx);
      }
    },
    [pdfProjects]
  );

  const openGalleryModal = useCallback((project) => {
    if (project?.screens?.length) {
      playPageTurn();
      setSelectedProject(null);
      setPdfModalIndex(null);
      setVideoProject(null);
      setGalleryProject(project);
    }
  }, []);

  const openVideoModal = useCallback((project) => {
    if (project?.videoUrl) {
      playComicPop();
      setSelectedProject(null);
      setPdfModalIndex(null);
      setGalleryProject(null);
      setVideoProject(project);
    }
  }, []);

  const handleFilterChange = useCallback(
    (cat) => {
      playComicPop();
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
      playComicZap();
      setCopiedLinkId(project.id);
      if (onToast) onToast(`Copied direct link for ${project.title}!`, 'success');
    },
    [onToast]
  );

  const closeBrief = useCallback(() => {
    playSheetClose();
    setSelectedProject(null);
    setCopiedLinkId(null);
    updateQueryParam('project', '');
  }, []);
  const closePdf = useCallback(() => {
    playSheetClose();
    setPdfModalIndex(null);
  }, []);
  const closeGallery = useCallback(() => {
    playSheetClose();
    setGalleryProject(null);
  }, []);
  const closeVideo = useCallback(() => {
    playSheetClose();
    setVideoProject(null);
  }, []);

  return (
    <div className="comic-projects-section">
      {/* Subtle Background Halftone & Chromatic Wash */}
      <div className="comic-projects-bg" aria-hidden="true">
        <div className="comic-ambient-wash" />
        <div className="projects-dots-screen has-halftone-parallax" />
        <ChapterBackdropScene chapter="projects" />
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
                onPrev={() => {
                  playComicPop();
                  scrollBy(-300);
                }}
                onNext={() => {
                  playComicPop();
                  scrollBy(300);
                }}
                prevAriaLabel="Scroll projects left"
                nextAriaLabel="Scroll projects right"
                containerClassName="projects-nav-arrows"
                buttonClassName="projects-arrow-btn"
              />
            )}
          </div>

          {onSelectRole && (
            <div className="projects-role-strip">
              <RoleLensBar
                activeRole={activeRole}
                onSelectRole={(roleId) => {
                  onSelectRole(roleId);
                  scrollReset();
                }}
                label="TRACK ORDER:"
              />
              {activeRole !== 'all' && (
                <p className="projects-role-note">{lens.summaryNote}</p>
              )}
            </div>
          )}
        </SectionHeader>

        {/* Project Cards Grid / Scrollable Runway */}
        <Reveal>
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
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={`${activeFilter}-${activeRole}-${project.id}`}
                project={project}
                index={idx}
                onOpenBrief={openBriefModal}
                onOpenVideo={openVideoModal}
                onOpenPdf={openPdfModal}
                onOpenGallery={openGalleryModal}
              />
            ))}
          </div>
        </Reveal>

        {/* Side Quests & Academic / Organization Builds */}
        <Reveal delay={100}>
          <div className="projects-more-shelf" aria-label="Additional shipped builds">
          <div className="more-shelf-header">
            <span className="more-shelf-badge">MORE ARCHIVES • SIDE QUESTS</span>
            <span className="more-shelf-sub">
              Click any build below to inspect its complete Mission Brief dossier ({PROJECTS_DATA.length + ADDITIONAL_MISSIONS.length} total builds)
            </span>
          </div>
          <div className="more-shelf-grid">
            {ADDITIONAL_MISSIONS.map((quest) => (
              <button
                key={quest.id}
                type="button"
                className="more-quest-pill"
                onClick={() => openBriefModal(quest)}
                aria-label={`Open dossier brief for ${quest.title}`}
              >
                <span className="more-quest-tag" style={{ backgroundColor: quest.statusColor, color: quest.statusTextColor }}>
                  {quest.questNumber}
                </span>
                <span className="more-quest-title">{quest.title}</span>
                <span className="more-quest-role">{quest.role}</span>
                <span className="more-quest-cta">DOSSIER ⚡</span>
              </button>
            ))}
          </div>
        </div>
        </Reveal>
      </div>

      {/* Complete Neo-Comic Mission Brief Dossier Modal */}
      {selectedProject && (
        <ComicModal
          onClose={closeBrief}
          titleId="project-modal-title"
          cardClassName="comic-brief-card"
        >
          <div className="comic-modal-header">
            <div className="modal-header-left">
              <div className="modal-header-tag">
                <span>
                  {selectedProject.questNumber} • {selectedProject.category}
                </span>
              </div>
              {selectedProject.status && (
                <span
                  className="modal-status-stamp"
                  style={{
                    backgroundColor: selectedProject.statusColor || '#111111',
                    color: selectedProject.statusTextColor || '#FFE600'
                  }}
                >
                  {selectedProject.status}
                </span>
              )}
              <span className="modal-sfx-callout" aria-hidden="true">
                FWIP! 📖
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
            {/* Panel 01: Masthead & Cover Splash */}
            <div className={`modal-hero-banner ${selectedProject.previewImage ? 'has-cover' : 'no-cover'}`}>
              {selectedProject.previewImage && (
                <div className="modal-cover-thumb">
                  <img
                    src={selectedProject.previewImage}
                    alt={selectedProject.previewAlt || selectedProject.title}
                    width="280"
                    height="160"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <div className="modal-hero-meta">
                <h3 id="project-modal-title" className="modal-title">
                  {selectedProject.title}
                </h3>
                <p className="modal-tagline">
                  {selectedProject.tagline}
                  {selectedProject.role ? ` — ${selectedProject.role}` : ''}
                </p>

                {selectedProject.metrics?.length > 0 && (
                  <div className="modal-metrics-row" aria-label="Mission impact metrics">
                    {selectedProject.metrics.map((metric) => (
                      <span key={metric} className="modal-metric-badge">
                        ★ {metric}
                      </span>
                    ))}
                  </div>
                )}

                {selectedProject.cardTech?.length > 0 && (
                  <div className="modal-tech-chips">
                    {selectedProject.cardTech.map((tech) => (
                      <span key={tech} className="comic-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Comic Speech Bubble Mission Briefing */}
            <div className="modal-speech-bubble">
              <div className="speech-header-row">
                <span className="speech-speaker-tag" aria-hidden="true">MISSION INTEL ⚡</span>
                <span className="comic-panel-index" aria-hidden="true">PANEL 01</span>
              </div>
              <p className="modal-summary-text">{selectedProject.summary}</p>
            </div>

            {/* Panel 02: Side-by-Side Battle Log Comic Gutter */}
            {selectedProject.battleLog && (
              <section className="modal-brief-panel modal-battle-panel" aria-label="Engineering battle log">
                <div className="panel-caption-bar yellow">
                  <span>BATTLE LOG • PROBLEM → POWER MOVE</span>
                  <span className="panel-sfx-burst" aria-hidden="true">BAM! 💥</span>
                </div>
                <div className="battle-split-grid">
                  <div className="battle-gutter-card villain">
                    <div className="battle-card-head">
                      <strong className="battle-badge villain">CHALLENGE</strong>
                      <span className="mini-sfx-tag" aria-hidden="true">BLOCKER!</span>
                    </div>
                    <p>{selectedProject.battleLog.villain}</p>
                  </div>
                  <div className="battle-gutter-card fix">
                    <div className="battle-card-head">
                      <strong className="battle-badge fix">POWER MOVE</strong>
                      <span className="mini-sfx-tag zap" aria-hidden="true">ZAP! ⚡</span>
                    </div>
                    <p>{selectedProject.battleLog.powerMove}</p>
                  </div>
                </div>
              </section>
            )}

            {/* Case Study 3-Panel Strip (UI/UX projects) */}
            {selectedProject.caseStudy && (
              <section className="modal-brief-panel modal-case-study-panel" aria-label="UI UX case study">
                <div className="panel-caption-bar violet">
                  <span>UI/UX CASE STUDY</span>
                  <span className="comic-panel-index light" aria-hidden="true">3-PANEL STRIP</span>
                </div>
                <div className="brief-case-strip">
                  <div className="brief-case-cell">
                    <strong>01 • Problem</strong>
                    <p>{selectedProject.caseStudy.challenge}</p>
                  </div>
                  <div className="brief-case-cell">
                    <strong>02 • UX Fix</strong>
                    <p>{selectedProject.caseStudy.solution}</p>
                  </div>
                  <div className="brief-case-cell">
                    <strong>03 • Outcome</strong>
                    <p>{selectedProject.caseStudy.outcome}</p>
                  </div>
                </div>
              </section>
            )}

            {/* Dual Comic Sheet Gutter: Key Features & Stack Architecture */}
            <div className="brief-dual-grid">
              <section className="modal-brief-panel" aria-label="Key features and outcomes">
                <div className="panel-caption-bar pink">
                  <span>KEY FEATURES &amp; OUTCOMES</span>
                  <span className="comic-panel-index light" aria-hidden="true">PANEL 02</span>
                </div>
                <ul className="modal-feature-list">
                  {selectedProject.features.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </section>

              <section className="modal-brief-panel" aria-label="Architecture and tech stack">
                <div className="panel-caption-bar cyan">
                  <span>ARCHITECTURE &amp; TECH STACK</span>
                  <span className="comic-panel-index" aria-hidden="true">PANEL 03</span>
                </div>
                <div className="modal-arch-list">
                  {selectedProject.architecture.map((layer, i) => (
                    <div key={i} className="modal-arch-row">
                      <strong>{layer.label}</strong>
                      <span>{layer.value}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {selectedProject.designSpecs && (
              <section className="modal-brief-panel modal-specs-panel" aria-label="Design system tokens">
                <div className="panel-caption-bar green">
                  <span>DESIGN SYSTEM TOKENS</span>
                  <span className="mini-sfx-tag" aria-hidden="true">GRIDLOCK!</span>
                </div>
                <div className="brief-specs-body">
                  <div className="design-spec-swatches">
                    {selectedProject.designSpecs.palette.map((sw) => (
                      <span key={sw.hex} className="brief-swatch-chip">
                        <i className="design-swatch-dot" style={{ backgroundColor: sw.hex }} />
                        {sw.name} ({sw.hex})
                      </span>
                    ))}
                  </div>
                  <div className="brief-specs-meta">
                    <div className="modal-arch-row">
                      <strong>Typography</strong>
                      <span>{selectedProject.designSpecs.typography}</span>
                    </div>
                    <div className="modal-arch-row">
                      <strong>System</strong>
                      <span>{selectedProject.designSpecs.system}</span>
                    </div>
                  </div>
                </div>
              </section>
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
