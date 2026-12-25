import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { TIMELINE_MOMENTS } from '../data/media';

export default function FriendshipTimeline() {
  return (
    <section id="journey" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/30 bg-[#8B1E24]/30 px-4 py-1 text-xs font-semibold tracking-wider text-[#E6C67A] uppercase">
            <Heart className="h-3.5 w-3.5 fill-[#E6C67A]" />
            Our 3-Year Bond
          </span>
          <h2 className="font-display text-glow-warm mt-4 text-3xl font-bold text-[#FFFDF7] sm:text-5xl">
            Three Years, Countless Memories.
          </h2>
          <p className="mt-4 text-base text-[#F9F3E5]/85 sm:text-lg">
            From random conversations to becoming an important part of each other&apos;s lives.
          </p>
        </motion.div>

        <div className="relative mt-16">
          {/* Vertical glowing timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-0.5 bg-gradient-to-b from-[#E6C67A]/10 via-[#E6C67A]/55 to-[#8B1E24]/40 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12">
            {TIMELINE_MOMENTS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline node */}
                  <div className="absolute top-6 left-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-[#E6C67A] bg-[#0B241A] shadow-[0_0_16px_rgba(230,198,122,0.55)] md:top-1/2 md:left-1/2 md:-translate-y-1/2">
                    <Sparkles className="h-4 w-4 text-[#E6C67A]" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[46%] ${
                      isEven ? 'md:pr-6' : 'md:pl-6'
                    }`}
                  >
                    <div className="glass-christmas group overflow-hidden rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                      <span className="inline-block rounded-full bg-[#E6C67A]/15 px-3 py-1 text-xs font-semibold text-[#E6C67A]">
                        {item.tag}
                      </span>

                      <h3 className="font-display mt-3 text-xl leading-snug font-semibold text-[#FFFDF7] sm:text-2xl">
                        &ldquo;{item.quote}&rdquo;
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#F9F3E5]/80">
                        {item.caption}
                      </p>

                      <div className="mt-4 overflow-hidden rounded-2xl border border-[#E6C67A]/20 bg-black/35">
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="max-h-80 w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-[46%]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
