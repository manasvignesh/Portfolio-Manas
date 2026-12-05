import { useEffect, useRef, useState } from 'react';
import { Link, useViewTransitionState } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Cpu,
  Leaf,
  MapPin,
  Ticket,
  Waves,
} from 'lucide-react';
import { MORE_WORK_PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import './MoreWorkExhibition.css';

function CardBadgeIcon({ kind }: { kind: ProjectCaseStudy['cardIcon'] }) {
  switch (kind) {
    case 'vaak':
      return <Waves size={18} aria-hidden="true" />;
    case 'beenhere':
      return <MapPin size={18} aria-hidden="true" />;
    case 'chronofix':
      return <CalendarClock size={18} aria-hidden="true" />;
    case 'aara':
      return <Leaf size={18} aria-hidden="true" />;
    case 'ems':
      return <Ticket size={18} aria-hidden="true" />;
    case 'retrosense':
    default:
      return <Cpu size={18} aria-hidden="true" />;
  }
}

/* Custom crisp artwork for VAAK waveform & ChronoFix split-flap clock matching revised exhibition reference */
function CardVisual({ project }: { project: ProjectCaseStudy }) {
  if (project.cardIcon === 'vaak') {
    const bars = [14, 24, 18, 36, 52, 34, 68, 92, 60, 84, 48, 72, 38, 56, 28, 42, 20, 30, 16];
    return (
      <div className="exhibit-art exhibit-art--vaak" aria-hidden="true">
        <div className="vaak-wave-row">
          {bars.map((h, i) => (
            <span
              key={i}
              className="vaak-wave-bar"
              style={{ height: `${h}%`, '--bar-delay': `${i * 70}ms` } as React.CSSProperties}
            />
          ))}
        </div>
      </div>
    );
  }

  if (project.cardIcon === 'chronofix') {
    return (
      <div className="exhibit-art exhibit-art--chronofix" aria-hidden="true">
        <div className="flipclock-frame">
          <div className="flipclock-digit">
            <span>09</span>
          </div>
          <div className="flipclock-digit">
            <span>30</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="exhibit-art" aria-hidden="true">
      {project.posterArt && (
        <img
          src={project.posterArt}
          alt=""
          className="exhibit-art__img"
          loading="lazy"
          width={360}
          height={480}
        />
      )}
    </div>
  );
}

export function MoreWorkExhibition() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateProgress = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollProgress(max > 4 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
    };

    updateProgress();
    el.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      el.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.56));
    el.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="more-work"
      className="morework-section"
      aria-labelledby="morework-heading"
    >
      <div className="morework-floor-glow" aria-hidden="true" />

      <div className="morework-shell">
        {/* Left Title & Controls Column matching revised OTHER BUILDS / MORE WORK reference */}
        <div className="morework-copy">
          <p className="morework-eyebrow font-mono-meta">OTHER BUILDS</p>
          <h2 id="morework-heading" className="morework-title font-display">
            <span className="morework-title__ivory">MORE </span>
            <span className="morework-title__accent font-serif-accent">work</span>
          </h2>
          <p className="morework-desc">
            A few other projects, experiments and systems I&apos;ve built.
          </p>

          <div className="morework-controls">
            <button
              type="button"
              className="morework-arrow"
              onClick={() => scrollByCards(-1)}
              aria-label="Scroll previous projects"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="morework-arrow morework-arrow--next"
              onClick={() => scrollByCards(1)}
              aria-label="Scroll next projects"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>

          <Link to="/work" viewTransition className="morework-archive-link">
            <span>View complete archive</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="morework-stage">
          {/* Horizontally scrollable exhibition gallery */}
          <div
            ref={trackRef}
            className="morework-track"
            data-lenis-prevent
            role="region"
            aria-label="Project exhibition gallery"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollByCards(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollByCards(-1);
              }
            }}
          >
            {MORE_WORK_PROJECTS.map((project, idx) => (
              <ExhibitCard
                key={project.slug}
                project={project}
                isStraight={focusedIndex === idx}
                onFocusCard={() => setFocusedIndex(idx)}
                onBlurCard={() => setFocusedIndex(null)}
              />
            ))}
          </div>

          <div className="morework-progress" aria-hidden="true">
            <div
              className="morework-progress__bar"
              style={{ width: `${Math.max(18, scrollProgress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ExhibitCard({
  project,
  isStraight,
  onFocusCard,
  onBlurCard,
}: {
  project: ProjectCaseStudy;
  isStraight: boolean;
  onFocusCard: () => void;
  onBlurCard: () => void;
}) {
  const to = `/work/${project.slug}`;
  const isTransitioning = useViewTransitionState(to);

  return (
    <Link
      to={to}
      viewTransition
      className={`exhibit-card ${isStraight ? 'is-focused' : ''}`}
      style={{ '--card-accent': project.accentColor } as React.CSSProperties}
      onMouseEnter={onFocusCard}
      onMouseLeave={onBlurCard}
      onFocus={onFocusCard}
      onBlur={onBlurCard}
    >
      <div
        style={
          isTransitioning
            ? {
                viewTransitionName: `project-media-${project.slug}`,
                position: 'absolute',
                inset: 0,
              }
            : { position: 'absolute', inset: 0 }
        }
      >
        <CardVisual project={project} />
      </div>

      <div className="exhibit-card__scrim" aria-hidden="true" />

      <div className="exhibit-card__body">
        <div className="exhibit-card__top-row">
          <span className="exhibit-card__icon">
            <CardBadgeIcon kind={project.cardIcon} />
          </span>
          <span className="exhibit-card__arrow" aria-hidden="true">
            <ArrowUpRight size={17} />
          </span>
        </div>

        <span className="exhibit-card__status font-mono-meta">{project.status}</span>
        <h3
          className="exhibit-card__title"
          style={isTransitioning ? { viewTransitionName: `project-title-${project.slug}` } : undefined}
        >
          {project.title}
        </h3>
        <p className="exhibit-card__desc">{project.shortDescription}</p>
      </div>

      <span className="exhibit-card__rim" aria-hidden="true" />
    </Link>
  );
}
