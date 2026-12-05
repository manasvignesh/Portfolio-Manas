import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocation } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollToOptions {
  offset?: number;
  immediate?: boolean;
}

interface LenisContextValue {
  lenis: Lenis | null;
  reducedMotion: boolean;
  scrollTo: (target: string | number | HTMLElement, options?: ScrollToOptions) => void;
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  reducedMotion: false,
  scrollTo: () => {},
});

function resolveScrollElement(target: string | HTMLElement): HTMLElement | null {
  if (typeof target !== 'string') return target;
  if (!target.startsWith('#')) {
    return document.querySelector<HTMLElement>(target);
  }
  return document.getElementById(target.slice(1)) ?? document.querySelector<HTMLElement>(target);
}

/**
 * Provides GSAP-synchronized Lenis smooth scrolling when reduced motion is off,
 * resets scroll position on route navigation, and preserves native anchor fallback.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathRef = useRef<string>(location.pathname);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const isEmbed =
      typeof window !== 'undefined' &&
      (window.self !== window.top ||
        new URLSearchParams(window.location.search).get('embed') === '1');

    if (reducedMotion || isEmbed) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setLenis(null);
      ScrollTrigger.refresh();
      return;
    }

    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = instance;
    setLenis(instance);

    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.off('scroll', ScrollTrigger.update);
      instance.destroy();
      if (lenisRef.current === instance) {
        lenisRef.current = null;
        setLenis(null);
      }
    };
  }, [reducedMotion]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      const immediate = Boolean(options?.immediate || reducedMotion);
      const offset = options?.offset ?? 0;
      const instance = lenisRef.current;

      if (instance) {
        if (typeof target === 'number') {
          instance.scrollTo(target, { immediate, offset });
          return;
        }
        const el = resolveScrollElement(target);
        if (el) {
          instance.scrollTo(el, { immediate, offset });
        }
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target + offset, behavior: immediate ? 'auto' : 'smooth' });
        return;
      }

      const el = resolveScrollElement(target);
      if (el) {
        if (offset !== 0) {
          const y = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
        } else {
          el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
        }
      }
    },
    [reducedMotion]
  );

  // Reset scroll to top on pathname change, or scroll cleanly to location.hash target
  useEffect(() => {
    const pathChanged = prevPathRef.current !== location.pathname;
    prevPathRef.current = location.pathname;

    if (location.hash) {
      const timer = window.setTimeout(() => {
        scrollTo(location.hash, { immediate: reducedMotion });
        ScrollTrigger.refresh();
      }, 60);
      return () => window.clearTimeout(timer);
    }

    if (pathChanged) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      window.scrollTo(0, 0);
      const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => window.cancelAnimationFrame(raf);
    }
  }, [location.pathname, location.hash, reducedMotion, scrollTo]);

  const value = useMemo<LenisContextValue>(
    () => ({ lenis, reducedMotion, scrollTo }),
    [lenis, reducedMotion, scrollTo]
  );

  return createElement(LenisContext.Provider, { value }, children);
}

/**
 * Access the active Lenis smooth scroll instance and safe scrollTo helper.
 */
export function useLenis(): LenisContextValue {
  return useContext(LenisContext);
}
