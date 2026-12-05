import { useState } from 'react';
import { Link, useViewTransitionState } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Flame, Gamepad2, Play, Smartphone, Sparkles, Zap } from 'lucide-react';
import { FEATURED_PEN_FIGHT } from '../data/portfolio';
import { PenFlickDemo } from './PenFlickDemo';
import './PenFightShowcase.css';

const PEN_ROSTER = [
  { name: 'Classic Ballpoint', src: '/assets/projects/pen-fight/classic-ballpoint.webp' },
  { name: 'Chunky Marker', src: '/assets/projects/pen-fight/chunky-marker.webp' },
  { name: 'Gold Fountain', src: '/assets/projects/pen-fight/gold-fountain.webp' },
  { name: 'Hyper Gel Pro', src: '/assets/projects/pen-fight/hyper-gel-pro.webp' },
  { name: 'Neon Highlighter', src: '/assets/projects/pen-fight/neon-highlighter.webp' },
  { name: 'Vortex Spinner', src: '/assets/projects/pen-fight/vortex-spinner.webp' },
];

type VisualMode = 'classroom' | 'gameplay' | 'interactive';

export function PenFightShowcase() {
  const [mode, setMode] = useState<VisualMode>('classroom');
  const isTransitioningToCase = useViewTransitionState('/work/pen-fight');

  return (
    <section
      id="pen-fight"
      className="penfight-section"
      aria-labelledby="penfight-heading"
    >
      {/* Atmospheric background layer transitioning from cool dark left to warm tungsten classroom */}
      <div className="penfight-ambient" aria-hidden="true">
        <div className="penfight-ambient__warm" />
      </div>

      <div className="container penfight-grid">
        {/* Left Editorial Column matching Screen 05 Reference */}
        <div className="penfight-copy">
          <div className="penfight-top-meta">
            <Link to="/work" viewTransition className="section-back-crumb">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Projects · 02 / Flagship Game Build</span>
            </Link>
            <span className="status-chip status-chip--amber">{FEATURED_PEN_FIGHT.status}</span>
          </div>

          <h2
            id="penfight-heading"
            className="penfight-title font-display"
            style={isTransitioningToCase ? { viewTransitionName: 'project-title-pen-fight' } : undefined}
          >
            <span className="penfight-title__ivory">PEN </span>
            <span className="penfight-title__red">FIGHT</span>
          </h2>

          <p className="penfight-sub-spaced font-mono-meta">THE AURA WARS</p>

          <p className="penfight-desc">
            A competitive physics-based game that turns classic classroom desk pen fights into
            best-of-three duels — built with Matter.js rigid-body spin &amp; flick physics, 6
            unlockable pens, Aura Points progression, and Capacitor Android &amp; web multiplayer.
          </p>

          <div className="penfight-features" role="list" aria-label="Pen Fight features">
            <div className="penfight-feature" role="listitem">
              <Gamepad2 size={18} aria-hidden="true" />
              <span>Multiplayer (Best of 3)</span>
            </div>
            <div className="penfight-feature" role="listitem">
              <Zap size={18} aria-hidden="true" />
              <span>Unique Pens &amp; Handling</span>
            </div>
            <div className="penfight-feature" role="listitem">
              <Sparkles size={18} aria-hidden="true" />
              <span>Aura Points &amp; Unlocks</span>
            </div>
            <div className="penfight-feature" role="listitem">
              <Smartphone size={18} aria-hidden="true" />
              <span>Mobile Touch Controls</span>
            </div>
          </div>

          {/* Unlockable pen renders strip */}
          <div className="pen-roster-strip" aria-label="Unlockable pen lineup">
            {PEN_ROSTER.map((pen) => (
              <div key={pen.name} className="pen-roster-chip" title={pen.name}>
                <img src={pen.src} alt={pen.name} width={72} height={24} loading="lazy" />
              </div>
            ))}
          </div>

          <div className="penfight-actions">
            {FEATURED_PEN_FIGHT.liveLink && (
              <a
                href={FEATURED_PEN_FIGHT.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Open Release Site</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              className="btn-outline-red"
              onClick={() => setMode((prev) => (prev === 'interactive' ? 'classroom' : 'interactive'))}
            >
              <Flame size={16} aria-hidden="true" />
              <span>{mode === 'interactive' ? 'View Classroom Art' : 'Try Desk Flick Demo'}</span>
            </button>
            <Link to="/work/pen-fight" viewTransition className="case-study-link">
              <span>Full Case Study</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Classroom Stage / Gameplay Footage / Interactive Flick Sandbox */}
        <div className="penfight-stage">
          <div className="penfight-stage__tabs" role="tablist" aria-label="Pen Fight showcase views">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'classroom'}
              className={`penfight-tab ${mode === 'classroom' ? 'is-active' : ''}`}
              onClick={() => setMode('classroom')}
            >
              Classroom Scene
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'gameplay'}
              className={`penfight-tab ${mode === 'gameplay' ? 'is-active' : ''}`}
              onClick={() => setMode('gameplay')}
            >
              <Play size={12} aria-hidden="true" />
              <span>Real Gameplay Capture</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'interactive'}
              className={`penfight-tab ${mode === 'interactive' ? 'is-active' : ''}`}
              onClick={() => setMode('interactive')}
            >
              <span className="penfight-tab__dot" aria-hidden="true" />
              <span>Try Flick Physics</span>
            </button>
          </div>

          {mode === 'classroom' && (
            <figure
              className="penfight-frame"
              style={isTransitioningToCase ? { viewTransitionName: 'project-media-pen-fight' } : undefined}
            >
              <img
                src="/assets/projects/pen-fight/classroom-match.webp"
                alt="Pen Fight classroom desk duel artwork with warm afternoon sunlight"
                className="penfight-frame__media"
                width={960}
                height={640}
                loading="lazy"
              />
              <div className="penfight-frame__inset">
                <img
                  src="/assets/projects/pen-fight/arena-poster.jpg"
                  alt="Pen Fight Arena live Whip Crit impact frame"
                  width={168}
                  height={311}
                  loading="lazy"
                />
                <span className="font-mono-meta">Arena Replay Frame</span>
              </div>
              <figcaption className="penfight-frame__caption">
                Concept classroom illustration paired with live School Oak Desk build screenshot.
              </figcaption>
            </figure>
          )}

          {mode === 'gameplay' && (
            <figure
              className="penfight-frame"
              style={isTransitioningToCase ? { viewTransitionName: 'project-media-pen-fight' } : undefined}
            >
              <video
                className="penfight-frame__video"
                controls
                playsInline
                preload="none"
                width={640}
                height={420}
                poster="/assets/projects/pen-fight/arena-poster.jpg"
              >
                <source src="/assets/projects/pen-fight/arena.webm" type="video/webm" />
                <source src="/assets/projects/pen-fight/arena.mp4" type="video/mp4" />
              </video>
              <figcaption className="penfight-frame__caption">
                {FEATURED_PEN_FIGHT.video?.caption}
              </figcaption>
            </figure>
          )}

          {mode === 'interactive' && <PenFlickDemo />}
        </div>
      </div>
    </section>
  );
}
