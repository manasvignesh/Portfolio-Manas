import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type LampMode = 'warm' | 'bright' | 'night';

const LAMP_STORAGE_KEY = 'afterHoursLampMode';
const HERO_PLAYED_KEY = 'afterHoursHeroPlayed';

function readStoredLampMode(): LampMode {
  try {
    const raw = window.localStorage.getItem(LAMP_STORAGE_KEY);
    if (raw === 'warm' || raw === 'bright' || raw === 'night') {
      return raw;
    }
  } catch {
    // Storage access blocked (private browsing / iframe restrictions)
  }
  return 'warm';
}

function readHeroPlayed(): boolean {
  try {
    if (typeof window !== 'undefined') {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        return true;
      }
      return window.sessionStorage.getItem(HERO_PLAYED_KEY) === '1';
    }
  } catch {
    // Session storage unavailable
  }
  return false;
}

interface LampContextValue {
  lampMode: LampMode;
  setLampMode: (mode: LampMode) => void;
  cycleLampMode: () => LampMode;
  lightsRevealed: boolean;
  markLightsRevealed: () => void;
}

const LampContext = createContext<LampContextValue>({
  lampMode: 'warm',
  setLampMode: () => {},
  cycleLampMode: () => 'warm',
  lightsRevealed: false,
  markLightsRevealed: () => {},
});

/**
 * Shares darkroom lamp lighting mode ('warm' | 'bright' | 'night') and the
 * per-session Lights On reveal state across Hero and WorkspaceHub via context
 * and the <html data-lamp="..."> attribute.
 */
export function LampProvider({ children }: { children: ReactNode }) {
  const [lampMode, setLampModeState] = useState<LampMode>(readStoredLampMode);
  const [lightsRevealed, setLightsRevealed] = useState<boolean>(readHeroPlayed);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-lamp', lampMode);
    root.setAttribute('data-lights', lightsRevealed ? 'on' : 'off');
  }, [lampMode, lightsRevealed]);

  const setLampMode = useCallback((mode: LampMode) => {
    setLampModeState(mode);
    try {
      window.localStorage.setItem(LAMP_STORAGE_KEY, mode);
    } catch {
      // Ignore storage persistence failure
    }
  }, []);

  const cycleLampMode = useCallback((): LampMode => {
    const next: LampMode =
      lampMode === 'warm' ? 'bright' : lampMode === 'bright' ? 'night' : 'warm';
    setLampMode(next);
    return next;
  }, [lampMode, setLampMode]);

  const markLightsRevealed = useCallback(() => {
    setLightsRevealed(true);
    try {
      window.sessionStorage.setItem(HERO_PLAYED_KEY, '1');
    } catch {
      // Ignore sessionStorage failure
    }
  }, []);

  const value = useMemo<LampContextValue>(
    () => ({
      lampMode,
      setLampMode,
      cycleLampMode,
      lightsRevealed,
      markLightsRevealed,
    }),
    [lampMode, setLampMode, cycleLampMode, lightsRevealed, markLightsRevealed]
  );

  return createElement(LampContext.Provider, { value }, children);
}

/**
 * Read and control shared studio lamp mode and hero lights-on reveal state.
 */
export function useLamp(): LampContextValue {
  return useContext(LampContext);
}
