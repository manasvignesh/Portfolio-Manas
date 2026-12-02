import { useState } from 'react';
import { Link, useViewTransitionState } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Compass, Film, Newspaper, Users } from 'lucide-react';
import { FEATURED_BREAKPOINT } from '../data/portfolio';
import './BreakpointShowcase.css';

const SCREEN_TABS = [
  { label: 'Discover', index: 0 },
  { label: 'Briefs', index: 1 },
  { label: 'Reels', index: 2 },
  { label: 'Connect', index: 3 },
  { label: 'Spaces', index: 4 },
  { label: 'Splash', index: 5 },
];

export function BreakpointShowcase() {
  const [activeScreen, setActiveScreen] = useState(0);
  const isTransitioningToCase = useViewTransitionState('/work/breakpoint');
  const currentShot = FEATURED_BREAKPOINT.screenshots[activeScreen] ?? FEATURED_BREAKPOINT.screenshots[0];
  const secondaryIndex = (activeScreen + 2) % FEATURED_BREAKPOINT.screenshots.length;
  const secondaryShot = FEATURED_BREAKPOINT.screenshots[secondaryIndex];

  return (
    <section
      id="breakpoint"
      className="breakpoint-section"
      aria-labelledby="breakpoint-heading"
    >
      <div className="breakpoint-backdrop" aria-hidden="true">
        <div className="breakpoint-glow-red" />
        <div className="breakpoint-glow-blue" />
      </div>

      <div className="container breakpoint-grid">
        {/* Left Editorial Column matching Screen 04 Reference */}
        <div className="breakpoint-copy">
          <Link to="/work" viewTransition className="section-back-crumb">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Projects · 01 / Flagship Mobile Release</span>
          </Link>

          <h2
            id="breakpoint-heading"
            className="breakpoint-title font-display"
            style={isTransitioningToCase ? { viewTransitionName: 'project-title-breakpoint' } : undefined}
          >
            BREAKPOINT
          </h2>

          <p className="breakpoint-subtitle">Engineering News &amp; Content App</p>

          <div className="breakpoint-store-row">
            <a
              href={FEATURED_BREAKPOINT.playStoreLink}
              target="_blank"
              rel="noopener noreferrer"
              className="playstore-badge"
              aria-label="Get Breakpoint on Google Play"
            >
              <svg viewBox="0 0 24 24" className="playstore-badge__triangle" aria-hidden="true">
                <path d="M3.6 2.1C3.2 2.4 3 3 3 3.7v16.6c0 .7.2 1.3.6 1.6l.1.1 9.3-9.3v-.2L3.7 2l-.1.1z" fill="#00D2FF" />
                <path d="M16.1 15.8l-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1-.1-.1z" fill="#FFCE00" />
                <path d="M16.2 15.7L13 12.5 3.6 21.9c.3.4 1 .4 1.7 0l10.9-6.2z" fill="#FF3A44" />
                <path d="M16.2 8.3L5.3 2.1C4.6 1.7 3.9 1.7 3.6 2.1L13 11.5l3.2-3.2z" fill="#00F076" />
              </svg>
              <span className="playstore-badge__copy">
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </a>

            <a
              href={FEATURED_BREAKPOINT.playStoreLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>View on Play Store</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <p className="breakpoint-desc">
            A mobile application that helps engineering students discover technical news, learning
            material and expert insights — built with React and Firebase, and shipped publicly
            through the Google Play Console release workflow.
          </p>

          <div className="breakpoint-features" role="list" aria-label="Confirmed Breakpoint features">
            <div className="breakpoint-feature" role="listitem">
              <Newspaper size={18} aria-hidden="true" />
              <span>Article Feeds</span>
            </div>
            <div className="breakpoint-feature" role="listitem">
              <Compass size={18} aria-hidden="true" />
              <span>Discovery</span>
            </div>
            <div className="breakpoint-feature" role="listitem">
              <Film size={18} aria-hidden="true" />
              <span>Interactive Reels</span>
            </div>
            <div className="breakpoint-feature" role="listitem">
              <Users size={18} aria-hidden="true" />
              <span>Creator Profiles &amp; Publishing</span>
            </div>
          </div>

          <div className="breakpoint-meta-row">
            <ul className="tech-pills" aria-label="Technologies used">
              {FEATURED_BREAKPOINT.technologies.map((tech) => (
                <li key={tech} className="tech-pill">
                  {tech}
                </li>
              ))}
            </ul>

            <Link to="/work/breakpoint" viewTransition className="case-study-link">
              <span>Read full case study</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Dual Smartphone Showcase with Real Google Play Screenshots */}
        <div className="breakpoint-phones-stage">
          <div className="phone-stage-composition">
            {/* Background Angled Secondary Phone */}
            <div className="phone-frame phone-frame--secondary" aria-hidden="true">
              <div className="phone-frame__bezel">
                <div className="phone-frame__island" />
                <img
                  src={secondaryShot.src}
                  alt=""
                  className="phone-frame__screen"
                  loading="lazy"
                  width={360}
                  height={760}
                />
              </div>
            </div>

            {/* Foreground Primary Phone */}
            <div className="phone-frame phone-frame--primary">
              <div className="phone-frame__bezel">
                <div className="phone-frame__island" />
                <img
                  src={currentShot.src}
                  alt={currentShot.alt}
                  className="phone-frame__screen"
                  style={isTransitioningToCase ? { viewTransitionName: 'project-media-breakpoint' } : undefined}
                  loading="lazy"
                  width={400}
                  height={840}
                />
              </div>
            </div>
          </div>

          <div className="phone-switcher">
            <p className="phone-switcher__caption">{currentShot.caption}</p>
            <div className="phone-switcher__tabs" role="tablist" aria-label="Breakpoint app screenshots">
              {SCREEN_TABS.map((tab) => {
                const selected = activeScreen === tab.index;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`phone-tab ${selected ? 'is-active' : ''}`}
                    onClick={() => setActiveScreen(tab.index)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
