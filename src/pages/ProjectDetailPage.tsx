import { useEffect } from 'react';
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

  const heroPrimaryShot = !project.video ? project.screenshots[0] : undefined;
  const heroPoster = !project.video && !heroPrimaryShot ? project.posterArt : undefined;
  const galleryShots =
    heroPrimaryShot && project.screenshots.length > 1
      ? project.screenshots.slice(1)
      : heroPrimaryShot
        ? []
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

          {/* Container-wide Hero Media Band right under title */}
          {(project.video || heroPrimaryShot || heroPoster) && (
            <figure
              className="case-hero-media"
              style={
                {
                  '--case-accent': project.accentColor,
                  viewTransitionName: `project-media-${project.slug}`,
                } as React.CSSProperties
              }
            >
              {project.video ? (
                <>
                  <div className="case-hero-media__stage">
                    <video
                      controls
                      playsInline
                      preload="none"
                      width={960}
                      height={540}
                      poster={project.video.poster}
                    >
                      {project.video.webm && <source src={project.video.webm} type="video/webm" />}
                      <source src={project.video.mp4} type="video/mp4" />
                    </video>
                  </div>
                  <figcaption>{project.video.caption}</figcaption>
                </>
              ) : heroPrimaryShot ? (
                <>
                  <div className="case-hero-media__stage">
                    <img
                      src={heroPrimaryShot.src}
                      alt={heroPrimaryShot.alt}
                      width={1200}
                      height={720}
                    />
                  </div>
                  <figcaption>{heroPrimaryShot.caption}</figcaption>
                </>
              ) : heroPoster ? (
                <>
                  <div className="case-hero-media__stage">
                    <img
                      src={heroPoster}
                      alt={`${project.title} exhibition visual`}
                      width={896}
                      height={1200}
                    />
                  </div>
                  <figcaption>
                    {project.title} — {project.subtitle}
                  </figcaption>
                </>
              ) : null}
            </figure>
          )}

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
            <section aria-label="Project media evidence">
              <h2
                className="font-mono-meta"
                style={{ fontSize: '0.78rem', color: 'var(--ivory-muted)', marginBottom: '1rem' }}
              >
                Verified Visuals &amp; Build Evidence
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
