import { useMemo } from 'react';
import { computeQuadMatrix3d, type Point2D } from '../lib/homography';
import { ScreenBrowser, type BrowserTabPreset } from './ScreenBrowser';
import './LaptopScreen.css';

interface LaptopScreenProps {
  stageSize: { width: number; height: number };
  isHovered: boolean;
  isInteracting: boolean;
  isSeated?: boolean;
  canSit?: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onHoverChange: (hovered: boolean) => void;
}

/**
 * Exact normalized inner-bezel corners measured from public/assets/env/workspace-room.webp (1376x768):
 * tucked cleanly inside the dark MacBook glass perimeter (TL 979,464 -> TR 1182,481 -> BR 1164,628 -> BL 951,612).
 */
const LAPTOP_QUAD_FRAC: readonly [Point2D, Point2D, Point2D, Point2D] = [
  { x: 978 / 1376, y: 463 / 768 },
  { x: 1184 / 1376, y: 480 / 768 },
  { x: 1166 / 1376, y: 630 / 768 },
  { x: 950 / 1376, y: 613 / 768 },
];

const LAPTOP_PRESETS: readonly BrowserTabPreset[] = [
  {
    id: 'pen-fight',
    label: 'Pen Fight',
    url: 'https://pen-fight-aura-wars.manasvig43.workers.dev/',
  },
  {
    id: 'breakpoint-live',
    label: 'Breakpoint',
    url: 'https://breakpoint-sigma.vercel.app/',
  },
  {
    id: 'experiments',
    label: 'Labs',
    url: '/experiments?embed=1',
  },
  {
    id: 'wiki',
    label: 'Wiki',
    url: 'https://en.wikipedia.org/wiki/Computer_science',
  },
];

export function LaptopScreen({
  stageSize,
  isHovered,
  isInteracting,
  isSeated = false,
  canSit = true,
  onActivate,
  onDeactivate,
  onHoverChange,
}: LaptopScreenProps) {
  const { elWidth, elHeight, matrix } = useMemo(() => {
    const w = Math.max(200, Math.round(stageSize.width * 0.168));
    const h = Math.max(142, Math.round(stageSize.height * 0.215));
    const dst: [Point2D, Point2D, Point2D, Point2D] = [
      { x: LAPTOP_QUAD_FRAC[0].x * stageSize.width, y: LAPTOP_QUAD_FRAC[0].y * stageSize.height },
      { x: LAPTOP_QUAD_FRAC[1].x * stageSize.width, y: LAPTOP_QUAD_FRAC[1].y * stageSize.height },
      { x: LAPTOP_QUAD_FRAC[2].x * stageSize.width, y: LAPTOP_QUAD_FRAC[2].y * stageSize.height },
      { x: LAPTOP_QUAD_FRAC[3].x * stageSize.width, y: LAPTOP_QUAD_FRAC[3].y * stageSize.height },
    ];
    return {
      elWidth: w,
      elHeight: h,
      matrix: computeQuadMatrix3d(w, h, dst),
    };
  }, [stageSize.height, stageSize.width]);

  return (
    <div
      className={`desk-laptop-screen ${isHovered ? 'is-hovered' : ''} ${
        isInteracting ? 'is-interacting' : ''
      }`}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      style={{
        width: `${elWidth}px`,
        height: `${elHeight}px`,
        transform: matrix,
      }}
    >
      <div className="laptop-browser-slot">
        <ScreenBrowser
          variant="laptop"
          presets={LAPTOP_PRESETS}
          virtualWidth={920}
          isInteracting={isInteracting}
          isSeated={isSeated}
          canEmbedIframe={isSeated && canSit}
          canSit={canSit}
          triggerId="laptop"
          onActivate={onActivate}
          onDeactivate={onDeactivate}
          titlePrefix="Dev Laptop"
        />
      </div>

      {/* Diegetic laptop display glass realism: scanlines, reflection & bezel vignette */}
      <div className="laptop-realism-scanlines" aria-hidden="true" />
      <div className="laptop-realism-reflection" aria-hidden="true" />
      <div className="laptop-realism-vignette" aria-hidden="true" />
    </div>
  );
}
