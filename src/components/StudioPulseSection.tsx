import { Link } from 'react-router-dom';
import { ArrowUpRight, FlaskConical, GitBranch } from 'lucide-react';
import { EXPERIMENTS_LAB, RESEARCH_AND_OPEN_SOURCE } from '../data/portfolio';
import './StudioPulseSection.css';

const GULLY = EXPERIMENTS_LAB[0];
const OTHER_LABS = EXPERIMENTS_LAB.slice(1);
const SPAWN_OSS = RESEARCH_AND_OPEN_SOURCE.find((r) => r.id === 'spawn-oss')!;
const FIELD_NOTES = RESEARCH_AND_OPEN_SOURCE.find((r) => r.id === 'engineering-notes')!;

export function StudioPulseSection() {
  return (
    <section
      id="studio-pulse"
      className="pulse-section"
      aria-labelledby="studio-pulse-heading"
    >
      <div className="container pulse-grid">
        {/* Left Column: Active Experiments & Unfiltered Lab Notes */}
        <div className="pulse-lab-col">
          <div className="pulse-col-head">
            <div>
              <p className="pulse-eyebrow font-mono-meta">CHAPTER 04 · ACTIVE EXPERIMENTS</p>
              <h2 id="studio-pulse-heading" className="pulse-heading font-display">
                IN THE LAB
              </h2>
            </div>
            <Link to="/experiments" viewTransition className="pulse-outline-link font-mono-meta">
              <span>Full Lab Log</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <article className="pulse-gully-feature">
            {GULLY.screenshot && (
              <div className="pulse-gully-frame">
                <img
                  src={GULLY.screenshot}
                  alt="GullyVerse Shanti Nagar neighbourhood prototype screenshot"
                  width={1400}
                  height={788}
                  loading="lazy"
                />
              </div>
            )}
            <div className="pulse-gully-body">
              <div className="pulse-meta-line">
                <span className="status-chip status-chip--amber">{GULLY.status}</span>
                <span className="pulse-date font-mono-meta">{GULLY.dateLabel}</span>
              </div>
              <h3 className="pulse-subhead">{GULLY.title}</h3>
              <p className="pulse-copy">{GULLY.summary}</p>
              <p className="pulse-scope">{GULLY.honestScope}</p>
            </div>
          </article>

          <ul className="pulse-lab-list" aria-label="Additional active experiments">
            {OTHER_LABS.map((lab) => (
              <li key={lab.id} className="pulse-lab-item">
                <div className="pulse-lab-item__top">
                  <span className="pulse-lab-item__title">
                    <FlaskConical size={14} aria-hidden="true" />
                    <strong>{lab.title}</strong>
                  </span>
                  <span className="pulse-lab-item__date font-mono-meta">{lab.dateLabel}</span>
                </div>
                <p className="pulse-lab-item__tagline">{lab.tagline}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Public Open Source & Engineering Field Notes */}
        <aside className="pulse-oss-col" aria-label="Open Source and Field Notes">
          <div className="pulse-col-head">
            <div>
              <p className="pulse-eyebrow font-mono-meta">OPEN SOURCE &amp; FIELD NOTES</p>
              <h3 className="pulse-heading pulse-heading--sm font-display">
                SYSTEMS DISCIPLINE
              </h3>
            </div>
            <Link to="/research" viewTransition className="pulse-outline-link font-mono-meta">
              <span>All Notes</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="pulse-spawn-box">
            <div className="pulse-spawn-head">
              <span className="pulse-spawn-tag font-mono-meta">
                <GitBranch size={13} aria-hidden="true" />
                <span>{SPAWN_OSS.kind}</span>
              </span>
              <span className="pulse-date font-mono-meta">{SPAWN_OSS.status}</span>
            </div>
            <h4 className="pulse-subhead">{SPAWN_OSS.title}</h4>
            <p className="pulse-copy">{SPAWN_OSS.summary}</p>
            <div className="pulse-spawn-links">
              {SPAWN_OSS.links.map((lk) => (
                <a
                  key={lk.href}
                  href={lk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pulse-inline-link font-mono-meta"
                >
                  <span>{lk.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="pulse-notes-box">
            <p className="pulse-notes-label font-mono-meta">{FIELD_NOTES.title.toUpperCase()}</p>
            <p className="pulse-notes-lead">{FIELD_NOTES.summary}</p>
            <ul className="pulse-notes-list">
              {FIELD_NOTES.approach.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
