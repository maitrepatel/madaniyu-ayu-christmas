import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { sendChristmasWish } from '../config/email';

export default function ChristmasWish({ onTriggerSnowBurst }) {
  const [wish, setWish] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const lastSubmittedWishRef = useRef('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;

    const trimmedWish = wish.trim();
    if (!trimmedWish) {
      setStatus('error');
      setErrorMessage('Please write your Christmas wish first, Ayu! ❤️');
      return;
    }

    if (lastSubmittedWishRef.current === trimmedWish) {
      setStatus('error');
      setErrorMessage('This exact wish was already sent! Write a new wish if you want to send another. ❤️');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      await sendChristmasWish(trimmedWish);
      lastSubmittedWishRef.current = trimmedWish;
      setStatus('success');
      setWish('');
      soundEngine.playChime();
      onTriggerSnowBurst();
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err?.text ||
          err?.message ||
          'Something went wrong while sending your wish. Please check your connection and try again.'
      );
    }
  };

  return (
    <section id="make-a-wish" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/30 bg-[#8B1E24]/30 px-4 py-1 text-xs font-semibold tracking-wider text-[#E6C67A] uppercase">
            <Mail className="h-3.5 w-3.5" />
            Santa Express • Long-Distance Wish
          </span>

          <h2 className="font-display text-glow-warm mt-4 text-3xl font-bold text-[#FFFDF7] sm:text-5xl">
            What Are You Craving Right Now, Ayu? ❤️
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#F9F3E5]/85 sm:text-lg">
            It&apos;s Christmas! Today, you can ask for anything. Tell me what your heart wants or
            what you&apos;re craving right now. Even from a distance, let me try to make your wish
            come true.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-christmas relative mt-10 overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          {/* Decorative Christmas Letter Header */}
          <div className="mb-6 flex items-center justify-between border-b border-[#E6C67A]/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B1E24] to-[#B91C1C] border border-[#E6C67A]/40 text-xl shadow-md">
                💌
              </div>
              <div>
                <p className="font-display text-base font-semibold text-[#E6C67A] sm:text-lg">
                  A Christmas Letter from Madaniyu (Ayu)
                </p>
                <p className="text-xs text-[#F9F3E5]/65">
                  Delivered straight to my inbox ✨
                </p>
              </div>
            </div>
            <Sparkles className="hidden h-5 w-5 text-[#E6C67A]/70 sm:block" />
          </div>

          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border border-emerald-400/35 bg-emerald-950/40 p-6 text-center sm:p-8"
            >
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
              <h3 className="font-display mt-4 text-2xl font-bold text-[#E6C67A] sm:text-3xl">
                Your wish has reached me! ❤️🎅
              </h3>
              <p className="mt-3 text-base text-[#FFFDF7]/95 sm:text-lg">
                Now let me see what I can do to make it happen!
              </p>
              <p className="font-handwritten mt-3 text-2xl text-[#F4C2C2]">
                Distance can&apos;t stop me from sending you a little happiness.
              </p>

              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/40 bg-[#0B241A]/80 px-5 py-2.5 text-xs font-semibold text-[#E6C67A] transition hover:bg-[#143D2C]"
              >
                Write Another Wish ✨
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="ayu-wish-textarea" className="sr-only">
                  Your Christmas Wish
                </label>
                <textarea
                  id="ayu-wish-textarea"
                  rows={6}
                  value={wish}
                  onChange={(e) => {
                    setWish(e.target.value);
                    if (status === 'error') {
                      setStatus('idle');
                      setErrorMessage('');
                    }
                  }}
                  disabled={status === 'loading'}
                  placeholder="Tell me, Ayu... What are you craving right now? Anything you wish for, something you want to eat, something you need, or simply something that would make you happy. Today, you can ask for anything... ❤️"
                  className="w-full resize-y rounded-2xl border border-[#E6C67A]/35 bg-[#07130e]/75 p-4 text-base leading-relaxed text-[#FFFDF7] placeholder-[#F9F3E5]/45 shadow-inner transition focus:border-[#E6C67A] focus:ring-2 focus:ring-[#E6C67A]/30 focus:outline-none sm:p-5"
                />
              </div>

              {status === 'error' && errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/50 p-3.5 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="animate-pulse-glow inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B1E24] via-[#B91C1C] to-[#8B1E24] px-8 py-4 text-base font-bold text-[#FFFDF7] border border-[#E6C67A]/50 shadow-xl transition hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin text-[#E6C67A]" />
                      Sending Your Wish...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#E6C67A]" />
                      Make a Wish ✨
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
