import './_projectsScroll.css'
import stringToPseudoUUID from '../../../utils/v3UUIDEncode';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFiles } from '../../../contexts/FilesContext';
import getThumbnailPath from '../../../utils/getBucketThumbnail';
import MarkdownView from '../../features/MarkdownView/MarkdownView';
import getFileName from '../../../utils/getFileName';

interface LightboxState {
  path: string;
  name: string;
}



function formatDate(raw: string): { day: string; month: string; year: string } {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) {
    return { day: raw, month: '', year: '' };
  }
  return {
    day: d.toLocaleDateString('en-US', { day: '2-digit' }),
    month: d.toLocaleDateString('en-US', { month: 'short' }),
    year: d.toLocaleDateString('en-US', { year: 'numeric' }),
  };
}

export default function ProjectsScroll(): JSX.Element {
  const { items, isLoading, error } = useFiles();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent): void {
      if (e.key === 'Escape') setLightbox(null);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    function handleScroll(): void {
      if (!sectionRef.current) return;
      // Show once the section's own header has scrolled out of view, rather
      // than a fixed pixel count, so this works no matter where in the page
      // ProjectsScroll is mounted. getBoundingClientRect is always relative
      // to the viewport regardless of which element is actually scrolling.
      setShowBackToTop(sectionRef.current.getBoundingClientRect().top < -200);
    }

    // Scroll events don't bubble, but they ARE still delivered to ancestors
    // during the capture phase — so listening on `document` with capture
    // catches a scroll on window *or* on any scrollable container in the
    // page, without needing to know (or correctly guess) which one it is.
    handleScroll();
    document.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  function scrollToTop(): void {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  if (isLoading) {
    return (
      <div className="projectsScroll" data-testid="projectsScroll">
        <div className="logStatus">Reading the log…</div>
      </div>
    );
  }

  if (error != null) {
    console.log('Error: ' + error.toString());
    return (
      <div className="projectsScroll" data-testid="projectsScroll">
        <div className="logStatus logStatus--error">Couldn't load the log — {error.message}</div>
      </div>
    );
  }

  return (
    <div className="projectsScroll" data-testid="projectsScroll" ref={sectionRef}>
      <header className="logHeader">
        <h1 className="logHeader__title">Project Log</h1>
        <p className="logHeader__meta">
          {items.length} entr{items.length === 1 ? 'y' : 'ies'}
        </p>
      </header>

      <ol className="logEntries">
        {items.map((item) => {
          const { day, month, year } = formatDate(item.date);
          return (
            <li
              className="logEntry"
              key={stringToPseudoUUID(item.date)}
              id={stringToPseudoUUID(item.pageName)}
            >
              <div className="logEntry__date">
                <span className="logEntry__node" aria-hidden="true" />
                <span className="logEntry__day">{day}</span>
                <span className="logEntry__monthYear">
                  {month} {year}
                </span>
              </div>

              <div className="logEntry__body">
                <h2 className="logEntry__title">{item.pageName}</h2>

                <div className="logEntry__description">
                  <MarkdownView content={item.description} />
                </div>

                {item.videoFiles.length > 0 && (
                  <div className="logMedia logMedia--video">
                    {item.videoFiles.map((video) => (
                      <figure className="logMedia__item" key={stringToPseudoUUID(video.fileName)}>
                        <video controls preload="metadata">
                          <source src={video.filePath} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                        <figcaption>{getFileName(video.fileName)}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}

                {item.imageFiles.length > 0 && (
                  <div className="logMedia logMedia--images">
                    {item.imageFiles.map((image) => (
                      <button
                        type="button"
                        className="logThumb"
                        key={stringToPseudoUUID(image.fileName)}
                        onClick={() => setLightbox({ path: image.filePath, name: image.fileName })}
                      >
                        <img
                          src={getThumbnailPath(image.filePath)}
                          alt={image.fileName}
                          className="logThumb__img"
                          loading="lazy"
                        />
                        <span className="logThumb__label">{getFileName(image.fileName)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        className={`backToTop ${showBackToTop ? 'backToTop--visible' : ''}`}
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={scrollToTop}
      >
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M12 5 L19 13 L16.5 13 L12 8.3 L7.5 13 L5 13 Z" fill="currentColor" />
        </svg>
        <span className="backToTop__label">Top</span>
      </button>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={getFileName(lightbox.name)}
          onClick={() => setLightbox(null)}
        >
          <button className="lightbox__close" type="button" aria-label="Close" onClick={() => setLightbox(null)}>
            ×
          </button>
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.path} alt={lightbox.name} className="lightbox__img" />
            <figcaption>{getFileName(lightbox.name)}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}