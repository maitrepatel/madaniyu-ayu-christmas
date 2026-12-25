import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function FinalSection({ onTriggerSnowBurst }) {
  const [hugSent, setHugSent] = useState(false);

  const handleSendHug = () => {
    soundEngine.playSparkle();
    onTriggerSnowBurst();
    setHugSent(true);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#E6C67A]/20 bg-gradient-to-b from-transparent via-[#16080d]/85 to-[#060e0a] pt-20 pb-14 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-glow-gold text-3xl font-bold text-[#E6C67A] sm:text-5xl">
            One Last Thing, Madaniyu (Ayu)... ❤️
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#F9F3E5]/90 sm:text-lg">
            <p>Thank you for making these three years so special.</p>
            <p className="font-semibold text-[#FFFDF7]">Merry Christmas!</p>
            <p>Stay happy, keep smiling and never stop being your crazy self.</p>
            <p>
              Even though distance keeps us apart, I hope this little website makes you feel a
              little closer to me.
            </p>
            <p className="font-handwritten text-2xl text-[#F4C2C2] sm:text-3xl">
              Sending you the biggest virtual Christmas hug! 🫂❤️
            </p>
          </div>

          <div className="mt-9 flex flex-col items-center">
            <button
              type="button"
              onClick={handleSendHug}
              className="animate-pulse-glow inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#8B1E24] via-[#B91C1C] to-[#8B1E24] px-8 py-4 text-base font-bold text-[#FFFDF7] border border-[#E6C67A]/50 shadow-xl transition hover:scale-105 active:scale-95"
            >
              Send Me a Virtual Hug 🫂
            </button>

            <AnimatePresence>
              {hugSent && (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="mt-6 flex flex-col items-center gap-2 rounded-2xl border border-[#E6C67A]/35 bg-[#0B241A]/80 px-6 py-4 backdrop-blur-md"
                >
                  <motion.div
                    animate={{ scale: [1, 1.25, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="flex items-center gap-2"
                  >
                    <Heart className="h-7 w-7 fill-[#C42B34] text-[#F4C2C2]" />
                    <Sparkles className="h-5 w-5 text-[#E6C67A]" />
                  </motion.div>
                  <p className="font-display text-lg font-bold text-[#E6C67A]">
                    Hug successfully delivered! ❤️
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Closing Signature */}
        <div className="mt-16 border-t border-[#E6C67A]/15 pt-8">
          <p className="font-display text-base text-[#F9F3E5]/90 sm:text-lg">
            Three Years of Friendship. Countless Memories. A Thousand Smiles. And One Very Special
            Person – <span className="font-semibold text-[#E6C67A]">Madaniyu (Ayu)</span>. ❤️
          </p>
          <p className="font-handwritten mt-2 text-2xl text-[#F4C2C2]">
            Merry Christmas, Ayu! 🎄❄️
          </p>
        </div>
      </div>
    </footer>
  );
}
