import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const PARAGRAPHS = [
  'Three years ago, I never imagined that one person could become such a beautiful part of my everyday life.',
  'From random conversations to endless laughter, from silly arguments to unforgettable memories, you have become someone genuinely special to me.',
  'I may tease you, irritate you and make you laugh, but somewhere between all these little moments, you became one of my favourite people.',
  "I don't know what the future holds, but I hope we never lose this beautiful bond.",
  'Thank you for being you, Ayu. ❤️',
];

export default function SpecialMessage() {
  return (
    <section
      id="special-message"
      className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Warm Burgundy Romantic Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B1E24]/25 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="glass-christmas relative rounded-3xl bg-gradient-to-b from-[#2b0910]/70 to-[#091812]/85 p-8 text-center sm:p-12"
        >
          {/* Floating Soft Hearts */}
          <Heart
            aria-hidden="true"
            className="animate-float-slow absolute top-6 left-6 h-5 w-5 fill-[#F4C2C2]/30 text-[#F4C2C2]/50"
          />
          <Sparkles
            aria-hidden="true"
            className="animate-twinkle absolute top-6 right-6 h-5 w-5 text-[#E6C67A]/60"
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4C2C2]/30 bg-[#4A0E17]/60 px-4 py-1 text-xs font-semibold tracking-wider text-[#F4C2C2] uppercase">
            From My Heart
          </span>

          <h2 className="font-display text-glow-gold mt-5 text-3xl font-bold text-[#E6C67A] sm:text-4xl">
            Something I&apos;ve Never Properly Said...
          </h2>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-[#FFFDF7]/90 sm:text-lg">
            {PARAGRAPHS.map((text, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className={
                  idx === PARAGRAPHS.length - 1
                    ? 'font-handwritten pt-2 text-3xl text-[#F4C2C2] sm:text-4xl'
                    : ''
                }
              >
                {text}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
