import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CloudSnow, RotateCcw, Snowflake, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function SnowWorld({ onTriggerSnowBurst }) {
  const canvasRef = useRef(null);
  const burstRef = useRef([]);
  const [snowLevel, setSnowLevel] = useState(1);
  const [snowPileHeight, setSnowPileHeight] = useState(26);
  const [cloudPulse, setCloudPulse] = useState(false);

  const handleMakeItSnow = () => {
    soundEngine.playSparkle();
    onTriggerSnowBurst();
    setCloudPulse(true);
    setTimeout(() => setCloudPulse(false), 550);

    setSnowLevel((prev) => Math.min(5, prev + 1));
    setSnowPileHeight((prev) => Math.min(92, prev + 14));

    const canvas = canvasRef.current;
    if (canvas) {
      const w = canvas.width;
      const cloudY = 95;
      for (let i = 0; i < 65; i++) {
        burstRef.current.push({
          x: w * (0.25 + Math.random() * 0.5),
          y: cloudY + Math.random() * 20,
          vx: (Math.random() - 0.5) * 3.8,
          vy: 1.5 + Math.random() * 3.5,
          r: 2 + Math.random() * 4,
          alpha: 1,
        });
      }
    }
  };

  const handleReset = () => {
    setSnowLevel(1);
    setSnowPileHeight(26);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    const updateSize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    const totalFlakes = 38 + snowLevel * 34;
    const flakes = Array.from({ length: totalFlakes }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.4 + Math.random() * 3.6,
      speedY: 0.7 + Math.random() * (1.2 + snowLevel * 0.45),
      speedX: (Math.random() - 0.5) * (0.6 + snowLevel * 0.25),
      opacity: 0.4 + Math.random() * 0.6,
      sway: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.sway += 0.025;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.sway) * 0.5;

        if (f.y > h) {
          f.y = 75 + Math.random() * 25;
          f.x = w * (0.15 + Math.random() * 0.7);
        }
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 253, 247, ${f.opacity})`;
        ctx.fill();
      }

      const bursts = burstRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.05;
        b.alpha -= 0.012;
        if (b.alpha <= 0 || b.y > h) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 244, 255, ${b.alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', updateSize);
    };
  }, [snowLevel]);

  return (
    <section id="snow-world" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/30 bg-[#0B241A]/80 px-4 py-1 text-xs font-semibold tracking-wider text-[#E6C67A] uppercase">
            <Snowflake className="h-3.5 w-3.5" />
            Interactive Winter Wonderland
          </span>
          <h2 className="font-display text-glow-warm mt-4 text-3xl font-bold text-[#FFFDF7] sm:text-5xl">
            Let&apos;s Make It Snow, Ayu! ❄️
          </h2>
          <p className="mt-4 text-base text-[#F9F3E5]/85 sm:text-lg">
            Tap the magical snow cloud or press the button below to create your own winter storm.
          </p>
        </motion.div>

        {/* Interactive Snow Stage */}
        <div className="glass-christmas relative mt-12 h-[470px] overflow-hidden rounded-3xl bg-gradient-to-b from-[#0a1d2e] via-[#0e2a38] to-[#081b15] sm:h-[520px]">
          {/* Dedicated Snow Canvas */}
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

          {/* Glowing Winter Stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Sparkles className="animate-twinkle absolute top-8 left-8 h-5 w-5 text-[#E6C67A]/60" />
            <Sparkles className="animate-twinkle absolute top-14 right-10 h-4 w-4 text-[#FFFDF7]/60" />
            <Sparkles className="animate-twinkle absolute top-28 left-1/4 h-4 w-4 text-[#E6C67A]/50" />
          </div>

          {/* Clickable Magical Snow Cloud */}
          <div className="relative z-20 flex flex-col items-center pt-8">
            <motion.button
              type="button"
              onClick={handleMakeItSnow}
              animate={
                cloudPulse
                  ? { scale: [1, 1.09, 0.98, 1], y: [0, -6, 0] }
                  : { y: [0, -6, 0] }
              }
              transition={
                cloudPulse
                  ? { duration: 0.45 }
                  : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              }
              aria-label="Click magical cloud to make it snow"
              className="group relative cursor-pointer focus:outline-none"
            >
              <div className="relative flex items-center justify-center">
                {/* Soft Cloud Glow */}
                <div className="absolute -inset-4 rounded-full bg-sky-200/20 blur-2xl transition group-hover:bg-sky-200/35" />
                {/* Layered Fluffy Cloud */}
                <div className="relative h-20 w-52 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#DCE8F2] shadow-[0_12px_35px_rgba(186,230,253,0.45)] sm:h-24 sm:w-64">
                  <div className="absolute -top-8 left-8 h-20 w-20 rounded-full bg-gradient-to-b from-white to-[#E6F0F8]" />
                  <div className="absolute -top-11 left-20 h-24 w-24 rounded-full bg-gradient-to-b from-white to-[#E6F0F8] sm:left-24" />
                  <div className="absolute -top-6 right-7 h-16 w-16 rounded-full bg-gradient-to-b from-white to-[#E6F0F8]" />
                  <div className="relative z-10 flex h-full items-center justify-center gap-2 text-xs font-bold tracking-wide text-[#0f293a] sm:text-sm">
                    <CloudSnow className="h-5 w-5 text-sky-600" />
                    Tap Cloud for Snow!
                  </div>
                </div>
              </div>
            </motion.button>

            {/* Controls & Intensity Pill */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 px-4">
              <button
                type="button"
                onClick={handleMakeItSnow}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E6C67A] to-[#C59B38] px-6 py-3 text-sm font-bold text-[#07130e] shadow-lg transition hover:scale-105 active:scale-95"
              >
                <Snowflake className="h-4 w-4" />
                Make It Snow! ❄️
              </button>

              {snowLevel > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-4 py-3 text-xs font-semibold text-[#FFFDF7] backdrop-blur-sm transition hover:bg-black/55"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Calm Snow
                </button>
              )}
            </div>

            <p className="mt-3 rounded-full bg-black/30 px-3.5 py-1 text-xs font-medium text-[#E6C67A] backdrop-blur-sm">
              Snow Intensity: Level {snowLevel}/5{' '}
              {snowLevel === 5 ? '• Winter Wonderland Max! ❄️✨' : ''}
            </p>
          </div>

          {/* Snow-Covered Pine Trees & Glowing Winter Lights */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 flex items-end justify-between px-4 sm:px-10">
            {[1, 2, 3, 4].map((tree) => (
              <svg
                key={tree}
                viewBox="0 0 120 150"
                className={`h-28 w-24 sm:h-36 sm:w-28 ${tree % 2 === 0 ? 'opacity-90' : 'opacity-75'}`}
              >
                <polygon points="60,10 22,70 98,70" fill="#123C29" />
                <polygon points="60,42 14,108 106,108" fill="#0E3020" />
                <polygon points="60,78 6,142 114,142" fill="#0A2418" />
                {/* Snow caps on tree */}
                <polygon points="60,10 42,38 78,38" fill="#F4F9FF" opacity="0.9" />
                <polygon points="60,42 40,66 80,66" fill="#F4F9FF" opacity="0.8" />
                {/* Warm winter light */}
                <circle cx="46" cy="95" r="3" fill="#E6C67A" />
                <circle cx="72" cy="118" r="3" fill="#F4C2C2" />
              </svg>
            ))}
          </div>

          {/* Gradually Accumulating Snowy Landscape */}
          <motion.div
            animate={{ height: snowPileHeight }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 rounded-t-[100%] bg-gradient-to-b from-[#FFFFFF] via-[#E8F3FC] to-[#CFE3F5] shadow-[0_-8px_30px_rgba(255,255,255,0.35)]"
          />
        </div>
      </div>
    </section>
  );
}
