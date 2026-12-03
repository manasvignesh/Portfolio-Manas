import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Globe,
  Lock,
  MousePointerClick,
  Plus,
  RotateCw,
  Search,
  Star,
  X,
} from 'lucide-react';
import './ScreenBrowser.css';

export interface BrowserTabPreset {
  id: string;
  label: string;
  url: string;
}

interface ChromeTabState {
  id: string;
  label: string;
  history: string[];
  historyIndex: number;
}

interface ScreenBrowserProps {
  variant: 'monitor' | 'laptop';
  presets: readonly BrowserTabPreset[];
  virtualWidth: number;
  isInteracting: boolean;
  isSeated?: boolean;
  canEmbedIframe?: boolean;
  canSit?: boolean;
  triggerId: 'monitor' | 'laptop';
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

const KNOWN_NO_FRAME = [
  'github.com',
  'play.google.com',
  'linkedin.com',
  'google.com',
  'youtube.com',
  'x.com',
  'twitter.com',
  'instagram.com',
  'facebook.com',
];

const NEW_TAB_URL = 'chrome://newtab';

const SPEED_DIAL_BOOKMARKS: readonly { label: string; tag: string; url: string }[] = [
  { label: 'Breakpoint', tag: 'Product', url: 'https://breakpoint-sigma.vercel.app/' },
  { label: 'Pen Fight', tag: 'Game', url: 'https://pen-fight-aura-wars.manasvig43.workers.dev/' },
  { label: 'CIE Daily', tag: 'Web', url: 'https://cie-daily-website.vercel.app/' },
  { label: 'Labs', tag: 'After Hours', url: '/experiments?embed=1' },
  { label: 'VAAK', tag: 'AI', url: '/work/vaak?embed=1' },
  { label: 'BeenHere', tag: 'OSS', url: '/work/beenhere?embed=1' },
  { label: 'Work Archive', tag: 'Portfolio', url: '/work?embed=1' },
  { label: 'Wikipedia', tag: 'Open Web', url: 'https://en.wikipedia.org/wiki/Computer_science' },
];

function matchesHostList(url: string, hosts: readonly string[]): boolean {
  try {
    const parsed = new URL(url, window.location.origin);
    return hosts.some((h) => parsed.hostname === h || parsed.hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

function isEmbedFriendlyHost(url: string): boolean {
  if (url === NEW_TAB_URL || url.startsWith('/')) return true;
  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.origin === window.location.origin) return true;
    return matchesHostList(url, VERIFIED_EMBED_HOSTS);
  } catch {
    return false;
  }
}

function isKnownNoFrameHost(url: string): boolean {
  if (url === NEW_TAB_URL || url.startsWith('/')) return false;
  return matchesHostList(url, KNOWN_NO_FRAME);
}

function normalizeUrlInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.toLowerCase() === NEW_TAB_URL || trimmed.toLowerCase() === 'newtab') {
    return NEW_TAB_URL;
  }

  // Handle internal app paths directly and rewrite Home '/' to avoid recursive desk mirror
  if (trimmed.startsWith('/')) {
    const u = new URL(trimmed, window.location.origin);
    u.pathname = u.pathname === '/' ? '/work' : u.pathname;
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
  if (url === NEW_TAB_URL) return '';
  if (url.startsWith('/')) {
    const clean = url.replace(/[?&]embed=1/, '').replace(/\?$/, '');
    return `afterhours.local${clean || '/work'}`;
  }
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function deriveTabLabel(url: string): string {
  if (url === NEW_TAB_URL) return 'New Tab';
  if (url.includes('breakpoint-sigma')) return 'Breakpoint';
  if (url.includes('pen-fight')) return 'Pen Fight';
  if (url.includes('cie-daily')) return 'CIE Daily';
  if (url.includes('wikipedia.org')) return 'Wiki';
  if (url.startsWith('/experiments')) return 'Labs';
  if (url.startsWith('/work/vaak')) return 'VAAK';
  if (url.startsWith('/work/beenhere')) return 'BeenHere';
  if (url.startsWith('/work')) return 'Archive';
  try {
    return new URL(url).hostname.replace(/^www\./, '').split('.')[0] || 'Tab';
  } catch {
    return 'Tab';
  }
}

function toExternalHref(url: string): string {
  if (url === NEW_TAB_URL) return '/work';
  if (!url.startsWith('/')) return url;
  return url
    .replace(/([?&])embed=1(&|$)/, (_, pre, post) => (post === '&' ? pre : ''))
    .replace(/[?&]$/, '');
}

export function ScreenBrowser({
  variant,
  presets,
  virtualWidth,
  isInteracting,
  isSeated = false,
  canEmbedIframe = false,
  canSit = true,
  triggerId,
  onActivate,
  onDeactivate,
  titlePrefix,
}: ScreenBrowserProps) {
  const [tabs, setTabs] = useState<ChromeTabState[]>(() =>
    presets.map((p) => ({
      id: p.id,
      label: p.label,
      history: [p.url],
      historyIndex: 0,
    }))
  );
  const [activeTabId, setActiveTabId] = useState<string>(presets[0]?.id ?? 'default');

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  const currentUrl =
    activeTab?.history[activeTab.historyIndex] ?? presets[0]?.url ?? NEW_TAB_URL;
  const canGoBack = (activeTab?.historyIndex ?? 0) > 0;
  const canGoForward = activeTab
    ? activeTab.historyIndex < activeTab.history.length - 1
    : false;

  const [urlInput, setUrlInput] = useState<string>(() => formatDisplayUrl(currentUrl));
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);
  const [showCustomNotice, setShowCustomNotice] = useState(false);
  const isKnownNoFrame = isKnownNoFrameHost(currentUrl);
  const showFallbackCard = isKnownNoFrame || embedBlocked;

  const viewportRef = useRef<HTMLDivElement>(null);
  const [vpSize, setVpSize] = useState({
    width: variant === 'monitor' ? 428 : 240,
    height: variant === 'monitor' ? 174 : 146,
  });

  useEffect(() => {
    setUrlInput(formatDisplayUrl(currentUrl));

    if (!canEmbedIframe || currentUrl === NEW_TAB_URL) {
      setShowCustomNotice(false);
      setIsLoading(false);
      setEmbedBlocked(false);
      return;
    }

    if (isKnownNoFrameHost(currentUrl)) {
      setShowCustomNotice(false);
      setIsLoading(false);
      setEmbedBlocked(true);
      return;
    }

    setShowCustomNotice(!isEmbedFriendlyHost(currentUrl));

    setEmbedBlocked(false);
    setIsLoading(true);
    const timeoutId = window.setTimeout(() => {
      setIsLoading(false);
      setEmbedBlocked(true);
    }, 9000);

    return () => window.clearTimeout(timeoutId);
  }, [canEmbedIframe, currentUrl, reloadNonce]);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 10 && h > 10) {
        setVpSize({ width: w, height: h });
      }
    };
    measure();
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isSeated]);

  const scale = Math.max(0.18, vpSize.width / virtualWidth);
  const virtualHeight = Math.max(320, Math.ceil(vpSize.height / scale));

  const navigateActiveTab = (nextUrl: string, explicitLabel?: string) => {
    onActivate();
    setTabs((prev) =>
      prev.map((tab) => {
        if (tab.id !== activeTabId) return tab;
        const nextHistory = [...tab.history.slice(0, tab.historyIndex + 1), nextUrl];
        return {
          ...tab,
          label: explicitLabel ?? deriveTabLabel(nextUrl),
          history: nextHistory,
          historyIndex: nextHistory.length - 1,
        };
      })
    );
    setReloadNonce((n) => n + 1);
  };

  const handleGoBack = () => {
    if (!canGoBack) return;
    onActivate();
    setTabs((prev) =>
      prev.map((tab) =>
        tab.id === activeTabId && tab.historyIndex > 0
          ? {
              ...tab,
              label: deriveTabLabel(tab.history[tab.historyIndex - 1]),
              historyIndex: tab.historyIndex - 1,
            }
          : tab
      )
    );
  };

  const handleGoForward = () => {
    if (!canGoForward) return;
    onActivate();
    setTabs((prev) =>
      prev.map((tab) =>
        tab.id === activeTabId && tab.historyIndex < tab.history.length - 1
          ? {
              ...tab,
              label: deriveTabLabel(tab.history[tab.historyIndex + 1]),
              historyIndex: tab.historyIndex + 1,
            }
          : tab
      )
    );
  };

  const handleOpenNewTab = () => {
    onActivate();
    const id = `tab-${Date.now().toString(36)}`;
    setTabs((prev) => [
      ...prev,
      { id, label: 'New Tab', history: [NEW_TAB_URL], historyIndex: 0 },
    ]);
    setActiveTabId(id);
  };

  const handleCloseTab = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    if (tabs.length <= 1) return;
    const idx = tabs.findIndex((t) => t.id === tabId);
    const nextTabs = tabs.filter((t) => t.id !== tabId);
    setTabs(nextTabs);
    if (activeTabId === tabId) {
      const fallback = nextTabs[Math.max(0, idx - 1)] ?? nextTabs[0];
      if (fallback) setActiveTabId(fallback.id);
    }
  };

  const handleSubmitUrl = (e: FormEvent) => {
    e.preventDefault();
    const resolved = normalizeUrlInput(urlInput);
    if (!resolved) return;
    navigateActiveTab(resolved);
  };

  const handleReload = () => {
    onActivate();
    if (currentUrl !== NEW_TAB_URL && !isKnownNoFrame) setIsLoading(true);
    setReloadNonce((n) => n + 1);
  };

  return (
    <div
      className={`sb-shell sb-shell--${variant} ${isInteracting ? 'is-interacting' : ''} ${
        isSeated ? 'is-seated' : ''
      }`}
      data-lenis-prevent={isInteracting || isSeated ? '' : undefined}
    >
      {/* Google Chrome Dark UI Chrome */}
      <div className="sb-chrome">
        <div className="sb-tabs-row">
          <div className="sb-traffic" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="sb-tabs" role="tablist" aria-label={`${titlePrefix} Chrome tabs`}>
            {tabs.map((tab) => {
              const selected = activeTabId === tab.id;
              return (
                <div
                  key={tab.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={selected}
                  className={`sb-tab ${selected ? 'is-active' : ''}`}
                  onClick={() => {
                    onActivate();
                    setActiveTabId(tab.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onActivate();
                      setActiveTabId(tab.id);
                    }
                  }}
                  title={tab.label}
                >
                  <Globe
                    size={variant === 'monitor' ? 10 : 8}
                    strokeWidth={2.1}
                    aria-hidden="true"
                  />
                  <span className="sb-tab__label">{tab.label}</span>
                  {tabs.length > 1 && selected && (
                    <button
                      type="button"
                      className="sb-tab__close"
                      onClick={(e) => handleCloseTab(e, tab.id)}
                      aria-label={`Close ${tab.label} tab`}
                    >
                      <X size={variant === 'monitor' ? 9 : 7} aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              className="sb-newtab-btn"
              onClick={handleOpenNewTab}
              aria-label={`Open new tab in ${titlePrefix} Chrome`}
              title="New tab"
            >
              <Plus size={variant === 'monitor' ? 10 : 8} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          {isInteracting && !isSeated && (
            <button
              type="button"
              className="sb-mode-btn is-live"
              onClick={onDeactivate}
              title="Exit live screen control (Esc)"
              aria-label={`Exit live ${titlePrefix} control`}
            >
              <span>ESC</span>
              <X size={variant === 'monitor' ? 9 : 7} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Chrome Navigation Toolbar + Omnibox */}
        <div className="sb-nav-row">
          <div className="sb-history-btns">
            <button
              type="button"
              className="sb-icon-btn"
              onClick={handleGoBack}
              disabled={!canGoBack}
              aria-label={`${titlePrefix} Chrome Back`}
              title="Back"
            >
              <ArrowLeft size={variant === 'monitor' ? 11 : 8.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="sb-icon-btn"
              onClick={handleGoForward}
              disabled={!canGoForward}
              aria-label={`${titlePrefix} Chrome Forward`}
              title="Forward"
            >
              <ArrowRight size={variant === 'monitor' ? 11 : 8.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="sb-icon-btn"
              onClick={handleReload}
              aria-label={`Reload ${titlePrefix} Chrome`}
              title="Reload"
            >
              <RotateCw
                size={variant === 'monitor' ? 10.5 : 8.5}
                className={isLoading ? 'is-spinning' : ''}
                aria-hidden="true"
              />
            </button>
          </div>

          <form className="sb-url-form" onSubmit={handleSubmitUrl}>
            {currentUrl === NEW_TAB_URL ? (
              <Search size={variant === 'monitor' ? 10 : 8} className="sb-url-search" aria-hidden="true" />
            ) : (
              <Lock size={variant === 'monitor' ? 10 : 8} className="sb-url-lock" aria-hidden="true" />
            )}
            <input
              type="text"
              className="sb-url-input"
              value={urlInput}
              placeholder="Enter URL or pick below…"
              onFocus={onActivate}
              onChange={(e) => setUrlInput(e.target.value)}
              aria-label={`${titlePrefix} Chrome omnibox`}
              spellCheck={false}
              autoComplete="off"
            />
            <Star size={variant === 'monitor' ? 9.5 : 7.5} className="sb-url-star" aria-hidden="true" />
          </form>

          <span className="sb-profile-chip" aria-hidden="true" title="Manas">
            M
          </span>

          <a
            href={toExternalHref(currentUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="sb-icon-btn"
            aria-label={`Open ${urlInput || 'tab'} in system browser`}
            title="Open in new system tab"
          >
            <ExternalLink size={variant === 'monitor' ? 10.5 : 8.5} aria-hidden="true" />
          </a>
        </div>

        {showCustomNotice && !showFallbackCard && (
          <div className="sb-notice">
            <span>External host may block framing.</span>
            <div className="sb-notice__actions">
              <button
                type="button"
                className="sb-notice__close"
                onClick={() => setEmbedBlocked(true)}
              >
                Fallback
              </button>
              <button
                type="button"
                className="sb-notice__close"
                onClick={() => setShowCustomNotice(false)}
                aria-label="Dismiss frame notice"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Live Scaled Chrome Viewport Stage (Iframe ONLY when seated, else zero-network local preview) */}
      <div ref={viewportRef} className="sb-viewport">
        {isLoading && canEmbedIframe && !showFallbackCard && currentUrl !== NEW_TAB_URL && (
          <div className="sb-progress-bar" aria-hidden="true" />
        )}

        {currentUrl === NEW_TAB_URL ? (
          <div className="sb-newtab-page">
            <div className="sb-newtab-logo">
              <span className="sb-newtab-ring" aria-hidden="true" />
              <strong>Google Chrome</strong>
              <small>After Hours Studio</small>
            </div>
            <div className="sb-newtab-grid">
              {SPEED_DIAL_BOOKMARKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="sb-dial-tile"
                  onClick={() => navigateActiveTab(item.url, item.label)}
                >
                  <span className="sb-dial-tile__dot" aria-hidden="true">
                    {item.label.slice(0, 1)}
                  </span>
                  <span className="sb-dial-tile__name">{item.label}</span>
                  <small className="sb-dial-tile__tag">{item.tag}</small>
                </button>
              ))}
            </div>
          </div>
        ) : !canEmbedIframe ? (
          <div className="sb-standing-preview" aria-hidden="true">
            {variant === 'monitor' ? (
              <div className="sb-standing-monitor">
                <div className="sb-standing-monitor__copy">
                  <span className="sb-standing-tag">BREAKPOINT · LIVE PRODUCT</span>
                  <strong>Worth stopping for.</strong>
                  <small>Click monitor to sit &amp; browse live Chrome</small>
                </div>
                <div className="sb-standing-monitor__shots">
                  <img
                    src="/assets/projects/breakpoint/screen-2.webp"
                    alt=""
                    width={180}
                    height={390}
                    loading="lazy"
                  />
                  <img
                    src="/assets/projects/breakpoint/screen-3.webp"
                    alt=""
                    width={180}
                    height={390}
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <div className="sb-standing-laptop">
                <img
                  src="/assets/projects/pen-fight/classroom-match.webp"
                  alt=""
                  width={360}
                  height={240}
                  loading="lazy"
                />
                <div className="sb-standing-laptop__overlay">
                  <span className="sb-standing-tag">PEN FIGHT · AURA WARS</span>
                  <strong>Flick your pen.</strong>
                </div>
              </div>
            )}
          </div>
        ) : showFallbackCard ? (
          <div className="sb-fallback-card" role="status" data-embed-fallback="true">
            <p className="sb-fallback-title">This site can&apos;t be embedded</p>
            <p className="sb-fallback-sub">
              {formatDisplayUrl(currentUrl)} blocks in-frame loading or timed out.
            </p>
            <a
              href={toExternalHref(currentUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="sb-fallback-btn"
            >
              <span>Open in new tab</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        ) : (
          <iframe
            key={`${currentUrl}-${reloadNonce}`}
            src={currentUrl}
            title={`${titlePrefix} Chrome — ${formatDisplayUrl(currentUrl)}`}
            className="sb-iframe"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setEmbedBlocked(true);
            }}
            style={{
              width: `${virtualWidth}px`,
              height: `${virtualHeight}px`,
              transform: `scale(${scale.toFixed(5)})`,
            }}
          />
        )}

        {!isInteracting && (
          <button
            type="button"
            className="sb-interact-shield"
            data-seat-trigger={triggerId}
            onClick={onActivate}
            aria-label={
              canSit
                ? `Sit at desk and use ${titlePrefix} Chrome`
                : `Open ${variant === 'monitor' ? 'Breakpoint' : 'Experiments'} section`
            }
          >
            <span className="sb-interact-pill">
              <MousePointerClick size={variant === 'monitor' ? 12 : 10} aria-hidden="true" />
              <span>{canSit ? 'Sit down & browse' : variant === 'monitor' ? 'Explore Breakpoint' : 'Open Labs'}</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
