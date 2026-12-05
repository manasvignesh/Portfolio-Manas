import { useEffect, useRef } from 'react';

interface RainCanvasProps {
  active?: boolean;
  intense?: boolean;
  className?: string;
}

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

export function RainCanvas({ active = true, intense = false, className = '' }: RainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intenseRef = useRef(intense);
  intenseRef.current = intense;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    const drops: Drop[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      drops.length = 0;
      const count = Math.min(72, Math.max(28, Math.floor((rect.width * rect.height) / 3600)));
      for (let i = 0; i < count; i++) {
        drops.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          len: 10 + Math.random() * 18,
          speed: 2.2 + Math.random() * 3.4,
          alpha: 0.14 + Math.random() * 0.28,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const draw = () => {
      rafId = window.requestAnimationFrame(draw);
      if (!active || !isVisible) return;

      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';

      for (const d of drops) {
        const boost = intenseRef.current ? 1.45 : 1;
        ctx.strokeStyle = `rgba(176, 212, 245, ${Math.min(0.65, d.alpha * boost)})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 1.5, d.y + d.len * (intenseRef.current ? 1.15 : 1));
        ctx.stroke();

        d.y += d.speed * (intenseRef.current ? 1.25 : 1);
        d.x -= 0.22;
        if (d.y > rect.height + 20) {
          d.y = -d.len - Math.random() * 40;
          d.x = Math.random() * (rect.width + 20);
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [active]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
