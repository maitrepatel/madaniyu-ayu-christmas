import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, Sparkles, ArrowDown } from 'lucide-react';
import { HERO_PHOTOS } from '../data/media';
import { soundEngine } from '../utils/sound';

export default function Hero({ onTriggerSnowBurst }) {
  const [surpriseOpen, setSurpriseOpen] = useState(false);

  const handleOpenSurprise = () => {
    soundEngine.playChime();
    onTriggerSnowBurst();
    setSurpriseOpen(true);
  };

  const handleContinueJourney = () => {
    setSurpriseOpen(false);
    const el = document.getElementById('journey');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      {/* Ambient Christmas Bokeh Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#8B1E24]/30 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#E6C67A]/15 blur-[130px]"
      />

      {/* Twinkling Golden Stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { top: '14%', left: '12%', delay: '0s' },
          { top: '22%', left: '84%', delay: '0.8s' },
          { top: '68%', left: '8%', delay: '1.4s' },
          { top: '76%', left: '88%', delay: '0.4s' },
          { top: '18%', left: '52%', delay: '1.1s' },
        ].map((star, i) => (
          <Sparkles
            key={i}
            className="animate-twinkle absolute h-5 w-5 text-[#E6C67A]/60"
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/35 bg-[#0B241A]/75 px-4 py-1.5 text-xs font-medium tracking-wider text-[#E6C67A] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Made with love across the miles
          </div>

          <h1 className="font-display text-glow-warm text-4xl leading-tight font-bold text-[#FFFDF7] sm:text-5xl lg:text-6xl">
            Merry Christmas,{' '}
            <span className="text-glow-gold block text-[#E6C67A] sm:inline">
              Madaniyu (Ayu)! 🎄❤️
            </span>
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#F9F3E5]/95 sm:text-xl">
            Three Years of Friendship, Endless Memories, Unlimited Nonsense... And A Little
            Something More.
          </p>

          <p className="font-handwritten mt-4 text-2xl text-[#F4C2C2] sm:text-3xl">
            &ldquo;Some people make life beautiful without even trying. You&apos;re one of those
            people.&rdquo;
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={handleOpenSurprise}
              className="animate-pulse-glow group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#8B1E24] via-[#B91C1C] to-[#8B1E24] px-7 py-4 text-base font-semibold text-[#FFFDF7] border border-[#E6C67A]/50 transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <Gift className="h-5 w-5 text-[#E6C67A] transition-transform group-hover:rotate-12" />
              Open Your Christmas Surprise 🎁
            </button>

            <a
              href="#journey"
              className="inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/30 bg-[#0B241A]/60 px-6 py-3.5 text-sm font-medium text-[#F9F3E5] transition hover:border-[#E6C67A] hover:text-[#E6C67A]"
            >
              Explore Our Story
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Visual: Animated Christmas Tree + Ayu's Featured Photos */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative flex flex-col items-center justify-center lg:col-span-5"
        >
          {/* Decorative Animated SVG Christmas Tree behind cards */}
          <svg
            viewBox="0 0 260 320"
            className="animate-float-slow pointer-events-none w-56 opacity-80 sm:w-64"
            aria-hidden="true"
          >
            {/* Tree Star */}
            <polygon
              points="130,12 136,28 154,28 140,38 145,55 130,45 115,55 120,38 106,28 124,28"
              fill="#E6C67A"
            />
            {/* Tree Layers */}
            <polygon points="130,40 72,125 188,125" fill="#14452F" />
            <polygon points="130,90 52,190 208,190" fill="#103826" />
            <polygon points="130,145 34,265 226,265" fill="#0B2A1C" />
            {/* Trunk */}
            <rect x="114" y="265" width="32" height="36" rx="4" fill="#5C3A21" />
            {/* Glowing Ornaments */}
            <circle cx="115" cy="105" r="5" fill="#C42B34" />
            <circle cx="148" cy="112" r="4.5" fill="#E6C67A" />
            <circle cx="96" cy="168" r="5.5" fill="#E6C67A" />
            <circle cx="135" cy="158" r="5" fill="#F4C2C2" />
            <circle cx="166" cy="174" r="5" fill="#C42B34" />
            <circle cx="76" cy="238" r="6" fill="#C42B34" />
            <circle cx="122" cy="225" r="5.5" fill="#E6C67A" />
            <circle cx="158" cy="242" r="5.5" fill="#34D399" />
            <circle cx="188" cy="250" r="5" fill="#F4C2C2" />
          </svg>

          {/* Overlapping Polaroid Cards of Ayu */}
          <div className="relative -mt-40 flex items-center justify-center gap-4 sm:-mt-44">
            <motion.div
              whileHover={{ y: -6, rotate: -2 }}
              className="glass-christmas w-40 -rotate-3 rounded-2xl p-2 shadow-2xl sm:w-48"
            >
              <img
                src={HERO_PHOTOS[0].src}
                alt={HERO_PHOTOS[0].alt}
                className="h-52 w-full rounded-xl object-cover object-top sm:h-60"
              />
              <p className="mt-2 text-center text-[11px] font-medium text-[#F9F3E5]/90">
                {HERO_PHOTOS[0].caption}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6, rotate: 2 }}
              className="glass-christmas mt-8 w-40 rotate-3 rounded-2xl p-2 shadow-2xl sm:w-48"
            >
              <img
                src={HERO_PHOTOS[1].src}
                alt={HERO_PHOTOS[1].alt}
                className="h-52 w-full rounded-xl object-cover object-top sm:h-60"
              />
              <p className="mt-2 text-center text-[11px] font-medium text-[#F9F3E5]/90">
                {HERO_PHOTOS[1].caption}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Gift Surprise Modal */}
      <AnimatePresence>
        {surpriseOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSurpriseOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.75, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-christmas relative max-w-md rounded-3xl p-7 text-center sm:p-9"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#8B1E24] to-[#C42B34] border border-[#E6C67A]/50 shadow-lg">
                <Heart className="h-8 w-8 fill-[#E6C67A] text-[#E6C67A] animate-pulse" />
              </div>

              <h2 className="font-display text-2xl font-bold text-[#E6C67A] sm:text-3xl">
                Surprise, Madaniyu (Ayu)! 🎄✨
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#FFFDF7]/90">
                Even though miles separate us this Christmas, every single memory, laugh, and
                late-night call we&apos;ve shared over the last three years is wrapped right here
                for you.
              </p>

              <p className="font-handwritten mt-3 text-2xl text-[#F4C2C2]">
                Scroll down—your Christmas journey awaits! ❤️
              </p>

              <button
                type="button"
                onClick={handleContinueJourney}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E6C67A] to-[#C59B38] px-6 py-3 text-sm font-bold text-[#07130e] shadow-lg transition hover:brightness-110"
              >
                Begin Our Journey ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
