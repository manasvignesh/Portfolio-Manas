import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import './PenFlickDemo.css';

interface Vec {
  x: number;
  y: number;
}

export function PenFlickDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [statusText, setStatusText] = useState('Pull the blue pen back and release to knock the marker off the oak desk.');
  const [wins, setWins] = useState(0);
  const [shots, setShots] = useState(0);

  const stateRef = useRef({
    p1: { x: 140, y: 235, vx: 0, vy: 0, angle: -0.08, va: 0, off: false },
    p2: { x: 255, y: 100, vx: 0, vy: 0, angle: 0.14, va: 0, off: false },
    dragging: false,
    dragCur: { x: 140, y: 235 } as Vec,
    hitFlash: 0,
  });

  const resetRound = () => {
    stateRef.current = {
      p1: { x: 140, y: 235, vx: 0, vy: 0, angle: -0.08, va: 0, off: false },
      p2: { x: 255, y: 100, vx: 0, vy: 0, angle: 0.14, va: 0, off: false },
      dragging: false,
      dragCur: { x: 140, y: 235 },
      hitFlash: 0,
    };
    setStatusText('Pull back and release — aim near the tip for extra spin.');
  };

  const launchShot = (dx: number, dy: number) => {
    const s = stateRef.current;
    if (s.p1.off) {
      resetRound();
      return;
    }
    const power = Math.min(18, Math.hypot(dx, dy) * 0.21);
    if (power < 1.8) return;
    const norm = Math.hypot(dx, dy) || 1;
    s.p1.vx = (dx / norm) * power;
    s.p1.vy = (dy / norm) * power;
    s.p1.va = (dx / norm) * 0.16;
    setShots((n) => n + 1);
    setStatusText('Flick launched...');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 400;
    const H = 310;
    const DESK_PAD = 26;
    let raf = 0;

    const drawPen = (
      x: number,
      y: number,
      angle: number,
      length: number,
      thick: number,
      bodyColor: string,
      accentColor: string,
      label: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Soft desk shadow
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.beginPath();
      ctx.roundRect(-length / 2 + 4, -thick / 2 + 5, length, thick, thick / 2);
      ctx.fill();

      // Body
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.roundRect(-length / 2, -thick / 2, length - 12, thick, thick / 2);
      ctx.fill();

      // Cap / tip
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.moveTo(length / 2 - 14, -thick / 2);
      ctx.lineTo(length / 2, 0);
      ctx.lineTo(length / 2 - 14, thick / 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, -6, 0.5);
      ctx.restore();
    };

    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      const s = stateRef.current;

      // Update physics
      const pens = [s.p1, s.p2];
      for (const p of pens) {
        if (p.off) continue;
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.va;
        p.vx *= 0.945;
        p.vy *= 0.945;
        p.va *= 0.92;
        if (Math.hypot(p.vx, p.vy) < 0.08) {
          p.vx = 0;
          p.vy = 0;
          p.va = 0;
        }
        // Check desk drop-off
        if (p.x < DESK_PAD - 8 || p.x > W - DESK_PAD + 8 || p.y < DESK_PAD - 8 || p.y > H - DESK_PAD + 8) {
          p.off = true;
          p.vx = 0;
          p.vy = 0;
          if (p === s.p2) {
            setWins((w) => w + 1);
            setStatusText('KNOCKOUT — Rival pen sent off the desk! (+100 Aura)');
          } else {
            setStatusText('Overshot the desk edge! Resetting or hit Rematch.');
          }
        }
      }

      // Collision check
      if (!s.p1.off && !s.p2.off) {
        const dx = s.p2.x - s.p1.x;
        const dy = s.p2.y - s.p1.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 42 && dist > 0.1) {
          const nx = dx / dist;
          const ny = dy / dist;
          const rvx = s.p1.vx - s.p2.vx;
          const rvy = s.p1.vy - s.p2.vy;
          const rel = rvx * nx + rvy * ny;
          if (rel > 0) {
            const impulse = rel * 1.18;
            s.p2.vx += nx * impulse;
            s.p2.vy += ny * impulse;
            s.p2.va = (nx - ny) * 0.18;
            s.p1.vx -= nx * impulse * 0.42;
            s.p1.vy -= ny * impulse * 0.42;
            s.hitFlash = 10;
            setStatusText('WHIP HIT! Impact transferred.');
          }
        }
      }

      // Render wooden school desk
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0e1118';
      ctx.fillRect(0, 0, W, H);

      const deskGrad = ctx.createLinearGradient(DESK_PAD, DESK_PAD, W - DESK_PAD, H - DESK_PAD);
      deskGrad.addColorStop(0, '#7c5330');
      deskGrad.addColorStop(0.5, '#6a4424');
      deskGrad.addColorStop(1, '#58371c');
      ctx.fillStyle = deskGrad;
      ctx.beginPath();
      ctx.roundRect(DESK_PAD, DESK_PAD, W - DESK_PAD * 2, H - DESK_PAD * 2, 12);
      ctx.fill();

      // Subtle wood grain & center chalk ring
      ctx.strokeStyle = 'rgba(255,214,165,0.13)';
      ctx.lineWidth = 1;
      for (let gx = DESK_PAD + 34; gx < W - DESK_PAD; gx += 42) {
        ctx.beginPath();
        ctx.moveTo(gx, DESK_PAD);
        ctx.lineTo(gx, H - DESK_PAD);
        ctx.stroke();
      }
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(DESK_PAD + 14, H / 2);
      ctx.lineTo(W - DESK_PAD - 14, H / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 34, 0, Math.PI * 2);
      ctx.stroke();

      // Draw aim slingshot vector while dragging
      if (s.dragging && !s.p1.off) {
        const dx = s.p1.x - s.dragCur.x;
        const dy = s.p1.y - s.dragCur.y;
        ctx.strokeStyle = '#ff171d';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(s.p1.x, s.p1.y);
        ctx.lineTo(s.p1.x + dx * 1.15, s.p1.y + dy * 1.15);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (!s.p2.off) {
        drawPen(s.p2.x, s.p2.y, s.p2.angle, 82, 18, '#dc2626', '#f8fafc', 'CHUNKY');
      }
      if (!s.p1.off) {
        drawPen(s.p1.x, s.p1.y, s.p1.angle, 86, 15, '#0284c7', '#e2e8f0', 'CLASSIC');
      }

      if (s.hitFlash > 0) {
        ctx.fillStyle = `rgba(255, 190, 90, ${s.hitFlash / 24})`;
        ctx.beginPath();
        ctx.arc((s.p1.x + s.p2.x) / 2, (s.p1.y + s.p2.y) / 2, 24, 0, Math.PI * 2);
        ctx.fill();
        s.hitFlash -= 1;
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const toCanvasCoords = (clientX: number, clientY: number): Vec => {
    const c = canvasRef.current;
    if (!c) return { x: 0, y: 0 };
    const rect = c.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 400,
      y: ((clientY - rect.top) / rect.height) * 310,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = toCanvasCoords(e.clientX, e.clientY);
    const s = stateRef.current;
    if (s.p1.off) {
      resetRound();
      return;
    }
    if (Math.hypot(pt.x - s.p1.x, pt.y - s.p1.y) < 62) {
      s.dragging = true;
      s.dragCur = pt;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!stateRef.current.dragging) return;
    stateRef.current.dragCur = toCanvasCoords(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    launchShot(s.p1.x - s.dragCur.x, s.p1.y - s.dragCur.y);
  };

  return (
    <div className="pen-flick-demo" data-lenis-prevent>
      <div className="pen-flick-demo__bar">
        <span className="font-mono-meta pen-flick-demo__tag">
          Interactive Desk Sandbox · Wins {wins} · Shots {shots}
        </span>
        <div className="pen-flick-demo__controls">
          <button
            type="button"
            className="pen-flick-demo__btn"
            onClick={() => launchShot(48, -56)}
          >
            Quick Flick
          </button>
          <button
            type="button"
            className="pen-flick-demo__btn"
            onClick={resetRound}
            aria-label="Reset virtual desk"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={400}
        height={310}
        className="pen-flick-demo__canvas"
        aria-label="Interactive pen flick simulation on a wooden school desk"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      />

      <p className="pen-flick-demo__status" aria-live="polite">
        {statusText}
      </p>
    </div>
  );
}
