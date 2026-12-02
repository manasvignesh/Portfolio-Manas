import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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

export function WorkArchivePage() {
  const [filter, setFilter] = useState<FilterKey>('all');

  useEffect(() => {
    document.title = 'Work Archive — AFTER HOURS | Y. Manas Vignesh Varma';
    window.scrollTo(0, 0);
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
              ALL <span>PROJECTS</span>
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
            {filtered.map((project) => {
              const thumb =
                project.screenshots[0]?.src ??
                project.posterArt ??
                (project.slug === 'pen-fight' ? '/assets/projects/pen-fight/classroom-match.webp' : undefined);

              return (
                <article key={project.slug} className="archive-row">
                  <Link to={`/work/${project.slug}`} className="archive-row__thumb">
                    {thumb ? (
                      <img src={thumb} alt={project.title} loading="lazy" />
                    ) : (
                      <span className="archive-row__placeholder">{project.title}</span>
                    )}
                  </Link>

                  <div>
                    <div className="archive-row__meta">
                      <span className="status-chip">{project.status}</span>
                      <span className="font-mono-meta" style={{ fontSize: '0.66rem', color: 'var(--ivory-subtle)' }}>
                        {project.category}
                      </span>
                    </div>
                    <h2 className="archive-row__title">{project.title}</h2>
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
                    <Link to={`/work/${project.slug}`} className="btn-primary">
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
            })}
          </section>
        </div>
      </main>
      <AboutAndClosing />
    </>
  );
}
