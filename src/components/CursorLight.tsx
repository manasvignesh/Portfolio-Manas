import { useEffect, useRef, useState } from 'react';
import './CursorLight.css';

function canUseCursorLight(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Global subtle tungsten flashlight halo + 8px ivory reticle mounted once for
 * desktop fine-pointer devices with reduced motion off. Auto-hides over the
 * interactive workspace desk stage so it never competes with studio lighting.
 */
export function CursorLight() {
  const [enabled, setEnabled] = useState<boolean>(canUseCursorLight);
  const layerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const fineMq = window.matchMedia('(pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fineMq.matches && !motionMq.matches);
    update();
    fineMq.addEventListener?.('change', update);
    motionMq.addEventListener?.('change', update);
    return () => {
      fineMq.removeEventListener?.('change', update);
      motionMq.removeEventListener?.('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const layer = layerRef.current;
    const glow = glowRef.current;
    const dot = dotRef.current;
    if (!layer || !glow || !dot) return;

    let rafId = 0;
    let targetX = -400;
    let targetY = -400;
    let glowX = -400;
    let glowY = -400;
    let dotX = -400;
    let dotY = -400;
    let hasMoved = false;

    const render = () => {
      glowX += (targetX - glowX) * 0.14;
      glowY += (targetY - glowY) * 0.14;
      dotX += (targetX - dotX) * 0.34;
      dotY += (targetY - dotY) * 0.34;

      glow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0)`;
      dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0)`;

      const settled =
        Math.abs(targetX - glowX) < 0.2 &&
        Math.abs(targetY - glowY) < 0.2 &&
        Math.abs(targetX - dotX) < 0.2 &&
        Math.abs(targetY - dotY) < 0.2;

      if (!settled) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        glowX = targetX;
        glowY = targetY;
        dotX = targetX;
        dotY = targetY;
      }

      const el = e.target as HTMLElement | null;
      const insideWorkspaceDesk = Boolean(el?.closest('.workspace-stage'));
      const overInteractive = Boolean(
        !insideWorkspaceDesk && el?.closest('a, button, [role="tab"], [role="button"], summary')
      );

      layer.classList.add('is-visible');
      layer.classList.toggle('is-suppressed', insideWorkspaceDesk);
      layer.classList.toggle('is-hovering', overInteractive);

      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handleLeave = () => {
      layer.classList.remove('is-visible', 'is-hovering');
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={layerRef} className="cursor-light-layer" aria-hidden="true">
      <div ref={glowRef} className="cursor-light-glow" />
      <div ref={dotRef} className="cursor-light-dot">
        <span className="cursor-light-dot__core" />
      </div>
    </div>
  );
}
