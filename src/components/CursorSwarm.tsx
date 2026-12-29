import React, { useEffect, useRef } from 'react';

interface SwarmNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

export const CursorSwarm: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999, active: false };
    const palette = ['#185adb', '#dc3545', '#142e58'];
    const nodes: SwarmNode[] = Array.from({ length: 26 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: i % 3 === 0 ? 2.5 : 1.8,
      color: palette[i % palette.length],
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onClick = (e: MouseEvent) => {
      for (const n of nodes) {
        const dx = n.x - e.clientX;
        const dy = n.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 1) {
          n.vx += (dx / dist) * 2.4;
          n.vy += (dy / dist) * 2.4;
        }
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 200 && dist > 28) {
            n.vx += (dx / dist) * 0.04;
            n.vy += (dy / dist) * 0.04;
          }
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = n.color;
            ctx.globalAlpha = (1 - dist / 145) * 0.24;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        n.x += n.vx;
        n.y += n.vy;
        n.vx *= 0.985;
        n.vy *= 0.985;

        if (Math.abs(n.vx) < 0.15) n.vx += (Math.random() - 0.5) * 0.04;
        if (Math.abs(n.vy) < 0.15) n.vy += (Math.random() - 0.5) * 0.04;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = '#6d95d9';
            ctx.globalAlpha = (1 - d / 110) * 0.14;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        ctx.globalAlpha = 0.55;
        ctx.fillStyle = n.color;
        ctx.fillRect(n.x - n.size / 2, n.y - n.size / 2, n.size, n.size);
      }

      rafId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-swarm-canvas" aria-hidden="true" />;
};
