import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function ChristmasGift({ onTriggerSnowBurst }) {
  const [opened, setOpened] = useState(false);

  const handleOpenGift = () => {
    if (!opened) {
      soundEngine.playChime();
      onTriggerSnowBurst();
      setOpened(true);
    }
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/30 bg-[#0B241A]/80 px-4 py-1 text-xs font-semibold tracking-wider text-[#E6C67A] uppercase">
            <Gift className="h-3.5 w-3.5" />
            Special Gift Box
          </span>
          <h2 className="font-display text-glow-warm mt-4 text-3xl font-bold text-[#FFFDF7] sm:text-5xl">
            One Little Surprise for You, Ayu!
          </h2>
        </motion.div>

        <div className="mt-12 flex flex-col items-center justify-center">
          {!opened ? (
            <motion.button
              type="button"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.06, rotate: [-1, 1, -1, 0] }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open your Christmas gift"
              className="group relative cursor-pointer focus:outline-none"
            >
              <div className="absolute -inset-6 rounded-full bg-[#E6C67A]/20 blur-2xl transition group-hover:bg-[#E6C67A]/35" />

              {/* Wrapped Gift Box */}
              <div className="relative flex flex-col items-center">
                {/* Bow */}
                <div className="z-10 -mb-2 flex items-center justify-center">
                  <div className="h-7 w-9 -rotate-12 rounded-full border-4 border-[#E6C67A] bg-[#C59B38]/30" />
                  <div className="h-5 w-5 rounded-full bg-[#E6C67A] shadow-md" />
                  <div className="h-7 w-9 rotate-12 rounded-full border-4 border-[#E6C67A] bg-[#C59B38]/30" />
                </div>

                {/* Lid */}
                <div className="relative z-10 h-9 w-52 rounded-xl border border-[#E6C67A]/60 bg-gradient-to-r from-[#8B1E24] via-[#B91C1C] to-[#8B1E24] shadow-lg sm:w-60">
                  <div className="mx-auto h-full w-8 bg-gradient-to-b from-[#E6C67A] to-[#C59B38]" />
                </div>

                {/* Box Body */}
                <div className="relative flex h-40 w-48 items-center justify-center rounded-b-2xl border border-[#E6C67A]/40 bg-gradient-to-b from-[#74161C] to-[#4A0E17] shadow-2xl sm:h-44 sm:w-56">
                  <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-b from-[#E6C67A] to-[#C59B38]" />
                  <span className="relative z-10 rounded-full bg-[#07130e]/85 px-4 py-1.5 text-xs font-bold tracking-wide text-[#E6C67A] shadow-md backdrop-blur-sm">
                    Tap to Unwrap 🎁
                  </span>
                </div>
              </div>
            </motion.button>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="glass-christmas relative max-w-xl rounded-3xl p-8 text-center sm:p-10"
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#8B1E24] to-[#C42B34] border border-[#E6C67A]/60 shadow-[0_0_25px_rgba(230,198,122,0.5)]"
                >
                  <Heart className="h-8 w-8 fill-[#E6C67A] text-[#E6C67A]" />
                </motion.div>

                <p className="font-display text-xl leading-relaxed font-medium text-[#FFFDF7] sm:text-2xl">
                  &ldquo;Some gifts cannot be wrapped in boxes. Some people themselves become the
                  most beautiful gift in our lives. You&apos;re one of those people.&rdquo;
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E6C67A]">
                  <Sparkles className="h-4 w-4" />
                  Happy Christmas, Madaniyu (Ayu)! ❤️
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
