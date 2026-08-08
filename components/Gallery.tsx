'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: string;
}

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: '/images/boutique_interior.jpg',
      alt: 'VOY BOUTIQUE Interior Display Muharraq Bahrain',
      title: 'Boutique Interior & Display',
      category: 'Store'
    },
    {
      id: 2,
      src: '/images/hero_banner.jpg',
      alt: 'VOY BOUTIQUE Storefront Racks',
      title: 'Fashion Showroom & Racks',
      category: 'Showroom'
    },
    {
      id: 3,
      src: '/images/evening_wear.jpg',
      alt: 'VOY BOUTIQUE Evening Gown Collection',
      title: 'Evening Gown Display',
      category: 'Evening Wear'
    },
    {
      id: 4,
      src: '/images/modest_fashion.jpg',
      alt: 'VOY BOUTIQUE Modest Fashion Ensemble',
      title: 'Modest Silk Dress',
      category: 'Modest Wear'
    },
    {
      id: 5,
      src: '/images/elegant_dresses.jpg',
      alt: 'VOY BOUTIQUE Embroidered Satin Dress',
      title: 'Embroidered Satin Detail',
      category: 'Dresses'
    },
    {
      id: 6,
      src: '/images/sewing_craft.jpg',
      alt: 'VOY BOUTIQUE Tailoring Workshop Embroidery',
      title: 'Artisanal Tailoring & Embroidery',
      category: 'Craftsmanship'
    }
  ];

  const handleNext = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev !== null && prev < galleryImages.length - 1 ? prev + 1 : 0));
    }
  }, [selectedIndex, galleryImages.length]);

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryImages.length - 1));
    }
  }, [selectedIndex, galleryImages.length]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    },
    [selectedIndex, handleNext, handlePrev]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#A6947C] block mb-3">
            PHOTO GALLERY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] tracking-wide mb-4">
            Inside VOY BOUTIQUE
          </h2>
          <div className="w-12 h-[1px] bg-[#A6947C] mx-auto mb-4" />
          <p className="font-sans text-sm sm:text-base text-[#6B6357] font-normal">
            Step into our Muharraq boutique. Explore our refined interiors, curated dresses, and bespoke craftsmanship.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => setSelectedIndex(idx)}
              className="group relative cursor-pointer aspect-[4/5] bg-[#F3EFEA] border border-[#E8E2D9] overflow-hidden shadow-xs"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#1C1B1A]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                <div className="flex justify-end">
                  <div className="p-2 bg-[#FAF8F5] text-[#1C1B1A]">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E8E2D9] block">
                    {img.category}
                  </span>
                  <h3 className="font-serif text-lg font-light text-white tracking-wide">
                    {img.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Modal Container */}
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar / Controls */}
            <div className="w-full flex items-center justify-between pb-4 text-white">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C5B39A]">
                  VOY BOUTIQUE • {galleryImages[selectedIndex].category}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-light">
                  {galleryImages[selectedIndex].title}
                </h3>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-xs text-gray-400 font-mono">
                  {selectedIndex + 1} / {galleryImages.length}
                </span>
                <button
                  onClick={() => setSelectedIndex(null)}
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-none transition-colors"
                  aria-label="Close Lightbox"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Lightbox Image View */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[75vh] border border-white/10 overflow-hidden bg-black">
              <Image
                src={galleryImages[selectedIndex].src}
                alt={galleryImages[selectedIndex].alt}
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 p-3 bg-black/60 hover:bg-white hover:text-black text-white border border-white/20 transition-all"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 p-3 bg-black/60 hover:bg-white hover:text-black text-white border border-white/20 transition-all"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
