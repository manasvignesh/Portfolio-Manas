import { useMemo } from 'react';
import { computeQuadMatrix3d, type Point2D } from '../lib/homography';
import './LaptopScreen.css';

interface LaptopScreenProps {
  stageSize: { width: number; height: number };
  isHovered: boolean;
  reducedMotion: boolean;
}

/**
 * Exact normalized inner-bezel corners measured from public/assets/env/workspace-room.webp (1376x768):
 * tucked cleanly inside the dark MacBook glass perimeter (TL 979,464 -> TR 1182,481 -> BR 1164,628 -> BL 951,612).
 */
const LAPTOP_QUAD_FRAC: readonly [Point2D, Point2D, Point2D, Point2D] = [
  { x: 979 / 1376, y: 464 / 768 },
  { x: 1182 / 1376, y: 481 / 768 },
  { x: 1164 / 1376, y: 628 / 768 },
  { x: 951 / 1376, y: 612 / 768 },
];

export function LaptopScreen({ stageSize, isHovered, reducedMotion }: LaptopScreenProps) {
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
        reducedMotion ? 'is-reduced' : ''
      }`}
      aria-hidden="true"
      style={{
        width: `${elWidth}px`,
        height: `${elHeight}px`,
        transform: matrix,
      }}
    >
      <div className="laptop-ide">
        <header className="laptop-ide__tabs">
          <div className="laptop-ide__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="laptop-ide__tab is-active">flickPhysics.ts</span>
          <span className="laptop-ide__tab">discoverFeed.ts</span>
        </header>

        <div className="laptop-ide__code">
          <div className="laptop-code-row">
            <span className="lc-num">1</span>
            <span className="lc-src lc-com">// Pen Fight · Matter.js</span>
          </div>
          <div className="laptop-code-row">
            <span className="lc-num">2</span>
            <span className="lc-src">
              <span className="lc-kw">const</span> p ={' '}
              <span className="lc-fn">min</span>(<span className="lc-lit">18</span>, d *{' '}
              <span className="lc-lit">0.21</span>)
            </span>
          </div>
          <div className="laptop-code-row">
            <span className="lc-num">3</span>
            <span className="lc-src">
              Body.<span className="lc-fn">applyForce</span>(pen, tip, {'{'}
            </span>
          </div>
          <div className="laptop-code-row">
            <span className="lc-num">4</span>
            <span className="lc-src">
              {'  '}x: nx * p, y: ny * p {'}'})
            </span>
          </div>

          <div className="laptop-code-divider">
            <span>discoverFeed.ts · Breakpoint</span>
          </div>

          <div className="laptop-code-row">
            <span className="lc-num">5</span>
            <span className="lc-src">
              <span className="lc-kw">const</span> q ={' '}
              <span className="lc-fn">query</span>(
            </span>
          </div>
          <div className="laptop-code-row">
            <span className="lc-num">6</span>
            <span className="lc-src">
              {'  '}<span className="lc-fn">collection</span>(db,{' '}
              <span className="lc-str">&apos;briefs&apos;</span>),
            </span>
          </div>
          <div className="laptop-code-row">
            <span className="lc-num">7</span>
            <span className="lc-src">
              {'  '}<span className="lc-fn">where</span>(
              <span className="lc-str">&apos;topic&apos;</span>,{' '}
              <span className="lc-str">&apos;==&apos;</span>, tab))
              <span className="laptop-cursor" />
            </span>
          </div>
        </div>
      </div>

      {/* Diegetic laptop display glass realism: scanlines, reflection & bezel vignette */}
      <div className="laptop-realism-scanlines" />
      <div className="laptop-realism-reflection" />
      <div className="laptop-realism-vignette" />
    </div>
  );
}
