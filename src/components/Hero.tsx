import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { IDENTITY } from '../data/portfolio';
import './Hero.css';

interface HeroProps {
  onExploreWork?: () => void;
}

export function Hero({ onExploreWork }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyPlayed = sessionStorage.getItem('afterHoursHeroPlayed') === '1';

    if (prefersReduced || alreadyPlayed) {
      el.classList.add('is-settled');
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          sessionStorage.setItem('afterHoursHeroPlayed', '1');
          el.classList.add('is-settled');
        },
      });

      tl.fromTo(
        '.hero-portrait-wrap',
        { opacity: 0, y: 18, scale: 1.03 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65 }
      )
        .fromTo(
          '.hero-title-inner',
          { yPercent: 104 },
          { yPercent: 0, duration: 0.62, ease: 'power4.out' },
          '-=0.48'
        )
        .fromTo(
          '.hero-reveal-item',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.055 },
          '-=0.38'
        )
        .fromTo(
          '.hero-scribble',
          { opacity: 0, y: 8, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.36 },
          '-=0.28'
        );
    }, el);

    // Subtle pointer-reactive studio light drift on desktop fine pointers only
    const prefersFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!prefersFinePointer) {
      return () => ctx.revert();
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
      ctx.revert();
    };
  }, []);

  const handleExplore = (e: React.MouseEvent) => {
    if (onExploreWork) {
      e.preventDefault();
      onExploreWork();
    }
  };

  return (
    <section ref={rootRef} className="hero-screen" aria-labelledby="hero-manas-heading">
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
        <div className="hero-copy-parallax">
          <div className="hero-copy">
            <p className="hero-eyebrow font-mono-meta hero-reveal-item">{IDENTITY.eyebrow}</p>

            <h1 id="hero-manas-heading" className="hero-title-mask">
              <span className="hero-title-inner font-display">{IDENTITY.displayName}</span>
            </h1>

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
              <Link to="/about" viewTransition className="btn-ghost">
                <span>About Me</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-portrait-stage">
          <div className="hero-portrait-parallax">
            <div className="hero-portrait-wrap">
              <div className="hero-portrait-rim" aria-hidden="true" />
              <div className="hero-portrait-cool" aria-hidden="true" />
              <picture>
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

              <aside className="hero-scribble" aria-label="Personal creative tags">
                <div className="hero-scribble__words">
                  {IDENTITY.annotations.map((word) => (
                    <span key={word}>{word}</span>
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
      </div>

      <div className="hero-scroll-cue font-mono-meta" aria-hidden="true">
        <span>Scroll into workspace</span>
        <span className="hero-scroll-cue__line" />
      </div>
    </section>
  );
}
