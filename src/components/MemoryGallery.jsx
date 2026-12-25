import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Pause, Play, X, Sparkles } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/media';

const CATEGORIES = ['All', 'Ayu', 'Us', 'Video Calls', 'Moments'];

export default function MemoryGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isSlideshow, setIsSlideshow] = useState(false);

  const filteredPhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  const openLightbox = (idx, startSlideshow = false) => {
    setLightboxIndex(idx);
    setIsSlideshow(startSlideshow);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setIsSlideshow(false);
  };

  const goNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredPhotos.length
    );
  };

  const goPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  useEffect(() => {
    if (!isSlideshow || lightboxIndex === null) return;
    const timer = setInterval(() => {
      setLightboxIndex((prev) =>
        prev === null ? 0 : (prev + 1) % filteredPhotos.length
      );
    }, 3500);
    return () => clearInterval(timer);
  }, [isSlideshow, lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="memories" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/30 bg-[#0B241A]/80 px-4 py-1 text-xs font-semibold tracking-wider text-[#E6C67A] uppercase">
            <Camera className="h-3.5 w-3.5" />
            Our Digital Album
          </span>
          <h2 className="font-display text-glow-warm mt-4 text-3xl font-bold text-[#FFFDF7] sm:text-5xl">
            Memories With Madaniyu (Ayu) 📸
          </h2>
          <p className="mt-4 text-base text-[#F9F3E5]/85 sm:text-lg">
            Every smile, every silly video call, and every little moment worth keeping forever.
          </p>
        </motion.div>

        {/* Filter & Slideshow Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-[#E6C67A] to-[#C59B38] text-[#07130e] shadow-md'
                    : 'border border-[#E6C67A]/25 bg-[#0B241A]/70 text-[#F9F3E5]/85 hover:border-[#E6C67A]/60'
                }`}
              >
                {cat}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => openLightbox(0, true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#E6C67A]/45 bg-gradient-to-r from-[#8B1E24] to-[#B91C1C] px-5 py-2 text-xs font-semibold text-[#FFFDF7] shadow-lg transition hover:scale-105 sm:text-sm"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Cinematic Slideshow
          </button>
        </div>

        {/* Masonry Gallery (preserves natural aspect ratios without cropping faces) */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45 }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => openLightbox(idx, false)}
                className="glass-christmas group block w-full overflow-hidden rounded-3xl p-2.5 text-left transition duration-300 hover:-translate-y-1 hover:border-[#E6C67A]/50"
              >
                <div className="relative overflow-hidden rounded-2xl bg-black/30">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] ${
                      photo.rotate180 ? 'rotate-180' : ''
                    }`}
                  />
                  {photo.featured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#07130e]/80 px-2.5 py-1 text-[11px] font-semibold text-[#E6C67A] backdrop-blur-sm">
                      <Sparkles className="h-3 w-3" />
                      Favourite
                    </span>
                  )}
                </div>
                <p className="px-2 pt-3 pb-1.5 text-sm font-medium text-[#F9F3E5]/90">
                  {photo.caption}
                </p>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox / Slideshow Viewer */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div
              className="mb-4 flex w-full max-w-5xl items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs font-medium text-[#E6C67A] sm:text-sm">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsSlideshow((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C67A]/35 bg-[#0B241A]/80 px-3.5 py-1.5 text-xs font-semibold text-[#FFFDF7] transition hover:border-[#E6C67A]"
                >
                  {isSlideshow ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#E6C67A]" />
                      Pause Slideshow
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#E6C67A]" />
                      Play Slideshow
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Container */}
            <div
              className="relative flex max-h-[75vh] w-full max-w-5xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C67A]/30 bg-black/60 text-white transition hover:bg-[#8B1E24]"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.img
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={activePhoto.src}
                alt={activePhoto.alt}
                className={`max-h-[74vh] max-w-full rounded-2xl object-contain shadow-2xl ${
                  activePhoto.rotate180 ? 'rotate-180' : ''
                }`}
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C67A]/30 bg-black/60 text-white transition hover:bg-[#8B1E24]"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Caption */}
            <p
              className="mt-4 max-w-2xl text-center text-sm font-medium text-[#F9F3E5] sm:text-base"
              onClick={(e) => e.stopPropagation()}
            >
              {activePhoto.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
