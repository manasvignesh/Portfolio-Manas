import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIMENTS_LAB } from '../data/portfolio';
import './Sections.css';

interface ExperimentsLabSectionProps {
  compact?: boolean;
  headingLevel?: 'h1' | 'h2';
}

export function ExperimentsLabSection({
  compact = false,
  headingLevel = 'h2',
}: ExperimentsLabSectionProps) {
  const gully = EXPERIMENTS_LAB[0];
  const logEntries = compact ? [] : EXPERIMENTS_LAB.slice(1);
  const HeadingTag = headingLevel;

  return (
    <section
      id="experiments"
      className="lab-section"
      aria-labelledby="experiments-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="section-eyebrow font-mono-meta">ACTIVE LABORATORY · ONGOING BUILDS</p>
            <HeadingTag id="experiments-heading" className="section-heading-lg font-display">
              EXPERIMENTS &amp; <span className="font-serif-accent">current work</span>
            </HeadingTag>
            <p className="section-lead">
              Curiosity-driven engineering in progress — game worlds, quantitative strategy audits,
              multi-agent architectures, and hardware prototypes shown with honest scope.
            </p>
          </div>

          {compact && (
            <Link to="/experiments" viewTransition className="btn-outline-red">
              <span>Full Lab Log</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Featured Active Build: GullyVerse */}
        <article className="lab-featured">
          <figure className="lab-featured__media">
            {gully.screenshot && (
              <div className="lab-featured__frame">
                <img
                  src={gully.screenshot}
                  alt="GullyVerse Shanti Nagar neighbourhood prototype screenshot"
                  width={1400}
                  height={788}
                  loading="lazy"
                />
              </div>
            )}
            <figcaption>
              GullyVerse concept &amp; Phase 1A colony direction — Unity 6.3 LTS + URP Android target.
            </figcaption>
          </figure>

          <div>
            <div className="lab-entry-meta">
              <span className="status-chip status-chip--amber">{gully.status}</span>
              <span className="lab-date-tag">{gully.dateLabel}</span>
            </div>
            <h3 className="lab-title">{gully.title}</h3>
            <p className="lab-tagline">{gully.tagline}</p>
            <p className="lab-summary">{gully.summary}</p>
            <ul className="lab-notes">
              {gully.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="lab-honest-note">Scope note: {gully.honestScope}</p>
          </div>
        </article>

        {/* Full Chronological Notebook Log (shown on /experiments page) */}
        {logEntries.length > 0 && (
          <div className="lab-log-list">
            {logEntries.map((item) => (
              <article key={item.id} className="lab-log-row">
                <div className="lab-log-row__left">
                  <span className="lab-date-tag">{item.dateLabel}</span>
                  <h3 className="lab-log-row__title">{item.title}</h3>
                  <span className="status-chip">{item.status}</span>
                </div>

                <div className="lab-log-row__body">
                  <p>
                    <strong>{item.tagline}.</strong> {item.summary}
                  </p>
                  <p className="lab-log-row__scope">Status check: {item.honestScope}</p>
                </div>

                <div className="lab-log-row__right">
                  <ul className="tech-pills">
                    {item.stack.slice(0, 3).map((s) => (
                      <li key={s} className="tech-pill">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-study-link"
                    >
                      <span>Repository</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
