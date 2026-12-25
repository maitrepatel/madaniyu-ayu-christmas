import { useEffect, useState } from 'react';
import { ArrowUp, Music, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function MusicPlayer({ isMusicPlaying, onToggleMusic }) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [volume, setVolume] = useState(0.25);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    soundEngine.setVolume(val);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C67A]/35 bg-[#0B241A]/90 text-[#E6C67A] shadow-lg backdrop-blur-md transition hover:scale-110 hover:bg-[#143D2C]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      <div className="flex items-center gap-2 rounded-full border border-[#E6C67A]/35 bg-[#0B241A]/90 px-3 py-2 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Pause Christmas music' : 'Play Christmas music'}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#B91C1C] px-3.5 py-1.5 text-xs font-semibold text-[#FFFDF7] transition hover:brightness-110"
        >
          {isMusicPlaying ? (
            <>
              <Volume2 className="h-4 w-4 text-[#E6C67A] animate-pulse" />
              <span>Music On</span>
            </>
          ) : (
            <>
              <Music className="h-4 w-4 text-[#E6C67A]" />
              <span>Play Music</span>
            </>
          )}
        </button>

        {isMusicPlaying && (
          <div className="hidden items-center gap-1.5 pr-1 sm:flex">
            {volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5 text-[#F9F3E5]/60" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#E6C67A]" />
            )}
            <input
              type="range"
              min="0"
              max="0.6"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Music volume"
              className="h-1.5 w-16 cursor-pointer accent-[#E6C67A]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
