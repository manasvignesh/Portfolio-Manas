import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { RESEARCH_AND_OPEN_SOURCE, type ResearchItem } from '../data/portfolio';
import './Sections.css';

interface ResearchOpenSourceSectionProps {
  compact?: boolean;
  headingLevel?: 'h1' | 'h2';
}

function ResearchCard({ entry }: { entry: ResearchItem }) {
  const [expanded, setExpanded] = useState(false);
  const bodyId = useId();
  const visibleApproach = expanded ? entry.approach : entry.approach.slice(0, 2);

  return (
    <article className="research-entry">
      <div id={bodyId}>
        <p className="research-entry__kind">
          {entry.kind} · {entry.status}
        </p>
        <h3 className="research-entry__title">{entry.title}</h3>
        <p className={`research-entry__summary ${expanded ? 'is-expanded' : ''}`}>
          {entry.summary}
        </p>
        <ul className="research-entry__bullets">
          {visibleApproach.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <button
          type="button"
          className="research-entry__toggle font-mono-meta"
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? 'Show less' : 'Read more'}</span>
          <ChevronDown
            size={13}
            aria-hidden="true"
            className={expanded ? 'is-rotated' : undefined}
          />
        </button>
      </div>

      <div className="research-entry__links">
        {entry.links.map((link) =>
          link.href.startsWith('/') ? (
            <Link key={link.href} to={link.href} viewTransition className="case-study-link">
              <span>{link.label}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ) : (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="case-study-link"
            >
              <span>{link.label}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )
        )}
      </div>
    </article>
  );
}

export function ResearchOpenSourceSection({
  compact = false,
  headingLevel = 'h2',
}: ResearchOpenSourceSectionProps) {
  const HeadingTag = headingLevel;
  const entries = compact ? RESEARCH_AND_OPEN_SOURCE.slice(0, 1) : RESEARCH_AND_OPEN_SOURCE;

  return (
    <section
      id="research"
      className="research-section"
      aria-labelledby="research-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <p className="section-eyebrow font-mono-meta">RESEARCH &amp; OPEN SOURCE</p>
            <HeadingTag id="research-heading" className="section-heading-lg font-display">
              THINKING IN <span className="font-serif-accent">systems</span>
            </HeadingTag>
            <p className="section-lead">
              How I investigate prior art, contribute to public tooling, and evaluate ideas before
              scaling them into products.
            </p>
          </div>

          {compact && (
            <Link to="/research" viewTransition className="btn-ghost">
              <span>All Engineering Notes</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className={`research-grid ${entries.length === 1 ? 'research-grid--single' : ''}`}>
          {entries.map((entry) => (
            <ResearchCard key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
