import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { ExternalLink, Globe, Lock, MousePointerClick, RotateCw, X } from 'lucide-react';
import './ScreenBrowser.css';

export interface BrowserTabPreset {
  id: string;
  label: string;
  url: string;
}

interface ScreenBrowserProps {
  variant: 'monitor' | 'laptop';
  presets: readonly BrowserTabPreset[];
  virtualWidth: number;
  isInteracting: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  titlePrefix: string;
}

const VERIFIED_EMBED_HOSTS = [
  'breakpoint-sigma.vercel.app',
  'pen-fight-aura-wars.manasvig43.workers.dev',
  'cie-daily-website.vercel.app',
  'aara-1.onrender.com',
  'wikipedia.org',
];

function isEmbedFriendlyHost(url: string): boolean {
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.origin === window.location.origin) return true;
    return VERIFIED_EMBED_HOSTS.some(
      (h) => parsed.hostname === h || parsed.hostname.endsWith(`.${h}`)
    );
  } catch {
    return false;
  }
}

function normalizeUrlInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Handle internal app paths directly and strip/rewrite Home '/' to avoid recursive desk mirror
  if (trimmed.startsWith('/')) {
    const u = new URL(trimmed, window.location.origin);
    const safePath = u.pathname === '/' ? '/work' : u.pathname;
    u.pathname = safePath;
    u.searchParams.set('embed', '1');
    return `${u.pathname}${u.search}${u.hash}`;
  }

  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (parsed.origin === window.location.origin) {
      if (parsed.pathname === '/') parsed.pathname = '/work';
      parsed.searchParams.set('embed', '1');
      return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function formatDisplayUrl(url: string): string {
  if (url.startsWith('/')) {
    const clean = url.replace(/[?&]embed=1/, '').replace(/\?$/, '');
    return `afterhours.local${clean || '/work'}`;
  }
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function toExternalHref(url: string): string {
  if (!url.startsWith('/')) return url;
  return url.replace(/([?&])embed=1(&|$)/, (_, pre, post) => (post === '&' ? pre : '')).replace(
    /[?&]$/,
    ''
  );
}

export function ScreenBrowser({
  variant,
  presets,
  virtualWidth,
  isInteracting,
  onActivate,
  onDeactivate,
  titlePrefix,
}: ScreenBrowserProps) {
  const [activeTabId, setActiveTabId] = useState<string>(presets[0]?.id ?? 'default');
  const [tabUrls, setTabUrls] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const p of presets) initial[p.id] = p.url;
    return initial;
  });
  const currentUrl = tabUrls[activeTabId] ?? presets[0]?.url ?? '/work?embed=1';
  const [urlInput, setUrlInput] = useState<string>(() => formatDisplayUrl(currentUrl));
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showCustomNotice, setShowCustomNotice] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const [vpSize, setVpSize] = useState({ width: variant === 'monitor' ? 428 : 240, height: variant === 'monitor' ? 174 : 146 });

  useEffect(() => {
    setUrlInput(formatDisplayUrl(currentUrl));
    setIsLoading(true);
    setShowCustomNotice(!isEmbedFriendlyHost(currentUrl));
  }, [currentUrl]);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        setVpSize({ width: rect.width, height: rect.height });
      }
    };
    measure();
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = Math.max(0.18, vpSize.width / virtualWidth);
  const virtualHeight = Math.max(320, Math.ceil(vpSize.height / scale));

  const handleSelectTab = (preset: BrowserTabPreset) => {
    onActivate();
    setActiveTabId(preset.id);
    setTabUrls((prev) => ({
      ...prev,
      [preset.id]: prev[preset.id] || preset.url,
    }));
  };

  const handleSubmitUrl = (e: FormEvent) => {
    e.preventDefault();
    onActivate();
    const resolved = normalizeUrlInput(urlInput);
    if (!resolved) return;
    setTabUrls((prev) => ({ ...prev, [activeTabId]: resolved }));
    setReloadNonce((n) => n + 1);
  };

  const handleReload = () => {
    onActivate();
    setIsLoading(true);
    setReloadNonce((n) => n + 1);
  };

  return (
    <div
      className={`sb-shell sb-shell--${variant} ${isInteracting ? 'is-interacting' : ''}`}
      data-lenis-prevent={isInteracting ? '' : undefined}
    >
      {/* Top Browser Chrome */}
      <div className="sb-chrome">
        <div className="sb-tabs-row">
          <div className="sb-traffic" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="sb-tabs" role="tablist" aria-label={`${titlePrefix} browser tabs`}>
            {presets.map((preset) => {
              const selected = activeTabId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`sb-tab ${selected ? 'is-active' : ''}`}
                  onClick={() => handleSelectTab(preset)}
                  title={preset.label}
                >
                  <Globe size={variant === 'monitor' ? 10 : 8} strokeWidth={2.1} aria-hidden="true" />
                  <span>{preset.label}</span>
                </button>
              );
            })}
          </div>

          {isInteracting && (
            <button
              type="button"
              className="sb-mode-btn is-live"
              onClick={onDeactivate}
              title="Exit live screen control (Esc)"
              aria-label={`Exit live ${titlePrefix} control`}
            >
              <span>ESC</span>
              <X size={variant === 'monitor' ? 10 : 8} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="sb-nav-row">
          <button
            type="button"
            className="sb-icon-btn"
            onClick={handleReload}
            aria-label={`Reload ${titlePrefix} browser`}
            title="Reload"
          >
            <RotateCw
              size={variant === 'monitor' ? 11 : 9}
              className={isLoading ? 'is-spinning' : ''}
              aria-hidden="true"
            />
          </button>

          <form className="sb-url-form" onSubmit={handleSubmitUrl}>
            <Lock size={variant === 'monitor' ? 10 : 8} className="sb-url-lock" aria-hidden="true" />
            <input
              type="text"
              className="sb-url-input"
              value={urlInput}
              onFocus={onActivate}
              onChange={(e) => setUrlInput(e.target.value)}
              aria-label={`${titlePrefix} address bar`}
              spellCheck={false}
              autoComplete="off"
            />
          </form>

          <a
            href={toExternalHref(currentUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="sb-icon-btn"
            aria-label={`Open ${urlInput} in a new browser tab`}
            title="Open in new tab"
          >
            <ExternalLink size={variant === 'monitor' ? 11 : 9} aria-hidden="true" />
          </a>
        </div>

        {showCustomNotice && (
          <div className="sb-notice">
            <span>External hosts may block frames; use ↗ if blank.</span>
            <button
              type="button"
              className="sb-notice__close"
              onClick={() => setShowCustomNotice(false)}
              aria-label="Dismiss frame notice"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Live Scaled Viewport Stage */}
      <div ref={viewportRef} className="sb-viewport">
        {isLoading && <div className="sb-progress-bar" aria-hidden="true" />}

        <iframe
          key={`${currentUrl}-${reloadNonce}`}
          src={currentUrl}
          title={`${titlePrefix} — ${formatDisplayUrl(currentUrl)}`}
          className="sb-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setIsLoading(false)}
          style={{
            width: `${virtualWidth}px`,
            height: `${virtualHeight}px`,
            transform: `scale(${scale.toFixed(5)})`,
          }}
        />

        {!isInteracting && (
          <button
            type="button"
            className="sb-interact-shield"
            onClick={onActivate}
            aria-label={`Activate live browser inside ${titlePrefix}`}
          >
            <span className="sb-interact-pill">
              <MousePointerClick size={variant === 'monitor' ? 12 : 10} aria-hidden="true" />
              <span>Use live browser</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
