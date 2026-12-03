import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import {
  FEATURED_BREAKPOINT,
  FEATURED_PEN_FIGHT,
  MORE_WORK_PROJECTS,
  type ProjectCaseStudy,
} from '../data/portfolio';
import { PenFlickDemo } from '../components/PenFlickDemo';
import { AboutAndClosing } from '../components/AboutAndClosing';
import './Pages.css';

const ALL_CASES: ProjectCaseStudy[] = [
  FEATURED_BREAKPOINT,
  FEATURED_PEN_FIGHT,
  ...MORE_WORK_PROJECTS,
];

function getCasePreviewThumb(project: ProjectCaseStudy): string | undefined {
  if (project.slug === 'pen-fight') {
    return '/assets/projects/pen-fight/classroom-match.webp';
  }
  return project.screenshots[0]?.src ?? project.posterArt;
}

function CaseHeroMediaBand({ project }: { project: ProjectCaseStudy }) {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const sharedProps = {
    className: 'case-hero-media',
    style: {
      '--case-accent': project.accentColor,
      viewTransitionName: `project-media-${project.slug}`,
    } as React.CSSProperties,
  };

  // Breakpoint: staggered 4-phone showcase strip across container width
  if (project.slug === 'breakpoint') {
    const phones = project.screenshots.slice(0, 4);
    return (
      <figure {...sharedProps}>
        <div className="case-hero-phones">
          {phones.map((shot, idx) => (
            <div key={shot.src} className={`case-hero-phone case-hero-phone--${idx + 1}`}>
              <div className="case-hero-phone__bezel">
                <div className="case-hero-phone__island" />
                <img src={shot.src} alt={shot.alt} width={360} height={780} />
              </div>
            </div>
          ))}
        </div>
        <figcaption>
          Discover, Editorial Briefs, Interactive Reels, and Connect screens from Google Play build.
        </figcaption>
      </figure>
    );
  }

  // Pen Fight: 3-panel cinema strip with live looping duel video (or poster if reduced motion) + 2 supporting stills
  if (project.video) {
    const classroomStill =
      project.screenshots.find((s) => s.src.includes('classroom-match')) ?? project.screenshots[1];
    const progressStill =
      project.screenshots.find((s) => s.src.includes('progress')) ?? project.screenshots[2];

    return (
      <figure {...sharedProps}>
        <div className="case-hero-triptych">
          {classroomStill && (
            <div className="case-hero-triptych__side">
              <img
                src={classroomStill.src}
                alt={classroomStill.alt}
                width={640}
                height={426}
              />
            </div>
          )}

          <div className="case-hero-triptych__center">
            {reducedMotion ? (
              <img
                src={project.video.poster}
                alt={project.video.caption}
                width={336}
                height={622}
              />
            ) : (
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                width={336}
                height={622}
                poster={project.video.poster}
              >
                {project.video.webm && <source src={project.video.webm} type="video/webm" />}
                <source src={project.video.mp4} type="video/mp4" />
              </video>
            )}
          </div>

          {progressStill && (
            <div className="case-hero-triptych__side case-hero-triptych__side--portrait">
              <img src={progressStill.src} alt={progressStill.alt} width={390} height={843} />
            </div>
          )}
        </div>
        <figcaption>{project.video.caption}</figcaption>
      </figure>
    );
  }

  // Multi-screenshot apps (e.g. VAAK desktop + 2 mobile, BeenHere desktop screens): true aspect frames
  if (project.screenshots.length >= 2) {
    const stripShots = project.screenshots.slice(0, 3);
    const isVaak = project.slug === 'vaak';
    return (
      <figure {...sharedProps}>
        <div
          className={`case-hero-strip ${isVaak ? 'case-hero-strip--vaak' : 'case-hero-strip--even'}`}
        >
          {stripShots.map((shot, idx) => (
            <div
              key={shot.src}
              className={`case-hero-strip__item ${
                isVaak
                  ? idx === 0
                    ? 'case-hero-strip__item--vaak-desktop'
                    : 'case-hero-strip__item--vaak-mobile'
                  : 'case-hero-strip__item--even'
              }`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={isVaak && idx > 0 ? 390 : isVaak ? 1280 : 1040}
                height={isVaak && idx > 0 ? 844 : isVaak ? 800 : 912}
              />
            </div>
          ))}
        </div>
        <figcaption>{project.screenshots[0].caption}</figcaption>
      </figure>
    );
  }

  // ChronoFix: filled Constraint Engine plate + verified 3-tile architecture strip (zero invented screenshots)
  if (project.slug === 'chronofix') {
    const archTiles = [
      {
        step: '01',
        title: 'Clash Detection',
        detail: 'Real-time constraint validation across faculty, room capacity, and cohort overlaps.',
      },
      {
        step: '02',
        title: 'Absence Simulation',
        detail: 'One-click leave disruption testing that proposes conflict-free substitutions.',
      },
      {
        step: '03',
        title: 'Drag & Drop Grid',
        detail: 'Interactive timetable slot movement with immediate multi-dimensional feedback.',
      },
    ];

    return (
      <figure {...sharedProps}>
        <div className="case-hero-chronofix">
          <div className="case-hero-chronofix__top">
            <div className="case-hero-clock-plate case-hero-clock-plate--wide" aria-hidden="true">
              <div className="chronofix-matrix-head font-mono-meta">
                <span>CONSTRAINT ENGINE</span>
                <span className="chronofix-matrix-badge">0 CLASHES</span>
              </div>
              <div className="case-hero-clock-plate__digits case-hero-clock-plate__digits--lg">
                <span>09</span>
                <span>30</span>
              </div>
              <div className="chronofix-slot-bars">
                <span>
                  <i />
                  FACULTY
                </span>
                <span>
                  <i />
                  ROOM CAP
                </span>
                <span>
                  <i />
                  BATCH
                </span>
              </div>
            </div>

            <div className="case-hero-editorial__info">
              <span className="case-hero-editorial__eyebrow font-mono-meta">
                ARCHITECTURE SNAPSHOT · AWS CLOUD TREK TOP 6 FINALIST
              </span>
              <p className="case-hero-editorial__problem">{project.problem}</p>
              <ul className="case-hero-editorial__list">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="tech-pills">
                {project.technologies.map((tech) => (
                  <li key={tech} className="tech-pill">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="chronofix-arch-strip" role="list" aria-label="Core scheduling architecture">
            {archTiles.map((tile) => (
              <div key={tile.step} className="chronofix-arch-tile" role="listitem">
                <span className="chronofix-arch-tile__step font-mono-meta">{tile.step}</span>
                <h3>{tile.title}</h3>
                <p>{tile.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <figcaption>
          {project.title} — {project.subtitle}
        </figcaption>
      </figure>
    );
  }

  // Single-poster builds (AaRa, EMS, RetroSense): filled 2-column showcase banner
  return (
    <figure {...sharedProps}>
      <div className="case-hero-editorial">
        <div className="case-hero-editorial__visual">
          {project.posterArt && (
            <img
              src={project.posterArt}
              alt={`${project.title} visual exhibition plate`}
              width={448}
              height={600}
            />
          )}
        </div>

        <div className="case-hero-editorial__info">
          <span className="case-hero-editorial__eyebrow font-mono-meta">
            ARCHITECTURE SNAPSHOT · {project.status}
          </span>
          <p className="case-hero-editorial__problem">{project.problem}</p>
          <ul className="case-hero-editorial__list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <ul className="tech-pills">
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-pill">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption>
        {project.title} — {project.subtitle}
      </figcaption>
    </figure>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = ALL_CASES.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? ALL_CASES[index] : undefined;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study | AFTER HOURS`;
    } else {
      document.title = 'Project Not Found — AFTER HOURS';
    }
  }, [project]);

  if (!project) {
    return (
      <main className="subpage-main">
        <div className="container" style={{ paddingBlock: '5rem' }}>
          <h1 className="subpage-title font-display">
            PROJECT <span className="font-serif-accent">not found</span>
          </h1>
          <p className="subpage-lead">
            That case study link does not match a published project in this portfolio.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link to="/work" viewTransition className="btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Browse All Projects</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const prev = index > 0 ? ALL_CASES[index - 1] : null;
  const next = index < ALL_CASES.length - 1 ? ALL_CASES[index + 1] : ALL_CASES[0];
  const isLive = project.status === 'Live on Google Play';

  // Skip hero-already-displayed items in bottom gallery so there is no awkward duplication
  const galleryShots =
    project.slug === 'breakpoint'
      ? project.screenshots.slice(4)
      : project.video
        ? project.screenshots.filter((s) => !s.src.includes('classroom-match') && !s.src.includes('progress'))
        : project.screenshots.length >= 2
          ? project.screenshots.slice(3)
          : project.screenshots;

  const nextThumb = getCasePreviewThumb(next);

  return (
    <>
      <main className="subpage-main">
        <div className="container">
          <header className="case-hero">
            <Link to="/work" viewTransition className="section-back-crumb">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Work Archive</span>
            </Link>

            <div className="case-header-row">
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                  <span className={`status-chip ${isLive ? 'status-chip--live' : 'status-chip--amber'}`}>
                    {project.status}
                  </span>
                  <span className="font-mono-meta" style={{ fontSize: '0.7rem', color: 'var(--ivory-subtle)' }}>
                    {project.category}
                  </span>
                </div>
                <h1
                  className="case-title font-display"
                  style={{ viewTransitionName: `project-title-${project.slug}` }}
                >
                  {project.title}
                </h1>
                <p className="case-subtitle">{project.subtitle}</p>
              </div>

              <div className="case-action-bar">
                {project.playStoreLink && (
                  <a
                    href={project.playStoreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Google Play</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-red"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Live Product</span>
                  </a>
                )}
                {project.repositoryLink && (
                  <a
                    href={project.repositoryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>Repository</span>
                  </a>
                )}
              </div>
            </div>
          </header>

          <CaseHeroMediaBand project={project} />

          <div className="case-body-grid">
            <div className="case-prose">
              <section className="case-block">
                <h2>Overview</h2>
                <p>{project.fullDescription}</p>
              </section>

              <section className="case-block">
                <h2>The Problem</h2>
                <p>{project.problem}</p>
              </section>

              <section className="case-block">
                <h2>My Role &amp; Contribution</h2>
                <p>{project.myContribution}</p>
              </section>

              <section className="case-block">
                <h2>Technical Approach</h2>
                <p>{project.technicalApproach}</p>
              </section>
            </div>

            <aside className="case-sidebar" aria-label="Technical metadata">
              <div>
                <h3>Project Status</h3>
                <span className={`status-chip ${isLive ? 'status-chip--live' : ''}`}>
                  {project.status}
                </span>
              </div>

              <div>
                <h3>Key Capabilities</h3>
                <ul className="case-highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Technologies</h3>
                <ul className="tech-pills">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tech-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {project.slug === 'pen-fight' && (
            <section style={{ marginBottom: '2.5rem' }} aria-label="Interactive Pen Flick Sandbox">
              <PenFlickDemo />
            </section>
          )}

          {galleryShots.length > 0 && (
            <section aria-label="Additional build screens">
              <h2
                className="font-mono-meta"
                style={{ fontSize: '0.78rem', color: 'var(--ivory-muted)', marginBottom: '1rem' }}
              >
                Additional Views &amp; Build Evidence
              </h2>

              <div className="case-media-grid">
                {galleryShots.map((shot) => (
                  <figure key={shot.src} className="case-media-card">
                    <img src={shot.src} alt={shot.alt} width={800} height={600} loading="lazy" />
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <nav className="case-footer-nav" aria-label="Project navigation">
            <div className="case-footer-nav__top">
              {prev ? (
                <Link to={`/work/${prev.slug}`} viewTransition className="btn-ghost">
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Previous: {prev.title}</span>
                </Link>
              ) : (
                <Link to="/work" viewTransition className="btn-ghost">
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>All Projects</span>
                </Link>
              )}
            </div>

            <Link
              to={`/work/${next.slug}`}
              viewTransition
              className="case-next-card"
              style={{ '--next-accent': next.accentColor } as React.CSSProperties}
            >
              <div className="case-next-card__copy">
                <span className="case-next-card__eyebrow font-mono-meta">
                  Next project · Case Study
                </span>
                <div className="case-next-card__title-row">
                  <h2 className="case-next-card__title font-display">{next.title}</h2>
                  <span className="status-chip">{next.status}</span>
                </div>
                <p className="case-next-card__desc">{next.shortDescription}</p>
              </div>

              {nextThumb && (
                <div className="case-next-card__thumb">
                  <img src={nextThumb} alt="" width={280} height={175} loading="lazy" />
                </div>
              )}

              <span className="case-next-card__cta font-mono-meta">
                <span>Read next</span>
                <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </nav>
        </div>
      </main>
      <AboutAndClosing />
    </>
  );
}
