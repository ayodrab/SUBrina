import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import sawmod01 from '../assets/images/SAWMOD_01.webp';
import sawmod02 from '../assets/images/SAWMOD_02.webp';
import sawmod03 from '../assets/images/SAWMOD_03.webp';
import sawmod04 from '../assets/images/SAWMOD_04.webp';
import hornerSub01 from '../assets/images/HORNER_SUB_01.png';
import hornerSub02 from '../assets/images/HORNER_SUB_02.png';

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
}

const PHOTOS: GalleryPhoto[] = [
  { id: 'sawmod-01', src: sawmod01, title: 'SAWMOD Horn Flare' },
  { id: 'sawmod-02', src: sawmod02, title: 'Midrange Entry Ports' },
  { id: 'sawmod-03', src: sawmod03, title: 'Horn Throat & Chamber' },
  { id: 'sawmod-04', src: sawmod04, title: 'Workshop Bench Assembly' },
  { id: 'horner-01', src: hornerSub01, title: 'Subwoofer Enclosure Build' },
  { id: 'horner-02', src: hornerSub02, title: 'Internal Matrix Bracing' },
];

export const BuildGallery: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activePhoto = selectedIndex !== null ? PHOTOS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % PHOTOS.length : 0));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + PHOTOS.length) % PHOTOS.length : 0
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <div className="mt-10 pt-8 border-t border-white/[0.08]">
      <div className="mb-5 text-left flex items-baseline justify-between gap-2">
        <h4
          className="text-base sm:text-lg font-bold tracking-tight text-[#FAFAFA]"
          style={{ fontFamily: 'var(--display)' }}
        >
          More images of what we’ll build
        </h4>
        <span className="text-xs font-mono text-[#726C84]">6 workshop photos</span>
      </div>

      {/* Clean 6-Photo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {PHOTOS.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group cursor-pointer aspect-square rounded-xl overflow-hidden bg-[#09080E] border border-white/[0.08] hover:border-[#A78BFA]/60 transition-colors duration-200"
            aria-label={`View ${photo.title}`}
          >
            <img
              src={photo.src}
              alt={photo.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* Clean Lightbox */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-3 gap-3 text-[#FAFAFA]">
              <span className="text-xs font-mono text-[#A8A2B8]">
                {selectedIndex + 1} / {PHOTOS.length} · {activePhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="w-11 h-11 rounded-lg bg-white/[0.06] border border-white/[0.12] hover:bg-white/[0.14] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full bg-[#09080E] rounded-2xl overflow-hidden border border-white/[0.12] flex items-center justify-center max-h-[75vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full h-auto max-h-[75vh] object-contain select-none"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((selectedIndex - 1 + PHOTOS.length) % PHOTOS.length);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 border border-white/[0.14] hover:bg-[#8B5CF6] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((selectedIndex + 1) % PHOTOS.length);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/70 border border-white/[0.14] hover:bg-[#8B5CF6] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
