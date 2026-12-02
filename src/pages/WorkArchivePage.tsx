import { useEffect, useState } from 'react';
import { Link, useViewTransitionState } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  FEATURED_BREAKPOINT,
  FEATURED_PEN_FIGHT,
  MORE_WORK_PROJECTS,
  type ProjectCaseStudy,
} from '../data/portfolio';
import { AboutAndClosing } from '../components/AboutAndClosing';
import './Pages.css';

const ALL_PROJECTS: ProjectCaseStudy[] = [
  FEATURED_BREAKPOINT,
  FEATURED_PEN_FIGHT,
  ...MORE_WORK_PROJECTS,
];

type FilterKey = 'all' | 'shipped' | 'prototypes' | 'research-hardware';

function ArchiveRow({ project }: { project: ProjectCaseStudy }) {
  const to = `/work/${project.slug}`;
  const isTransitioning = useViewTransitionState(to);
  const thumb =
    project.screenshots[0]?.src ??
    project.posterArt ??
    (project.slug === 'pen-fight' ? '/assets/projects/pen-fight/classroom-match.webp' : undefined);
  const isLive = project.status === 'Live on Google Play';

  return (
    <article className="archive-row">
      <Link
        to={to}
        viewTransition
        className="archive-row__thumb"
        style={isTransitioning ? { viewTransitionName: `project-media-${project.slug}` } : undefined}
      >
        {thumb ? (
          <img src={thumb} alt={project.title} width={640} height={400} loading="lazy" />
        ) : (
          <span className="archive-row__placeholder">{project.title}</span>
        )}
      </Link>

      <div>
        <div className="archive-row__meta">
          <span className={`status-chip ${isLive ? 'status-chip--live' : ''}`}>{project.status}</span>
          <span className="font-mono-meta" style={{ fontSize: '0.66rem', color: 'var(--ivory-subtle)' }}>
            {project.category}
          </span>
        </div>
        <h2
          className="archive-row__title"
          style={isTransitioning ? { viewTransitionName: `project-title-${project.slug}` } : undefined}
        >
          {project.title}
        </h2>
        <p className="archive-row__sub">{project.subtitle}</p>
        <p className="archive-row__desc">{project.fullDescription}</p>
        <ul className="tech-pills">
          {project.technologies.map((tech) => (
            <li key={tech} className="tech-pill">
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="archive-row__actions">
        <Link to={to} viewTransition className="btn-primary">
          <span>Case Study</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>

        {project.playStoreLink && (
          <a
            href={project.playStoreLink}
            target="_blank"
            rel="noopener noreferrer"
            className="case-study-link"
          >
            <span>Google Play</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}

        {project.repositoryLink && (
          <a
            href={project.repositoryLink}
            target="_blank"
            rel="noopener noreferrer"
            className="case-study-link"
          >
            <span>GitHub Repo</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function WorkArchivePage() {
  const [filter, setFilter] = useState<FilterKey>('all');

  useEffect(() => {
    document.title = 'Work Archive — AFTER HOURS | Y. Manas Vignesh Varma';
  }, []);

  const filtered = ALL_PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'shipped') return p.status === 'Live on Google Play' || p.status === 'Playable Build · Polish';
    if (filter === 'prototypes') return p.status === 'Working Prototype';
    return p.status === 'Open-Source Release' || p.status === 'Hardware / Concept';
  });

  return (
    <>
      <main className="subpage-main">
        <div className="container">
          <header className="subpage-hero">
            <p className="section-eyebrow font-mono-meta">COMPLETE ARCHIVE · PRODUCTS, GAMES &amp; SYSTEMS</p>
            <h1 className="subpage-title font-display">
              ALL <span className="font-serif-accent">projects</span>
            </h1>
            <p className="subpage-lead">
              Every shipped app, playable game build, working prototype, open-source skill, and
              hardware concept — clearly labeled by real status with zero inflated claims.
            </p>

            <div className="archive-filters" role="group" aria-label="Filter projects by stage">
              {(
                [
                  ['all', 'All Builds (8)'],
                  ['shipped', 'Shipped & Playable'],
                  ['prototypes', 'Working Prototypes'],
                  ['research-hardware', 'Open Source & Hardware'],
                ] as [FilterKey, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`archive-filter-btn ${filter === key ? 'is-active' : ''}`}
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </header>

          <section className="archive-list" aria-label="Project list">
            {filtered.map((project) => (
              <ArchiveRow key={project.slug} project={project} />
            ))}
          </section>
        </div>
      </main>
      <AboutAndClosing />
    </>
  );
}
