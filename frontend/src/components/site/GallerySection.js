import React, { useState } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function GallerySection({ shopImages = [] }) {
  const [lightbox, setLightbox] = useState(null); // index of open image

  if (shopImages.length === 0) return null;

  const prev = () => setLightbox((i) => (i > 0 ? i - 1 : shopImages.length - 1));
  const next = () => setLightbox((i) => (i < shopImages.length - 1 ? i + 1 : 0));

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'Escape') setLightbox(null);
  };

  return (
    <section className="py-14 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl font-bold text-stone-800 mb-1">Our Gallery</h2>
          <p className="text-stone-400 text-sm">A glimpse of our place & dishes</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {shopImages.map((url, i) => (
            <div
              key={i}
              onClick={() => setLightbox(i)}
              className="rounded-2xl overflow-hidden aspect-square cursor-pointer hover:opacity-90 hover:shadow-xl transition-all duration-200 shadow-md"
            >
              <img src={url} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl z-10"
          >
            <FiX />
          </button>

          {shopImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-4 text-white/70 hover:text-white p-2 rounded-full bg-black/40 hover:bg-black/60 transition-colors z-10"
              >
                <FiChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-4 text-white/70 hover:text-white p-2 rounded-full bg-black/40 hover:bg-black/60 transition-colors z-10"
              >
                <FiChevronRight size={24} />
              </button>
            </>
          )}

          <img
            src={shopImages[lightbox]}
            alt={`Gallery ${lightbox + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] rounded-2xl object-contain shadow-2xl"
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm">
            {lightbox + 1} / {shopImages.length}
          </div>
        </div>
      )}
    </section>
  );
}
