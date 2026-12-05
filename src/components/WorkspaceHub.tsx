import { useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Layers,
  Terminal,
} from 'lucide-react';
import {
  EXPERIMENTS_LAB,
  FEATURED_BREAKPOINT,
  FEATURED_PEN_FIGHT,
  MORE_WORK_PROJECTS,
  RESEARCH_AND_OPEN_SOURCE,
  type ProjectCaseStudy,
} from '../data/portfolio';
import { useLenis } from '../lib/useLenis';
import './WorkspaceHub.css';

type FilterId = 'all' | 'products' | 'games' | 'ai' | 'oss';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'products', label: 'Products' },
  { id: 'games', label: 'Games & 3D' },
  { id: 'ai', label: 'AI & Systems' },
  { id: 'oss', label: 'Open Source' },
];

function bySlug(slug: string): ProjectCaseStudy {
  const match = MORE_WORK_PROJECTS.find((p) => p.slug === slug);
  if (!match) {
    throw new Error(`Missing project in MORE_WORK_PROJECTS: ${slug}`);
  }
  return match;
}

const VAAK_PROJECT = bySlug('vaak');
const BEENHERE_PROJECT = bySlug('beenhere');
const CHRONOFIX_PROJECT = bySlug('chronofix');
const AARA_PROJECT = bySlug('aara');
const EMS_PROJECT = bySlug('event-management-system');
const RETROSENSE_PROJECT = bySlug('retrosense');

const GULLYVERSE_LAB = EXPERIMENTS_LAB.find((e) => e.id === 'gullyverse')!;
const TRADING_LAB = EXPERIMENTS_LAB.find((e) => e.id === 'trading-lab')!;
const SOCIETY_LAB = EXPERIMENTS_LAB.find((e) => e.id === 'society')!;
const ZIGNASA_LAB = EXPERIMENTS_LAB.find((e) => e.id === 'zignasa-n8n')!;
const ROVER_LAB = EXPERIMENTS_LAB.find((e) => e.id === 'bluetooth-vehicle')!;
const SPAWN_OSS = RESEARCH_AND_OPEN_SOURCE.find((r) => r.id === 'spawn-oss')!;
const FIELD_NOTES = RESEARCH_AND_OPEN_SOURCE.find((r) => r.id === 'engineering-notes')!;

interface DirectoryEntry {
  id: string;
  index: string;
  title: string;
  meta: string;
  to: string;
  category: Exclude<FilterId, 'all'>;
}

const DIRECTORY_ENTRIES: DirectoryEntry[] = [
  {
    id: 'trading-lab',
    index: '06',
    title: TRADING_LAB.title,
    meta: '5.86M Candles · Paper OOS',
    to: '/experiments',
    category: 'ai',
  },
  {
    id: 'society',
    index: '07',
    title: SOCIETY_LAB.title,
    meta: 'Multi-Agent SSE Engine',
    to: '/experiments',
    category: 'ai',
  },
  {
    id: 'aara',
    index: '08',
    title: AARA_PROJECT.title,
    meta: 'Regional Indian Nutrition',
    to: '/work/aara',
    category: 'products',
  },
  {
    id: 'ems',
    index: '09',
    title: EMS_PROJECT.title,
    meta: 'Role-Based Venues & Bot',
    to: '/work/event-management-system',
    category: 'products',
  },
  {
    id: 'retrosense',
    index: '10',
    title: RETROSENSE_PROJECT.title,
    meta: 'MSME Edge IoT Concept',
    to: '/work/retrosense',
    category: 'ai',
  },
  {
    id: 'zignasa',
    index: '11',
    title: `${ZIGNASA_LAB.title} & Rover`,
    meta: 'n8n Verification · Arduino',
    to: '/experiments',
    category: 'ai',
  },
];

function updatePointerVars(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  el.style.setProperty('--bx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
  el.style.setProperty('--by', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
}

export function WorkspaceHub() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const { scrollTo, reducedMotion } = useLenis();

  const matches = (cat: Exclude<FilterId, 'all'> | Exclude<FilterId, 'all'>[]) => {
    if (activeFilter === 'all') return true;
    return Array.isArray(cat) ? cat.includes(activeFilter) : cat === activeFilter;
  };

  const showBreakpoint = matches('products');
  const showPenFight = matches('games');
  const showVaak = matches('ai');
  const showChronoFix = matches('products');
  const showGullyVerse = matches('games');
  const showOss = matches('oss');
  const showDirectory = activeFilter === 'all' || activeFilter === 'products' || activeFilter === 'ai';
  const filteredDirectory =
    activeFilter === 'all'
      ? DIRECTORY_ENTRIES
      : DIRECTORY_ENTRIES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="workspace"
      className="launcher-section"
      aria-labelledby="workspace-hub-heading"
    >
      <div className="container launcher-container">
        <header className="launcher-head workspace-hub-head">
          <div className="launcher-head__copy">
            <p className="launcher-eyebrow font-mono-meta">THE INDEX · SELECTED BUILDS &amp; LABS</p>
            <h2 id="workspace-hub-heading" className="launcher-title font-display">
              <span className="launcher-title__ivory">PROJECTS</span>{' '}
              <span className="launcher-title__accent font-serif-accent">hub</span>
            </h2>
            <p className="launcher-lead">
              Real products, physics games, AI systems, and open-source tools — pick any tile to inspect
              architecture, live demos, or case studies.
            </p>
          </div>

          <div className="launcher-head__actions">
            <div className="launcher-filters" role="group" aria-label="Filter projects by discipline">
              {FILTERS.map((f) => {
                const isSelected = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    className={`launcher-filter-btn font-mono-meta ${isSelected ? 'is-active' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(f.id)}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <Link to="/work" viewTransition className="launcher-archive-link font-mono-meta">
              <span>Full Archive</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </header>

        <div className="bento-grid" data-filter={activeFilter}>
          {/* 01 · Flagship Mobile App: Breakpoint */}
          {showBreakpoint && (
            <article
              className="bento-card bento-card--breakpoint"
              onPointerMove={updatePointerVars}
            >
              <div className="bento-card__body">
                <div className="bento-meta-row">
                  <span className="bento-index font-mono-meta">01 · FLAGSHIP PRODUCT</span>
                  <span className="status-chip status-chip--live">{FEATURED_BREAKPOINT.status}</span>
                </div>

                <div className="bento-title-block">
                  <h3 className="bento-title font-display">{FEATURED_BREAKPOINT.title}</h3>
                  <p className="bento-sub">{FEATURED_BREAKPOINT.subtitle}</p>
                </div>

                <p className="bento-desc">{FEATURED_BREAKPOINT.shortDescription}</p>

                <ul className="bento-stack" aria-label="Breakpoint technologies">
                  {FEATURED_BREAKPOINT.technologies.map((tech) => (
                    <li key={tech} className="bento-chip font-mono-meta">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="bento-cta-row">
                  <a
                    href="#breakpoint"
                    className="btn-primary bento-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#breakpoint', { immediate: reducedMotion });
                    }}
                  >
                    <span>Inspect Showcase</span>
                    <ArrowDownRight size={15} aria-hidden="true" />
                  </a>
                  <Link
                    to="/work/breakpoint"
                    viewTransition
                    className="btn-ghost bento-btn"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  {FEATURED_BREAKPOINT.playStoreLink && (
                    <a
                      href={FEATURED_BREAKPOINT.playStoreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bento-text-link font-mono-meta"
                    >
                      <span>Google Play</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="bento-breakpoint-media" aria-hidden="true">
                <div className="bento-phone bento-phone--back">
                  <img
                    src="/assets/projects/breakpoint/screen-3.webp"
                    alt=""
                    width={200}
                    height={430}
                    loading="lazy"
                  />
                </div>
                <div className="bento-phone bento-phone--front">
                  <img
                    src="/assets/projects/breakpoint/screen-2.webp"
                    alt=""
                    width={200}
                    height={430}
                    loading="lazy"
                  />
                </div>
              </div>
            </article>
          )}

          {/* 02 · Flagship Physics Game: Pen Fight */}
          {showPenFight && (
            <article
              className="bento-card bento-card--penfight"
              onPointerMove={updatePointerVars}
            >
              <div className="bento-penfight-media" aria-hidden="true">
                <img
                  src="/assets/projects/pen-fight/classroom-match.webp"
                  alt=""
                  width={640}
                  height={420}
                  loading="lazy"
                />
              </div>

              <div className="bento-card__body bento-penfight-body">
                <div className="bento-meta-row">
                  <span className="bento-index font-mono-meta">02 · GAME BUILD</span>
                  <span className="status-chip status-chip--amber">{FEATURED_PEN_FIGHT.status}</span>
                </div>

                <div className="bento-title-block">
                  <h3 className="bento-title font-display">
                    {FEATURED_PEN_FIGHT.title}{' '}
                    <span className="bento-title__accent font-serif-accent">
                      Aura Wars
                    </span>
                  </h3>
                  <p className="bento-sub">Matter.js Rigid-Body Physics · Best-of-3 Duels</p>
                </div>

                <p className="bento-desc">{FEATURED_PEN_FIGHT.shortDescription}</p>

                <div className="bento-cta-row">
                  <a
                    href="#pen-fight"
                    className="btn-outline-red bento-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#pen-fight', { immediate: reducedMotion });
                    }}
                  >
                    <span>Play Flick Demo</span>
                    <ArrowDownRight size={15} aria-hidden="true" />
                  </a>
                  <Link
                    to="/work/pen-fight"
                    viewTransition
                    className="bento-text-link font-mono-meta"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* 03 · VAAK Accessibility */}
          {showVaak && (
            <article className="bento-card bento-card--vaak" onPointerMove={updatePointerVars}>
              <div className="bento-frame bento-frame--vaak">
                <img
                  src="/assets/projects/vaak/vaak-home.webp"
                  alt={VAAK_PROJECT.screenshots[0]?.alt ?? 'VAAK interface'}
                  width={480}
                  height={300}
                  loading="lazy"
                />
              </div>
              <div className="bento-card__body bento-card__body--compact">
                <div className="bento-meta-row">
                  <span className="bento-index font-mono-meta">03 · AI &amp; ACCESSIBILITY</span>
                  <span className="bento-badge font-mono-meta">EN / HI / TE</span>
                </div>
                <h3 className="bento-subhead">{VAAK_PROJECT.title}</h3>
                <p className="bento-desc bento-desc--sm">{VAAK_PROJECT.shortDescription}</p>
                <div className="bento-card__foot">
                  <Link to="/work/vaak" viewTransition className="bento-text-link font-mono-meta">
                    <span>Explore VAAK</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  {VAAK_PROJECT.repositoryLink && (
                    <a
                      href={VAAK_PROJECT.repositoryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bento-muted-link font-mono-meta"
                    >
                      <span>Repo</span>
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* 04 · ChronoFix */}
          {showChronoFix && (
            <article
              className="bento-card bento-card--chronofix"
              onPointerMove={updatePointerVars}
            >
              <div className="bento-chronofix-plate" aria-hidden="true">
                <div className="bento-chrono-top font-mono-meta">
                  <span>CONSTRAINT SOLVER</span>
                  <span className="bento-chrono-pill">0 CLASHES</span>
                </div>
                <div className="bento-chrono-digits">
                  <span>09</span>
                  <span>30</span>
                </div>
              </div>
              <div className="bento-card__body bento-card__body--compact">
                <div className="bento-meta-row">
                  <span className="bento-index font-mono-meta">04 · SCHEDULING ENGINE</span>
                  <span className="bento-badge bento-badge--red font-mono-meta">AWS TOP 6</span>
                </div>
                <h3 className="bento-subhead">{CHRONOFIX_PROJECT.title}</h3>
                <p className="bento-desc bento-desc--sm">
                  Multi-dimensional faculty, room, and cohort clash detection with absence simulation.
                </p>
                <div className="bento-card__foot">
                  <Link
                    to="/work/chronofix"
                    viewTransition
                    className="bento-text-link font-mono-meta"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  {CHRONOFIX_PROJECT.repositoryLink && (
                    <a
                      href={CHRONOFIX_PROJECT.repositoryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bento-muted-link font-mono-meta"
                    >
                      <span>Repo</span>
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* 05 · GullyVerse Active Lab */}
          {showGullyVerse && (
            <article
              className="bento-card bento-card--gullyverse"
              onPointerMove={updatePointerVars}
            >
              <div className="bento-frame bento-frame--gully">
                <img
                  src="/assets/projects/gullyverse/gullyverse-colony.webp"
                  alt="GullyVerse 3D Indian residential neighbourhood world prototype"
                  width={700}
                  height={394}
                  loading="lazy"
                />
              </div>
              <div className="bento-card__body bento-card__body--compact">
                <div className="bento-meta-row">
                  <span className="bento-index font-mono-meta">05 · ACTIVE 3D LAB</span>
                  <span className="bento-badge font-mono-meta">{GULLYVERSE_LAB.dateLabel}</span>
                </div>
                <h3 className="bento-subhead">{GULLYVERSE_LAB.title}</h3>
                <p className="bento-desc bento-desc--sm">{GULLYVERSE_LAB.tagline}</p>
                <div className="bento-card__foot">
                  <Link to="/experiments" viewTransition className="bento-text-link font-mono-meta">
                    <span>Open Experiments Lab</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* 06 · Open Source & Pre-Build Research */}
          {showOss && (
            <article className="bento-card bento-card--oss" onPointerMove={updatePointerVars}>
              <div className="bento-card__body bento-card__body--compact">
                <div className="bento-meta-row">
                  <span className="bento-index font-mono-meta">OPEN SOURCE &amp; RESEARCH</span>
                  <span className="bento-badge font-mono-meta">MIT · PYPI</span>
                </div>

                <div className="bento-oss-pair">
                  <Link to="/work/beenhere" viewTransition className="bento-oss-item">
                    <div className="bento-oss-item__thumb" aria-hidden="true">
                      <img
                        src="/assets/projects/beenhere/after-desktop-case.webp"
                        alt=""
                        width={220}
                        height={138}
                        loading="lazy"
                      />
                    </div>
                    <div className="bento-oss-item__copy">
                      <span className="bento-oss-item__tag font-mono-meta">
                        <Terminal size={12} aria-hidden="true" />
                        <span>v1.1.0 Agent Skill</span>
                      </span>
                      <strong>{BEENHERE_PROJECT.title}</strong>
                      <p>{BEENHERE_PROJECT.shortDescription}</p>
                    </div>
                    <ArrowUpRight size={15} className="bento-row-arrow" aria-hidden="true" />
                  </Link>

                  <Link to="/research" viewTransition className="bento-oss-item">
                    <div className="bento-oss-item__icon" aria-hidden="true">
                      <GitBranch size={20} />
                    </div>
                    <div className="bento-oss-item__copy">
                      <span className="bento-oss-item__tag font-mono-meta">
                        <span>{SPAWN_OSS.status}</span>
                      </span>
                      <strong>{SPAWN_OSS.title}</strong>
                      <p>Intent-based Python scaffolding CLI docs contributor + {FIELD_NOTES.title}.</p>
                    </div>
                    <ArrowUpRight size={15} className="bento-row-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* 07 · Systems, Prototypes & Hardware Directory */}
          {showDirectory && (
            <article
              className="bento-card bento-card--directory"
              onPointerMove={updatePointerVars}
            >
              <div className="bento-card__body bento-card__body--compact">
                <div className="bento-meta-row">
                  <span className="bento-index font-mono-meta">SYSTEMS &amp; ARCHIVE INDEX</span>
                  <span className="bento-badge font-mono-meta">
                    <Layers size={11} aria-hidden="true" />
                    <span>{filteredDirectory.length} BUILDS</span>
                  </span>
                </div>

                <ul className="bento-directory-list">
                  {filteredDirectory.map((entry) => (
                    <li key={entry.id}>
                      <Link to={entry.to} viewTransition className="bento-directory-row">
                        <span className="bento-directory-idx font-mono-meta">{entry.index}</span>
                        <span className="bento-directory-title">{entry.title}</span>
                        <span className="bento-directory-meta font-mono-meta">{entry.meta}</span>
                        <ArrowUpRight size={14} className="bento-row-arrow" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>

                {activeFilter === 'ai' && (
                  <p className="bento-directory-footnote font-mono-meta">
                    Includes {ROVER_LAB.title} ({ROVER_LAB.dateLabel}) &amp; {ZIGNASA_LAB.tagline}.
                  </p>
                )}
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
