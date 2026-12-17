import React, { useState, useEffect, useRef, useCallback } from 'react';
import ScrollableTabStrip from '../../shared/components/ScrollableTabStrip';
import { MediaModalShell } from '../../shared/components/ComicModal';
import { playPageTurn } from '../../shared/utils/comicSfx';

const PdfShowcaseModal = ({ projects, activeIndex, onSelectProject, onClose }) => {
  const activeProject = projects[activeIndex];
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(activeProject?.pdfPages || 1);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const renderTaskRef = useRef(null);
  const pendingTargetPageRef = useRef(1);

  // Lazy-load PDF.js and fetch the active PDF document
  useEffect(() => {
    if (!activeProject) return undefined;

    let cancelled = false;
    let loadingTask = null;

    setLoading(true);
    setError(null);
    setPdfDoc(null);
    setNumPages(activeProject.pdfPages || 1);

    const loadDocument = async () => {
      try {
        const pdfjsLib = await import('pdfjs-dist/build/pdf');
        if (cancelled) return;

        pdfjsLib.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL || ''}/pdf.worker.min.js`;
        loadingTask = pdfjsLib.getDocument(activeProject.pdfUrl);

        const doc = await loadingTask.promise;
        if (cancelled) {
          if (typeof doc.destroy === 'function') doc.destroy();
          return;
        }

        const total = doc.numPages || activeProject.pdfPages || 1;
        const target = Math.min(Math.max(1, pendingTargetPageRef.current || 1), total);
        pendingTargetPageRef.current = 1;
        setNumPages(total);
        setPageNum(target);
        setPdfDoc(doc);
        setLoading(false);
      } catch (err) {
        if (cancelled) return;
        setError(err?.message || 'Unable to preview PDF inline.');
        setLoading(false);
      }
    };

    loadDocument();

    return () => {
      cancelled = true;
      if (loadingTask && typeof loadingTask.destroy === 'function') {
        loadingTask.destroy();
      }
    };
  }, [activeProject]);

  // Render the current PDF page onto the canvas
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return undefined;

    let cancelled = false;

    const renderPage = async () => {
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch (e) {}
      }

      try {
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const stageWidth = stageRef.current?.clientWidth || 900;
        const baseViewport = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const renderScale = (Math.min(Math.max(stageWidth, 480), 1080) / baseViewport.width) * dpr;
        const viewport = page.getViewport({ scale: renderScale });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const task = page.render({ canvasContext: ctx, viewport });
        renderTaskRef.current = task;
        await task.promise;
      } catch (err) {
        if (err?.name !== 'RenderingCancelledException' && !cancelled) {
          setError('Unable to render PDF page.');
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch (e) {}
      }
    };
  }, [pdfDoc, pageNum]);

  const handlePrev = useCallback(() => {
    if (pageNum > 1) {
      playPageTurn();
      setPageNum((p) => p - 1);
    } else if (activeIndex > 0) {
      playPageTurn();
      const prevProj = projects[activeIndex - 1];
      pendingTargetPageRef.current = prevProj.pdfPages || 1;
      onSelectProject(activeIndex - 1);
    }
  }, [pageNum, activeIndex, projects, onSelectProject]);

  const handleNext = useCallback(() => {
    if (pageNum < numPages) {
      playPageTurn();
      setPageNum((p) => p + 1);
    } else if (activeIndex < projects.length - 1) {
      playPageTurn();
      pendingTargetPageRef.current = 1;
      onSelectProject(activeIndex + 1);
    }
  }, [pageNum, numPages, activeIndex, projects.length, onSelectProject]);

  const handleTabClick = (idx) => {
    if (idx === activeIndex) return;
    playPageTurn();
    pendingTargetPageRef.current = 1;
    onSelectProject(idx);
  };

  if (!activeProject) return null;

  const isFirstOverall = activeIndex === 0 && pageNum <= 1;
  const isLastOverall = activeIndex === projects.length - 1 && pageNum >= numPages;
  const nextLabel =
    pageNum >= numPages && activeIndex < projects.length - 1
      ? `Next: ${projects[activeIndex + 1].title} ›`
      : 'Next ›';
  const prevLabel =
    pageNum <= 1 && activeIndex > 0
      ? `‹ ${projects[activeIndex - 1].title}`
      : '‹ Prev';

  return (
    <MediaModalShell
      titleId="pdf-modal-title"
      heading={activeProject.title}
      closeLabel="Close PDF modal"
      onClose={onClose}
      onPrev={handlePrev}
      onNext={handleNext}
      stageRef={stageRef}
      headerLeftExtra={
        projects.length > 1 ? (
          <ScrollableTabStrip
            items={projects}
            activeKey={activeIndex}
            ariaLabel="Switch project showcase PDF"
            listClassName="pdf-tabs"
            shellClassName="dark"
            renderTab={(p, idx, revealChild) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`pdf-tab-btn ${idx === activeIndex ? 'active' : ''}`}
                onClick={(e) => {
                  handleTabClick(idx);
                  revealChild(e.currentTarget);
                }}
              >
                {p.title}
              </button>
            )}
          />
        ) : null
      }
      headerActions={
        <>
          <a
            href={activeProject.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pdf-link-btn"
            title="Open raw PDF in a new tab"
          >
            Open PDF ↗
          </a>
          <a
            href={activeProject.pdfUrl}
            download={activeProject.pdfFileName}
            className="pdf-link-btn"
            title="Download PDF"
          >
            Download ⬇
          </a>
        </>
      }
      footer={
        <>
          <button
            type="button"
            className="pdf-step-btn"
            onClick={handlePrev}
            disabled={isFirstOverall}
            aria-label="Previous page"
          >
            {prevLabel}
          </button>

          <span className="pdf-page-counter">
            Page {pageNum} / {numPages}
          </span>

          <button
            type="button"
            className="pdf-step-btn primary"
            onClick={handleNext}
            disabled={isLastOverall}
            aria-label="Next page"
          >
            {nextLabel}
          </button>
        </>
      }
    >
      {loading && <div className="pdf-status-msg">Loading PDF…</div>}

      {error ? (
        <div className="pdf-error-box">
          <p>{error}</p>
          <a
            href={activeProject.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="comic-card-btn pdf-link"
          >
            Open PDF in New Tab ↗
          </a>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          className={`pdf-canvas ${loading ? 'is-loading' : ''}`}
          aria-label={`${activeProject.title} PDF page ${pageNum} of ${numPages}`}
        />
      )}
    </MediaModalShell>
  );
};

export default React.memo(PdfShowcaseModal);
