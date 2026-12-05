import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { MORE_WORK_PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import './WorkIndexSection.css';

function getProjectPreview(project: ProjectCaseStudy): { src?: string; alt: string; label: string } {
  if (project.screenshots.length > 0) {
    return {
      src: project.screenshots[0].src,
      alt: project.screenshots[0].alt,
      label: project.screenshots[0].caption,
    };
  }
  if (project.posterArt) {
    return {
      src: project.posterArt,
      alt: `${project.title} — ${project.subtitle}`,
      label: `${project.title} · ${project.subtitle}`,
    };
  }
  return {
    alt: `${project.title} constraint solver preview`,
    label: `${project.title} — ${project.highlights[0] ?? project.subtitle}`,
  };
}

export function WorkIndexSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = MORE_WORK_PROJECTS[activeIndex] ?? MORE_WORK_PROJECTS[0];
  const preview = getProjectPreview(activeProject);

  return (
    <section
      id="work-index"
      className="paper-index-section"
      aria-labelledby="work-index-heading"
    >
      <div className="container">
        <header className="paper-index-head">
          <div>
            <p className="paper-index-eyebrow font-mono-meta">CHAPTER 03 · SYSTEMS, AI &amp; TOOLS</p>
            <h2 id="work-index-heading" className="paper-index-title font-display">
              SIX MORE <span className="paper-index-title__accent font-serif-accent">builds</span>
            </h2>
          </div>

          <div className="paper-index-head__right">
            <p className="paper-index-lead">
              Systems across accessibility, scheduling constraints, developer tooling, campus
              workflows, and edge IoT — select any row to inspect.
            </p>
            <Link to="/work" viewTransition className="paper-archive-btn font-mono-meta">
              <span>Full Archive (8)</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </header>

        <div className="paper-index-grid">
          {/* Left Ledger: Typographic Hairline Rows */}
          <ol className="paper-ledger" aria-label="Additional portfolio projects">
            {MORE_WORK_PROJECTS.map((project, idx) => {
              const isSelected = idx === activeIndex;
              const num = String(idx + 3).padStart(2, '0');
              return (
                <li
                  key={project.slug}
                  className={`paper-row ${isSelected ? 'is-active' : ''}`}
                >
                  <button
                    type="button"
                    className="paper-row__preview-btn"
                    aria-pressed={isSelected}
                    title={`Preview ${project.title}: ${project.subtitle}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="paper-row__num font-mono-meta">{num}</span>

                    <span className="paper-row__main">
                      <span className="paper-row__top">
                        <strong className="paper-row__title">{project.title}</strong>
                        <span className="paper-row__cat font-mono-meta">{project.category}</span>
                      </span>
                      <span className="paper-row__sub">{project.shortDescription}</span>
                    </span>
                  </button>

                  <Link
                    to={`/work/${project.slug}`}
                    viewTransition
                    className="paper-row__open font-mono-meta"
                    aria-label={`Open ${project.title} case study`}
                    onMouseEnter={() => setActiveIndex(idx)}
                  >
                    <span>Open</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>

          {/* Right Sticky Darkroom Stage */}
          <aside
            className="paper-stage"
            aria-live="polite"
            style={{ '--stage-accent': activeProject.accentColor } as React.CSSProperties}
          >
            <div className="paper-stage__frame">
              {activeProject.cardIcon === 'chronofix' ? (
                <div className="paper-chrono-plate" aria-hidden="true">
                  <div className="paper-chrono-bar font-mono-meta">
                    <span>CONSTRAINT SOLVER</span>
                    <span className="paper-chrono-ok">0 CLASHES</span>
                  </div>
                  <div className="paper-chrono-digits">
                    <span>09</span>
                    <span>30</span>
                  </div>
                  <div className="paper-chrono-tags font-mono-meta">
                    <span>FACULTY</span>
                    <span>ROOM CAP</span>
                    <span>COHORT</span>
                  </div>
                </div>
              ) : (
                preview.src && (
                  <img
                    src={preview.src}
                    alt={preview.alt}
                    className="paper-stage__img"
                    width={640}
                    height={420}
                    loading="lazy"
                  />
                )
              )}
            </div>

            <div className="paper-stage__body">
              <div className="paper-stage__meta">
                <span className="paper-stage__status font-mono-meta">
                  <Layers size={11} aria-hidden="true" />
                  <span>{activeProject.status}</span>
                </span>
                <span className="paper-stage__subtitle">{activeProject.subtitle}</span>
              </div>

              <p className="paper-stage__desc">{activeProject.fullDescription}</p>

              <ul className="paper-stage__highlights">
                {activeProject.highlights.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="paper-stage__foot">
                <ul className="paper-stage__tech" aria-label="Technologies">
                  {activeProject.technologies.slice(0, 4).map((t) => (
                    <li key={t} className="paper-stage__pill font-mono-meta">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="paper-stage__links">
                  <Link
                    to={`/work/${activeProject.slug}`}
                    viewTransition
                    className="paper-stage__cta"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  {activeProject.repositoryLink && (
                    <a
                      href={activeProject.repositoryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="paper-stage__ext font-mono-meta"
                    >
                      <span>Repo</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
