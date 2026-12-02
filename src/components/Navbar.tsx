import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FileDown, Menu, X } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/work' },
  { label: 'Experiments', to: '/experiments' },
  { label: 'Research', to: '/research' },
  { label: 'About', to: '/about' },
];

function formatISTTime(): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return `${formatted} IST`;
  } catch {
    return 'IST';
  }
}

export function Navbar() {
  const [istTime, setIstTime] = useState<string>(formatISTTime);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatISTTime()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <Link className="brand-wordmark" to="/" viewTransition aria-label="Manas Vignesh Varma — Home">
          <span className="brand-wordmark__glyph" aria-hidden="true">
            &lt;/&gt;
          </span>
          <span className="brand-wordmark__text">
            Manas<span className="brand-wordmark__dot">.</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isProjectsMatch =
              item.to === '/work' && location.pathname.startsWith('/work');
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                viewTransition
                className={({ isActive }) =>
                  `nav-links__item ${isActive || isProjectsMatch ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="header-right">
          <a
            href={IDENTITY.links.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="header-resume-pill"
            title="Download Résumé (PDF)"
          >
            <FileDown size={14} aria-hidden="true" />
            <span>Résumé</span>
          </a>

          <div className="ist-clock" aria-label={`Current local time in Hyderabad: ${istTime}`}>
            <span className="ist-clock__value">{istTime}</span>
            <span className="ist-clock__dot" aria-hidden="true" />
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                viewTransition
                className={({ isActive }) =>
                  `mobile-drawer__link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={IDENTITY.links.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-drawer__resume"
            >
              <FileDown size={16} aria-hidden="true" />
              Download Résumé (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
