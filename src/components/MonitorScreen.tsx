import { useEffect, useState } from 'react';
import { Code2, Compass, Gamepad2, Terminal } from 'lucide-react';
import { formatISTTime } from '../lib/formatIst';
import { ScreenBrowser, type BrowserTabPreset } from './ScreenBrowser';
import './MonitorScreen.css';

interface MonitorScreenProps {
  isHovered: boolean;
  isInteracting: boolean;
  isSeated?: boolean;
  canSit?: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onHoverChange: (hovered: boolean) => void;
}

const MONITOR_PRESETS: readonly BrowserTabPreset[] = [
  {
    id: 'breakpoint-live',
    label: 'Breakpoint',
    url: 'https://breakpoint-sigma.vercel.app/',
  },
  {
    id: 'pen-fight',
    label: 'Pen Fight',
    url: 'https://pen-fight-aura-wars.manasvig43.workers.dev/',
  },
  {
    id: 'cie-daily',
    label: 'CIE Daily',
    url: 'https://cie-daily-website.vercel.app/',
  },
  {
    id: 'wiki',
    label: 'Wiki',
    url: 'https://en.wikipedia.org/wiki/Software_engineering',
  },
];

export function MonitorScreen({
  isHovered,
  isInteracting,
  isSeated = false,
  canSit = true,
  onActivate,
  onDeactivate,
  onHoverChange,
}: MonitorScreenProps) {
  const [istTime, setIstTime] = useState<string>(formatISTTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatISTTime()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`desk-monitor-screen ${isHovered ? 'is-hovered' : ''} ${
        isInteracting ? 'is-interacting' : ''
      }`}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      <div className="monitor-os">
        <div className="monitor-browser-slot">
          <ScreenBrowser
            variant="monitor"
            presets={MONITOR_PRESETS}
            virtualWidth={1320}
            isInteracting={isInteracting}
            isSeated={isSeated}
            canEmbedIframe={isSeated && canSit}
            canSit={canSit}
            triggerId="monitor"
            onActivate={onActivate}
            onDeactivate={onDeactivate}
            titlePrefix="Main Monitor"
          />
        </div>

        {/* Bottom OS taskbar strip anchored clear of the foreground laptop corner */}
        <footer className="monitor-taskbar" aria-hidden="true">
          <div className="monitor-taskbar__icons">
            <span className="monitor-task-icon is-running">
              <Compass size={11} strokeWidth={2.1} />
            </span>
            <span className="monitor-task-icon">
              <Code2 size={11} strokeWidth={2} />
            </span>
            <span className="monitor-task-icon">
              <Terminal size={11} strokeWidth={2} />
            </span>
            <span className="monitor-task-icon">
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
      <div className="monitor-realism-scanlines" aria-hidden="true" />
      <div className="monitor-realism-reflection" aria-hidden="true" />
      <div className="monitor-realism-vignette" aria-hidden="true" />
    </div>
  );
}
