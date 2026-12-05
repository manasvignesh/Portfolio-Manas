import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useLenis } from '../lib/useLenis';
import './StudioChapterBar.css';

interface ChapterLink {
  num: string;
  label: string;
  target: string;
  tag?: string;
}

const CHAPTERS: ChapterLink[] = [
  { num: '01', label: 'Breakpoint', target: '#breakpoint', tag: 'Google Play' },
  { num: '02', label: 'Pen Fight', target: '#pen-fight', tag: 'Playable' },
  { num: '03', label: 'Work Index', target: '#work-index', tag: '6 Builds' },
  { num: '04', label: 'Lab & OSS', target: '#studio-pulse', tag: 'Active' },
];

export function StudioChapterBar() {
  const { scrollTo, reducedMotion } = useLenis();

  return (
    <nav id="workspace" className="chapter-bar" aria-label="Home sections">
      <div className="container chapter-bar__inner">
        <div className="chapter-bar__intro">
          <span className="chapter-bar__eyebrow font-mono-meta">AFTER HOURS · CHAPTERS</span>
          <p className="chapter-bar__note">One pass through flagship releases, live demos, and lab logs.</p>
        </div>

        <div className="chapter-bar__links">
          {CHAPTERS.map((ch) => (
            <a
              key={ch.target}
              href={ch.target}
              className="chapter-pill"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(ch.target, { immediate: reducedMotion });
              }}
            >
              <span className="chapter-pill__num font-mono-meta">{ch.num}</span>
              <span className="chapter-pill__label">{ch.label}</span>
              {ch.tag && <span className="chapter-pill__tag font-mono-meta">{ch.tag}</span>}
              <ArrowDownRight size={13} className="chapter-pill__icon" aria-hidden="true" />
            </a>
          ))}

          <Link to="/work" viewTransition className="chapter-archive font-mono-meta">
            <span>All 8 Projects</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
