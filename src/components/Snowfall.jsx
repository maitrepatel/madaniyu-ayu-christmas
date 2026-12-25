import { useEffect, useRef } from 'react';

export default function Snowfall({ burstKey = 0, intensity = 1 }) {
  const canvasRef = useRef(null);
  const burstParticlesRef = useRef([]);

  useEffect(() => {
    if (burstKey > 0) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (let i = 0; i < 85; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 4.5;
        burstParticlesRef.current.push({
          x: w * (0.25 + Math.random() * 0.5),
          y: h * (0.25 + Math.random() * 0.35),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          r: 2 + Math.random() * 3.5,
          alpha: 1,
          gold: Math.random() > 0.65,
        });
      }
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const baseCount = isMobile ? 45 : 95;
    const count = Math.min(180, Math.round(baseCount * intensity));

    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 3.2,
      speedY: 0.45 + Math.random() * 1.4,
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: 0.25 + Math.random() * 0.65,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.01 + Math.random() * 0.025,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.wobble += f.wobbleSpeed;
        f.y += f.speedY * (0.85 + intensity * 0.15);
        f.x += f.speedX + Math.sin(f.wobble) * 0.35;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 253, 247, ${f.opacity})`;
        ctx.fill();
      }

      // Render burst particles
      const bursts = burstParticlesRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= 0.012;

        if (p.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(230, 198, 122, ${p.alpha})`
          : `rgba(255, 253, 247, ${p.alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
