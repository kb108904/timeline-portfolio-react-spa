import './_projectsScroll.css'
import stringToPseudoUUID from '../../../utils/v3UUIDEncode';
import { useEffect, useRef, useState } from 'react';
import { useFiles } from '../../../contexts/FilesContext';
import getThumbnailPath from '../../../utils/getBucketThumbnail';
import MarkdownView from '../../features/MarkdownView/MarkdownView';
import getFileName from '../../../utils/getFileName';

interface LightboxState {
  path: string;
  name: string;
}

/**
 * Finds the nearest ancestor that actually scrolls, so a scroll listener
 * works whether the page scrolls on `window` or inside a contained wrapper
 * (e.g. a `.cust-scrollbar-lg` panel). Falls back to `window`.
 */
function getScrollParent(node: HTMLElement | null): HTMLElement | Window {
  let el = node?.parentElement ?? null;
  while (el) {
    const { overflowY } = window.getComputedStyle(el);
    if (overflowY === 'auto' || overflowY === 'scroll') {
      return el;
    }
    el = el.parentElement;
  }
  return window;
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

    const scrollParent = getScrollParent(sectionRef.current);
    handleScroll();
    scrollParent.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollParent.removeEventListener('scroll', handleScroll);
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