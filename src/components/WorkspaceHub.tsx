import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Check, LampDesk, Volume2, VolumeX } from 'lucide-react';
import { WORKSPACE_HOTSPOTS, WORKSPACE_PINBOARD, type WorkspaceHotspot } from '../data/portfolio';
import { useLamp } from '../lib/lampContext';
import { useLenis } from '../lib/useLenis';
import { LaptopScreen } from './LaptopScreen';
import { MonitorScreen } from './MonitorScreen';
import { RainCanvas } from './RainCanvas';
import './WorkspaceHub.css';

const BOOK_SPINES = ['AI Systems', 'Product Eng', 'Open Source'];

const POLAROIDS = [
  {
    id: 'pol-1',
    label: 'Breakpoint',
    image: '/assets/projects/breakpoint/screen-2.webp',
    route: '/work/breakpoint',
    style: { left: '73.55%', top: '7.4%', width: '3.75%', height: '5.3%', transform: 'rotate(2deg)' },
  },
  {
    id: 'pol-2',
    label: 'Pen Fight',
    image: '/assets/projects/pen-fight/classroom-match.webp',
    route: '/work/pen-fight',
    style: { left: '78.45%', top: '8.4%', width: '3.9%', height: '5.5%', transform: 'rotate(4deg)' },
  },
  {
    id: 'pol-3',
    label: 'VAAK',
    image: '/assets/projects/pen-fight/practice-desk.webp',
    route: '/work/vaak',
    style: { left: '70.1%', top: '19.3%', width: '3.75%', height: '5.3%', transform: 'rotate(-6deg)' },
  },
  {
    id: 'pol-4',
    label: 'BeenHere',
    image: '/assets/projects/gullyverse/gullyverse-colony.webp',
    route: '/work/beenhere',
    style: { left: '75.05%', top: '18.4%', width: '3.75%', height: '5.3%', transform: 'rotate(3deg)' },
  },
];

const STATION_SHORT_LABELS: Record<string, string> = {
  monitor: 'Monitor',
  laptop: 'Laptop',
  controller: 'Game',
  notebook: 'Notes',
  books: 'Books',
  pinboard: 'Board',
};

const HOTSPOT_DETAILS: Record<
  string,
  { preview: string; eyebrow: string; summary: string; ctaLabel: string }
> = {
  monitor: {
    preview: '/assets/projects/breakpoint/screen-2.webp',
    eyebrow: 'MAIN MONITOR · RELEASES',
    summary: 'Breakpoint on Google Play, Pen Fight physics duels & VAAK.',
    ctaLabel: 'Jump to Releases',
  },
  laptop: {
    preview: '/assets/projects/gullyverse/gullyverse-colony.webp',
    eyebrow: 'DEV LAPTOP · ACTIVE LABS',
    summary: 'GullyVerse 3D world, NSE 5.86M-candle study & SOCIETY agents.',
    ctaLabel: 'Open Experiments Lab',
  },
  controller: {
    preview: '/assets/projects/pen-fight/arena-poster.jpg',
    eyebrow: 'CONTROLLER · GAME DEV',
    summary: 'Jump into the Pen Fight arena showcase & interactive desk-flick demo.',
    ctaLabel: 'Play & Inspect',
  },
  notebook: {
    preview: '/assets/projects/beenhere/after-desktop-case.webp',
    eyebrow: 'SKETCHBOOK · FIELD NOTES',
    summary: 'Architectural writeups, pre-build verification (BeenHere) & OSS notes.',
    ctaLabel: 'Read Research',
  },
  books: {
    preview: '/assets/projects/beenhere/after-desktop-method.webp',
    eyebrow: 'BOOKS · OPEN SOURCE',
    summary: 'BeenHere CLI/skill tooling & upstream Spawn documentation PRs.',
    ctaLabel: 'Explore Open Source',
  },
  pinboard: {
    preview: '/assets/projects/pen-fight/classroom-match.webp',
    eyebrow: 'PINBOARD · BUILDING NOW',
    summary: 'Active build log: Breakpoint v2, Pen Fight, Trading Lab, VAAK & BeenHere.',
    ctaLabel: 'View Active Builds',
  },
};

export function WorkspaceHub() {
  const navigate = useNavigate();
  const { lampMode, cycleLampMode: cycleSharedLampMode } = useLamp();
  const { scrollTo, reducedMotion: contextReduced } = useLenis();
  const stageRef = useRef<HTMLDivElement>(null);
  const depthFrameRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [activeBrowser, setActiveBrowser] = useState<'monitor' | 'laptop' | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 961px)').matches
  );
  const [stageSize, setStageSize] = useState({ width: 1440, height: 804 });
  const [rainAudioOn, setRainAudioOn] = useState(false);
  const [cursorNorm, setCursorNorm] = useState({ x: 0.5, y: 0.5, px: 0, py: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [monitorDiscover, setMonitorDiscover] = useState(false);
  const hasPulsedRef = useRef(false);

  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;
  const isReduced = reducedMotion || contextReduced;

  const focusedId = activeId ?? pinnedId;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener?.('change', syncDesktop);
    return () => mq.removeEventListener?.('change', syncDesktop);
  }, []);

  useEffect(() => {
    if (!activeBrowser) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveBrowser(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target;
      if (
        target instanceof Element &&
        !target.closest('.desk-monitor-screen, .desk-laptop-screen')
      ) {
        setActiveBrowser(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [activeBrowser]);

  useLayoutEffect(() => {
    const el = depthFrameRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    measure();
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(reduced);

    let observer: IntersectionObserver | null = null;
    let pulseTimer = 0;

    if (!reduced && stageRef.current && !hasPulsedRef.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting) && !hasPulsedRef.current) {
            hasPulsedRef.current = true;
            setMonitorDiscover(true);
            pulseTimer = window.setTimeout(() => setMonitorDiscover(false), 2800);
            observer?.disconnect();
          }
        },
        { threshold: 0.35 }
      );
      observer.observe(stageRef.current);
    }

    return () => {
      observer?.disconnect();
      if (pulseTimer) window.clearTimeout(pulseTimer);
      if (audioRef.current) {
        audioRef.current.ctx.close().catch(() => {});
        audioRef.current = null;
      }
    };
  }, []);

  // Play subtle physical click impulse only on explicit user lamp click
  const playLampClick = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioRef.current?.ctx ?? new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(190, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(65, ctx.currentTime + 0.045);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.055);
      if (!audioRef.current) {
        setTimeout(() => {
          if (!audioRef.current) ctx.close().catch(() => {});
        }, 120);
      }
    } catch {
      // Audio click is strictly optional enhancement
    }
  };

  const cycleLampMode = () => {
    playLampClick();
    cycleSharedLampMode();
  };

  const toggleAmbientRain = () => {
    if (!rainAudioOn) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = audioRef.current?.ctx ?? new AudioCtx();
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        if (!audioRef.current) {
          const bufferSize = ctx.sampleRate * 2;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          let lastOut = 0;
          for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            data[i] = (lastOut + 0.025 * white) / 1.025;
            lastOut = data[i];
          }
          const src = ctx.createBufferSource();
          src.buffer = buffer;
          src.loop = true;

          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.value = 680;
          filter.Q.value = 0.65;

          const gain = ctx.createGain();
          gain.gain.value = 0.06;

          src.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          src.start();
          audioRef.current = { ctx, gain };
        } else {
          audioRef.current.gain.gain.setTargetAtTime(0.06, ctx.currentTime, 0.25);
        }
        setRainAudioOn(true);
      } catch {
        setRainAudioOn(false);
      }
    } else if (audioRef.current) {
      const { ctx, gain } = audioRef.current;
      gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
      setRainAudioOn(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || activeBrowser !== null || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setCursorNorm({
      x,
      y,
      px: (x - 0.5) * 2,
      py: (y - 0.5) * 2,
    });
  };

  const handleMouseLeave = () => {
    setCursorNorm({ x: 0.5, y: 0.5, px: 0, py: 0 });
    setActiveId(null);
  };

  const goToHotspot = (spot: WorkspaceHotspot) => {
    if (spot.id === 'controller') {
      const penSection = document.getElementById('pen-fight');
      if (penSection) {
        scrollTo(penSection, { immediate: isReduced });
        return;
      }
    }
    if (spot.targetHash && spot.targetRoute === '/') {
      const target = document.querySelector<HTMLElement>(spot.targetHash);
      if (target) {
        scrollTo(target, { immediate: isReduced });
        return;
      }
    }
    navigate(spot.targetRoute, { viewTransition: true });
  };

  const activeSpot = WORKSPACE_HOTSPOTS.find((h) => h.id === focusedId) ?? null;
  const activeDetail = focusedId ? HOTSPOT_DETAILS[focusedId] : null;

  return (
    <section
      id="workspace"
      className={`workspace-section is-lamp-${lampMode} ${
        monitorDiscover ? 'has-monitor-cue' : ''
      }`}
      aria-labelledby="workspace-hub-heading"
    >
      <div className="workspace-panorama">
        <div
          ref={stageRef}
          className="workspace-stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={depthFrameRef}
            className="workspace-depth-frame"
            style={
              reducedMotion
                ? undefined
                : ({
                    transform: `translate3d(${cursorNorm.px * -8}px, ${cursorNorm.py * -4.5}px, 0) scale(1.024)`,
                    '--ws-mx': `${(cursorNorm.x * 100).toFixed(1)}%`,
                    '--ws-my': `${(cursorNorm.y * 100).toFixed(1)}%`,
                  } as React.CSSProperties)
            }
          >
            <img
              src="/assets/env/workspace-room.webp"
              alt="Late-night developer workspace with rain-covered window, warm desk lamp, monitor, laptop, books, controller, sketchbook, and pinboard"
              className="workspace-plate-img"
              width={1376}
              height={768}
              loading="lazy"
            />

            {/* Animated falling rain masked inside the left rainy city window panes */}
            <RainCanvas
              active={!reducedMotion}
              intense={rainAudioOn}
              className="workspace-rain-layer"
            />

            {/* Interactive warm tungsten desk lamp cone + Edison bulb + pointer specular light */}
            <div className="workspace-lamp-cone" aria-hidden="true" />
            <div className="workspace-edison-glow" aria-hidden="true" />
            <div className="workspace-cursor-sheen" aria-hidden="true" />

            {/* Subtle ceramic mug mark matching developer workspace identity */}
            <span className="desk-mug-mark font-mono-meta" aria-hidden="true">
              &lt;/&gt;
            </span>

            {/* Clickable Architectural Desk Lamp toggle */}
            <button
              type="button"
              className="desk-lamp-switch"
              aria-label={`Desk lamp lighting: currently ${lampMode}. Click to switch lighting mood.`}
              onMouseEnter={() => setActiveId(null)}
              onClick={cycleLampMode}
              title={`Lamp mode: ${lampMode} (click to cycle)`}
            >
              <span className="desk-lamp-switch__ring" aria-hidden="true" />
            </button>

            {/* Real HTML/CSS overlay: Books stack spines that lift delicately when hovered */}
            <div
              className={`desk-books-overlay ${focusedId === 'books' ? 'is-highlighted' : ''}`}
              aria-hidden="true"
            >
              {BOOK_SPINES.map((label, idx) => (
                <div
                  key={label}
                  className="desk-book-spine"
                  style={{ '--book-i': idx } as React.CSSProperties}
                >
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {/* Ambient screen light spill onto wall, keyboard, and laptop deck */}
            <div
              className={`desk-monitor-spill ${
                focusedId === 'monitor' || activeBrowser === 'monitor' ? 'is-hovered' : ''
              }`}
              aria-hidden="true"
            />
            <div
              className={`desk-laptop-spill ${
                focusedId === 'laptop' || activeBrowser === 'laptop' ? 'is-hovered' : ''
              }`}
              aria-hidden="true"
            />

            {/* Live embedded interactive browsers inside PC Monitor and Dev Laptop */}
            {isDesktop && !isEmbedded && (
              <>
                <MonitorScreen
                  isHovered={focusedId === 'monitor'}
                  isInteracting={activeBrowser === 'monitor'}
                  onActivate={() => {
                    setActiveBrowser('monitor');
                    setPinnedId('monitor');
                  }}
                  onDeactivate={() => setActiveBrowser(null)}
                  onHoverChange={(hovered) =>
                    setActiveId((prev) =>
                      hovered ? 'monitor' : prev === 'monitor' ? null : prev
                    )
                  }
                />

                <LaptopScreen
                  stageSize={stageSize}
                  isHovered={focusedId === 'laptop'}
                  isInteracting={activeBrowser === 'laptop'}
                  onActivate={() => {
                    setActiveBrowser('laptop');
                    setPinnedId('laptop');
                  }}
                  onDeactivate={() => setActiveBrowser(null)}
                  onHoverChange={(hovered) =>
                    setActiveId((prev) => (hovered ? 'laptop' : prev === 'laptop' ? null : prev))
                  }
                />
              </>
            )}

            {/* Real ink sketch annotations that clarify on open notebook pages */}
            <div
              className={`desk-notebook-ink ${focusedId === 'notebook' ? 'is-highlighted' : ''}`}
              aria-hidden="true"
            >
              <div className="desk-notebook-ink__left">
                <span>BeenHere</span>
                <small>audit before code</small>
              </div>
              <div className="desk-notebook-ink__right">
                <span>Field Notes &rarr;</span>
                <small>OOS · determinism</small>
              </div>
            </div>

            {/* Subtle controller rim aura when hovered */}
            <div
              className={`desk-controller-aura ${focusedId === 'controller' ? 'is-highlighted' : ''}`}
              aria-hidden="true"
            />

            {/* Pinboard real authentic Polaroid prints */}
            {POLAROIDS.map((pol) => (
              <button
                key={pol.id}
                type="button"
                className={`desk-polaroid ${focusedId === 'pinboard' ? 'is-pin-active' : ''}`}
                style={pol.style}
                aria-label={`Pinboard snapshot: ${pol.label}`}
                onMouseEnter={() => setActiveId('pinboard')}
                onClick={() => navigate(pol.route, { viewTransition: true })}
                title={`Open ${pol.label}`}
              >
                <img src={pol.image} alt="" width={180} height={180} loading="lazy" />
              </button>
            ))}

            {/* Real HTML/CSS overlay: Interactive Pinboard "Building Now ->" checklist */}
            <div
              className={`desk-pinboard-note ${focusedId === 'pinboard' ? 'is-highlighted' : ''}`}
            >
              <p className="desk-pinboard-note__head">Building Now &rarr;</p>
              <ul className="desk-pinboard-note__list">
                {WORKSPACE_PINBOARD.map((item) => (
                  <li key={item.label} className={item.done ? 'is-done' : ''}>
                    <button
                      type="button"
                      className="desk-pinboard-note__btn"
                      onMouseEnter={() => setActiveId('pinboard')}
                      onClick={() => navigate(item.route, { viewTransition: true })}
                      title={`Jump to ${item.label}`}
                    >
                      <span className="desk-pinboard-note__box" aria-hidden="true">
                        {item.done ? <Check size={9} strokeWidth={3} /> : null}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle screen glow rims replacing harsh debug rectangles */}
            <div
              className={`desk-monitor-shimmer ${
                focusedId === 'monitor' || activeBrowser === 'monitor' ? 'is-highlighted' : ''
              }`}
              aria-hidden="true"
            />
            <div
              className={`desk-laptop-shimmer ${
                focusedId === 'laptop' || activeBrowser === 'laptop' ? 'is-highlighted' : ''
              }`}
              aria-hidden="true"
            />

            {/* Accessible interactive hotspot hitboxes for surrounding desk objects (PC & laptop host live browsers directly) */}
            {WORKSPACE_HOTSPOTS.filter((spot) => spot.id !== 'monitor' && spot.id !== 'laptop').map(
              (spot) => {
                const isActive = focusedId === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`workspace-hotspot workspace-hotspot--${spot.id} ${
                      isActive ? 'is-active' : ''
                    }`}
                    style={{
                      left: `${spot.xPercent}%`,
                      top: `${spot.yPercent}%`,
                      width: `${spot.widthPercent}%`,
                      height: `${spot.heightPercent}%`,
                    }}
                    aria-label={`${spot.objectLabel}: open ${spot.destinationLabel}`}
                    onMouseEnter={() => setActiveId(spot.id)}
                    onFocus={() => setActiveId(spot.id)}
                    onBlur={() => setActiveId((prev) => (prev === spot.id ? null : prev))}
                    onClick={() => goToHotspot(spot)}
                  >
                    <span className="workspace-hotspot__pip" aria-hidden="true" />
                    <span className="workspace-hotspot__pill">
                      <span className="workspace-hotspot__obj">{spot.objectLabel}</span>
                      <span className="workspace-hotspot__sep" aria-hidden="true">
                        &rarr;
                      </span>
                      <span className="workspace-hotspot__dest">{spot.destinationLabel}</span>
                    </span>
                  </button>
                );
              }
            )}
          </div>

          <div className="workspace-stage-scrim" aria-hidden="true" />
        </div>

        {/* Left editorial overlay anchored directly over the rainy left window edge */}
        <div className="container workspace-overlay-shell">
          <div className="workspace-copy">
            <p className="workspace-eyebrow font-mono-meta">THE WORKSPACE</p>
            <h2 id="workspace-hub-heading" className="workspace-title font-display">
              <span className="workspace-title__ivory">PROJECTS</span>{' '}
              <span className="workspace-title__accent font-serif-accent">hub</span>
            </h2>
            <p className="workspace-desc">
              A look at the things I&apos;ve built — products, games, tools and experiments.
            </p>

            <div className="workspace-cta-row">
              <a
                href="#breakpoint"
                className="btn-outline-red"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#breakpoint', { immediate: isReduced });
                }}
              >
                <span>Explore Projects</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <button
                type="button"
                className={`ambient-toggle ${rainAudioOn ? 'is-on' : ''}`}
                onClick={toggleAmbientRain}
                aria-pressed={rainAudioOn}
                title="Toggle optional ambient rain audio & density"
              >
                {rainAudioOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{rainAudioOn ? 'Rain On' : 'Rain'}</span>
              </button>

              <button
                type="button"
                className={`ambient-toggle ${lampMode !== 'night' ? 'is-on' : ''}`}
                onClick={cycleLampMode}
                title="Cycle studio desk lamp lighting"
              >
                <LampDesk size={14} />
                <span style={{ textTransform: 'capitalize' }}>Lamp: {lampMode}</span>
              </button>
            </div>

            {/* Sleek minimal station strip — lets users preview/pin any desk station effortlessly */}
            <div className="workspace-station-strip" role="group" aria-label="Inspect desk station">
              {WORKSPACE_HOTSPOTS.map((spot) => {
                const isCurr = focusedId === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`station-tab font-mono-meta ${isCurr ? 'is-current' : ''}`}
                    onMouseEnter={() => setActiveId(spot.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onClick={() => {
                      if (pinnedId === spot.id) {
                        goToHotspot(spot);
                      } else {
                        setPinnedId(spot.id);
                      }
                    }}
                  >
                    {STATION_SHORT_LABELS[spot.id] ?? spot.objectLabel}
                  </button>
                );
              })}
            </div>

            {/* Dynamic preview dock when any desk object is hovered or pinned */}
            <div className="workspace-inspector" aria-live="polite">
              {activeSpot && activeDetail ? (
                <div className="workspace-dock-preview">
                  <img
                    src={activeDetail.preview}
                    alt=""
                    width={76}
                    height={54}
                    loading="lazy"
                    className="workspace-dock-preview__img"
                  />
                  <div className="workspace-dock-preview__body">
                    <span className="font-mono-meta workspace-dock-preview__eye">
                      {activeDetail.eyebrow}
                    </span>
                    <p>{activeDetail.summary}</p>
                    <button
                      type="button"
                      className="workspace-dock-preview__go font-mono-meta"
                      onClick={() => goToHotspot(activeSpot)}
                    >
                      <span>{activeDetail.ctaLabel}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <p className="workspace-inspector__hint">
                  Hover the desk or click the PC monitor &amp; laptop screens to browse live sites inside.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Compact touch/narrow navigation fallback */}
      <nav className="container workspace-mobile-index" aria-label="Workspace quick destinations">
        {WORKSPACE_HOTSPOTS.map((spot) => (
          <button
            key={spot.id}
            type="button"
            className="workspace-mobile-link font-mono-meta"
            onClick={() => goToHotspot(spot)}
          >
            <span>{spot.objectLabel}</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </button>
        ))}
      </nav>
    </section>
  );
}
