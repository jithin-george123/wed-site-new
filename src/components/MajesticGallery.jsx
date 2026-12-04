import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { MAJESTIC_ASSETS, MAJESTIC_EASE, Reveal } from './Reveal';
import { getAssetUrl } from '../utils/assets';

export const MajesticGallery = ({ data }) => {
  const photos = data.photos || [];
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev > 0 ? prev - 1 : photos.length - 1));
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev < photos.length - 1 ? prev + 1 : 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, photos.length]);

  if (!photos.length) return null;

  return (
    <section className="relative overflow-hidden py-20 px-6 bg-c4">
      <img
        src={getAssetUrl(`${MAJESTIC_ASSETS}/texture.jpg`)}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover -scale-y-100"
      />

      <div className="relative max-w-2xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-c1 mb-3">
            {data.gallerySubtitle || 'Memories woven in light and love'}
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-c0 tracking-wide">
            {data.galleryTitle || 'Moments in Time'}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.key || idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: 0.08 * idx, ease: MAJESTIC_EASE }}
              onClick={() => setActiveIdx(idx)}
              className="group cursor-pointer border border-c9/50 p-1.5 bg-c4/70"
            >
              <div className="border border-c8 p-2.5">
                <div className="relative aspect-[3/4] overflow-hidden bg-c5">
                  <img
                    src={getAssetUrl(photo.src)}
                    alt={photo.label}
                    className="w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 flex items-end justify-end p-3">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8 rounded-full bg-c4/90 text-c0 flex items-center justify-center shadow-sm">
                      <Maximize2 size={14} />
                    </span>
                  </div>
                </div>

                <div className="pt-4 pb-2 text-center">
                  <h3 className="font-display text-lg text-c7 tracking-wide">{photo.label}</h3>
                  {photo.subtitle && (
                    <p className="font-body text-[11px] font-light tracking-[0.22em] uppercase text-c3 mt-1">
                      {photo.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <span className="mt-12 mx-auto block h-1.5 w-1.5 rotate-45 bg-c9" />
      </div>

      {/* Lightbox Modal */}
      {activeIdx !== null && photos[activeIdx] && (
        <div
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setActiveIdx(null)}
            className="fixed top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) => (prev > 0 ? prev - 1 : photos.length - 1));
            }}
            className="fixed left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) => (prev < photos.length - 1 ? prev + 1 : 0));
            }}
            className="fixed right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl max-h-[88vh] flex flex-col items-center"
          >
            <img
              src={getAssetUrl(photos[activeIdx].src)}
              alt={photos[activeIdx].label}
              className="max-w-full max-h-[75vh] object-contain border border-c9/40 shadow-2xl"
            />
            <div className="text-center mt-4 text-c6">
              <h3 className="font-display text-xl tracking-wide">{photos[activeIdx].label}</h3>
              {photos[activeIdx].subtitle && (
                <p className="font-body text-xs tracking-[0.25em] uppercase text-c9 mt-1">
                  {photos[activeIdx].subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
