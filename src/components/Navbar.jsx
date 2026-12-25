import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Journey', href: '#journey' },
  { label: 'Memories', href: '#memories' },
  { label: 'Snow World', href: '#snow-world' },
  { label: 'Make a Wish', href: '#make-a-wish' },
  { label: 'Special Message', href: '#special-message' },
];

const LIGHT_COLORS = ['#E6C67A', '#C42B34', '#34D399', '#F4C2C2', '#E6C67A', '#F87171'];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, top / docHeight)) : 0;
      setScrollProgress(progress);
      setScrolled(top > 30);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalBulbs = 18;
  const litBulbs = Math.max(3, Math.round(scrollProgress * totalBulbs));

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#07130e]/85 backdrop-blur-md border-b border-[#E6C67A]/20 shadow-lg'
            : 'bg-gradient-to-b from-[#07130e]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-2 text-base font-semibold tracking-wide text-[#FFFDF7] sm:text-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B1E24]/80 border border-[#E6C67A]/40 text-sm">
              🎄
            </span>
            <span className="font-display text-[#E6C67A]">Madaniyu (Ayu)</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#F9F3E5]/85 transition-colors hover:text-[#E6C67A]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#make-a-wish"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B91C1C] px-4 py-1.5 text-xs font-semibold text-[#FFFDF7] border border-[#E6C67A]/40 shadow-md transition hover:scale-105 sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E6C67A]" />
              Wish
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C67A]/25 bg-[#0B241A]/70 text-[#FFFDF7] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Progressive Christmas Fairy Lights String */}
        <div
          aria-hidden="true"
          className="pointer-events-none flex w-full items-center justify-between overflow-hidden px-3 pb-1.5"
        >
          {Array.from({ length: totalBulbs }).map((_, idx) => {
            const isLit = idx < litBulbs;
            const color = LIGHT_COLORS[idx % LIGHT_COLORS.length];
            return (
              <div key={idx} className="flex flex-col items-center">
                <div className="h-1.5 w-[1px] bg-[#E6C67A]/30" />
                <span
                  className="h-2.5 w-2.5 rounded-full transition-all duration-500"
                  style={{
                    backgroundColor: isLit ? color : 'rgba(255,253,247,0.14)',
                    boxShadow: isLit ? `0 0 10px ${color}, 0 0 18px ${color}` : 'none',
                    opacity: isLit ? 1 : 0.4,
                  }}
                />
              </div>
            );
          })}
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass-dark mx-4 mt-2 rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#F9F3E5] transition hover:bg-[#E6C67A]/15 hover:text-[#E6C67A]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
