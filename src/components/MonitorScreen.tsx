import { useEffect, useState } from 'react';
import { Compass, Code2, Gamepad2, Globe, Lock, Terminal } from 'lucide-react';
import { formatISTTime } from '../lib/formatIst';
import './MonitorScreen.css';

interface MonitorScreenProps {
  isHovered: boolean;
}

const FILTER_CHIPS = ['All', 'Startups', 'Tech', 'AI & ML'] as const;

export function MonitorScreen({ isHovered }: MonitorScreenProps) {
  const [istTime, setIstTime] = useState<string>(formatISTTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatISTTime()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`desk-monitor-screen ${isHovered ? 'is-hovered' : ''}`}
      aria-hidden="true"
    >
      <div className="monitor-os">
        {/* Browser window + integrated terminal desktop */}
        <div className="monitor-desktop">
          <div className="monitor-browser">
            <div className="monitor-browser__chrome">
              <div className="monitor-traffic" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="monitor-tab">
                <Globe size={11} strokeWidth={2.1} />
                <span>Breakpoint · Discover</span>
              </div>
            </div>
            <div className="monitor-browser__address">
              <div className="monitor-url">
                <Lock size={10} strokeWidth={2} />
                <span>breakpoint.app/discover</span>
              </div>
            </div>

            <div className="monitor-discover">
              <div className="monitor-discover__head">
                <div className="monitor-discover__brand">
                  <span className="monitor-discover__title">Discover</span>
                  <span className="monitor-discover__dot" />
                </div>
                <span className="monitor-discover__wordmark">BREAKPOINT</span>
              </div>

              <div className="monitor-chips">
                {FILTER_CHIPS.map((chip, idx) => (
                  <span
                    key={chip}
                    className={`monitor-chip ${idx === 0 ? 'is-active' : ''}`}
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="monitor-cards">
                <article className="monitor-featured-card">
                  <div className="monitor-featured-card__thumb">
                    <img
                      src="/assets/projects/breakpoint/screen-2.webp"
                      alt=""
                      width={120}
                      height={120}
                      loading="lazy"
                    />
                  </div>
                  <div className="monitor-featured-card__body">
                    <span className="monitor-featured-card__tag">FEATURED BRIEF · STARTUPS</span>
                    <strong className="monitor-featured-card__headline">
                      DocPharma Raises $2M
                    </strong>
                    <span className="monitor-featured-card__meta">2 min brief · Swipe</span>
                  </div>
                </article>

                <article className="monitor-mini-card">
                  <span className="monitor-mini-card__tag">AI &amp; ML</span>
                  <strong className="monitor-mini-card__title">20-Second Tech Briefs</strong>
                </article>
              </div>
            </div>
          </div>

          <aside className="monitor-terminal">
            <div className="monitor-terminal__head">
              <Terminal size={11} strokeWidth={2} />
              <span>zsh · build</span>
            </div>
            <div className="monitor-terminal__body">
              <div className="monitor-term-line">
                <span className="is-cmd">$ typecheck</span>
                <span className="is-ok">✓</span>
              </div>
              <div className="monitor-term-line">
                <span className="is-cmd">$ lint</span>
                <span className="is-ok">✓</span>
              </div>
              <div className="monitor-term-line">
                <span className="is-cmd">$ vite build</span>
                <span className="is-ok">✓</span>
              </div>
              <div className="monitor-term-meta">✓ dist/ built</div>
            </div>
          </aside>
        </div>

        {/* Bottom OS taskbar strip anchored clear of the foreground laptop corner */}
        <footer className="monitor-taskbar">
          <div className="monitor-taskbar__icons">
            <span className="monitor-task-icon is-running" title="Breakpoint">
              <Compass size={11} strokeWidth={2.1} />
            </span>
            <span className="monitor-task-icon" title="Code">
              <Code2 size={11} strokeWidth={2} />
            </span>
            <span className="monitor-task-icon" title="Terminal">
              <Terminal size={11} strokeWidth={2} />
            </span>
            <span className="monitor-task-icon" title="Pen Fight">
              <Gamepad2 size={11} strokeWidth={2} />
            </span>
            <span className="monitor-taskbar__workspace">AFTER HOURS</span>
          </div>
          <div className="monitor-taskbar__clock">
            <span className="monitor-taskbar__live-dot" />
            <span>{istTime}</span>
          </div>
        </footer>
      </div>

      {/* Diegetic display realism layers: glass reflection, vignette & faint scanlines */}
      <div className="monitor-realism-scanlines" />
      <div className="monitor-realism-reflection" />
      <div className="monitor-realism-vignette" />
    </div>
  );
}
