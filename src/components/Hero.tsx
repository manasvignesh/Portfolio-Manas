import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { IDENTITY } from '../data/portfolio';
import { useLamp } from '../lib/lampContext';
import './Hero.css';

interface HeroProps {
  onExploreWork?: () => void;
}

type RevealPhase = 'waiting' | 'revealing' | 'settled';

const HERO_SCRIBBLE_NOTES = ['B.Tech CSE (DS)', 'MLRIT · CIE', 'apps, AI & games'];

const HERO_PROOF_DESKTOP = [
  'Live on Google Play · Breakpoint',
  'AWS Cloud Trek Top 6',
  'Spawn (PyPI) OSS',
];

const HERO_PROOF_COMPACT = [
  'Live on Google Play · Breakpoint',
  'AWS Cloud Trek Top 6',
  'Spawn OSS Contributor',
];

export function Hero({ onExploreWork }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const autoTimerRef = useRef<number | null>(null);
  const { lightsRevealed, markLightsRevealed } = useLamp();
  const [isCompactWidth, setIsCompactWidth] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 1280px)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 1280px)');
    const sync = () => setIsCompactWidth(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const heroProofItems = isCompactWidth ? HERO_PROOF_COMPACT : HERO_PROOF_DESKTOP;

  const [phase, setPhase] = useState<RevealPhase>(() =>
    lightsRevealed ? 'settled' : 'waiting'
  );
  const phaseRef = useRef<RevealPhase>(phase);
  phaseRef.current = phase;

  const clearAutoTimer = () => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  };

  const finishImmediately = useCallback(() => {
    clearAutoTimer();
    if (phaseRef.current === 'settled') return;
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    const el = rootRef.current;
    if (el) {
      gsap.set(
        ['.hero-portrait-wrap', '.hero-title-inner', '.hero-reveal-item', '.hero-scribble'],
        { clearProps: 'opacity,transform' }
      );
      el.style.setProperty('--exposure', '1');
    }
    phaseRef.current = 'settled';
    setPhase('settled');
    markLightsRevealed();
  }, [markLightsRevealed]);

  const startReveal = useCallback(() => {
    clearAutoTimer();
    const el = rootRef.current;
    if (!el || phaseRef.current !== 'waiting') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishImmediately();
      return;
    }

    phaseRef.current = 'revealing';
    setPhase('revealing');

    const tl = gsap.timeline({
      onComplete: () => {
        if (rootRef.current) {
          rootRef.current.style.setProperty('--exposure', '1');
        }
        timelineRef.current = null;
        phaseRef.current = 'settled';
        setPhase('settled');
        markLightsRevealed();
      },
    });

    timelineRef.current = tl;

    // 400ms warm tungsten flicker pulses -> exposure ramps to full while hero enters
    tl.to(el, { '--exposure': 0.56, duration: 0.08, ease: 'steps(1)' })
      .to(el, { '--exposure': 0.16, duration: 0.07, ease: 'steps(1)' })
      .to(el, { '--exposure': 0.84, duration: 0.09, ease: 'steps(1)' })
      .to(el, { '--exposure': 0.34, duration: 0.08, ease: 'steps(1)' })
      .to(el, { '--exposure': 1, duration: 0.32, ease: 'power2.out' })
      .fromTo(
        '.hero-portrait-wrap',
        { y: 18, scale: 1.03 },
        { y: 0, scale: 1, duration: 0.62, ease: 'power3.out', clearProps: 'transform' },
        '-=0.28'
      )
      .fromTo(
        '.hero-title-inner',
        { yPercent: 104 },
        { yPercent: 0, duration: 0.58, ease: 'power4.out', clearProps: 'transform' },
        '-=0.52'
      )
      .fromTo(
        '.hero-reveal-item',
        { opacity: 0.34, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        '-=0.4'
      )
      .fromTo(
        '.hero-scribble',
        { opacity: 0, y: 8, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.32,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        '-=0.28'
      );
  }, [finishImmediately, markLightsRevealed]);

  // Initial exposure & waiting reveal lifecycle + Esc / keypress / scroll handling
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || lightsRevealed) {
      finishImmediately();
      return;
    }

    el.style.setProperty('--exposure', '0.12');
    autoTimerRef.current = window.setTimeout(() => {
      startReveal();
    }, 2200);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key === 'Tab') return;
      if (e.key === 'Escape') {
        finishImmediately();
        return;
      }
      if (phaseRef.current === 'waiting') {
        startReveal();
      }
    };

    const handleScrollSkip = () => {
      if (window.scrollY > 100 && phaseRef.current !== 'settled') {
        finishImmediately();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScrollSkip, { passive: true });

    return () => {
      clearAutoTimer();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScrollSkip);
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
    };
  }, [finishImmediately, lightsRevealed, startReveal]);

  // Subtle pointer-reactive studio light drift on desktop fine pointers only
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.setProperty('--hero-px', currentX.toFixed(3));
      el.style.setProperty('--hero-py', currentY.toFixed(3));
      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    el.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      el.removeEventListener('pointermove', handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleStageClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (phase === 'waiting') {
      startReveal();
      return;
    }
    if (phase === 'revealing' && !target?.closest('a')) {
      finishImmediately();
    }
  };

  const handleExplore = (e: React.MouseEvent) => {
    if (phase !== 'settled') {
      finishImmediately();
    }
    if (onExploreWork) {
      e.preventDefault();
      onExploreWork();
    }
  };

  return (
    <section
      ref={rootRef}
      className={`hero-screen is-${phase}`}
      aria-labelledby="hero-manas-heading"
      onClick={handleStageClick}
    >
      {/* Layered volumetric darkroom stage: deep obsidian ground, red directional key cone, navy cyclorama, film grain */}
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-stage-base" />
        <div className="hero-cyclorama-wash" />
        <div className="hero-key-cone" />
        <div className="hero-beam-crimson" />
        <div className="hero-beam-blue" />
        <div className="hero-grain-layer" />
        <div className="hero-vignette" />
      </div>

      <div className="container hero-grid">
        {/* Layer 1 (z-order: behind portrait cutout on desktop): Eyebrow + Monumental Display Title */}
        <div className="hero-title-layer">
          <p className="hero-eyebrow font-mono-meta hero-reveal-item">{IDENTITY.eyebrow}</p>
          <h1 id="hero-manas-heading" className="hero-title-mask">
            <span className="hero-title-inner font-display">{IDENTITY.displayName}</span>
          </h1>
        </div>

        {/* Layer 2 (z-order: overlaps trailing edge of oversized title): Portrait Cutout + Scribble */}
        <div className="hero-portrait-stage">
          <div className="hero-portrait-parallax">
            <div className="hero-portrait-wrap">
              <div className="hero-portrait-rim" aria-hidden="true" />
              <div className="hero-portrait-cool" aria-hidden="true" />
              <picture>
                <source
                  media="(max-width: 760px)"
                  srcSet="/assets/portrait/manas-cutout-mobile.webp"
                  type="image/webp"
                />
                <source srcSet="/assets/portrait/manas-cutout.webp" type="image/webp" />
                <img
                  src="/assets/portrait/manas-cutout.png"
                  alt="Portrait of Y. Manas Vignesh Varma wearing a dark collared shirt and CIE MLRIT lanyard"
                  className="hero-portrait-img"
                  width={940}
                  height={1066}
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>

              <aside className="hero-scribble" aria-label="Personal notes">
                <div className="hero-scribble__words">
                  {HERO_SCRIBBLE_NOTES.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
                <svg
                  className="hero-scribble__arrow"
                  viewBox="0 0 92 52"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M78 6C56 12 34 22 10 38"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M21 40L9 39L13 27"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </aside>
            </div>
          </div>
        </div>

        {/* Layer 3 (z-order: readable editorial column below title) */}
        <div className="hero-copy-parallax">
          <div className="hero-copy">
            <p className="hero-role font-mono-meta hero-reveal-item">{IDENTITY.tagline}</p>

            <p className="hero-intro hero-reveal-item">
              {IDENTITY.intro}
              <span className="hero-cursor-bar" aria-hidden="true" />
            </p>

            <div className="hero-actions hero-reveal-item">
              <a href="#workspace" onClick={handleExplore} className="btn-primary">
                <span>Explore My Work</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <Link
                to="/about"
                viewTransition
                onClick={() => phase !== 'settled' && finishImmediately()}
                className="btn-ghost"
              >
                <span>About Me</span>
              </Link>
            </div>

            <ul className="hero-proof-strip hero-reveal-item" aria-label="Verified milestones">
              {heroProofItems.map((item) => (
                <li key={item} className="hero-proof-item font-mono-meta">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {phase === 'waiting' && (
        <button
          type="button"
          className="hero-lights-prompt font-mono-meta"
          onClick={(e) => {
            e.stopPropagation();
            startReveal();
          }}
        >
          <span className="hero-lights-prompt__dot" aria-hidden="true" />
          <span>click to switch on the lights</span>
        </button>
      )}

      <div className="hero-scroll-cue font-mono-meta" aria-hidden="true">
        <span>Scroll into workspace</span>
        <span className="hero-scroll-cue__line" />
      </div>
    </section>
  );
}
