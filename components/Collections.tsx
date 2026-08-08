'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';

interface CollectionItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
  details: string[];
}

export default function Collections() {
  const [selectedCategory, setSelectedCategory] = useState<CollectionItem | null>(null);

  const collections: CollectionItem[] = [
    {
      id: 'new-arrivals',
      name: 'New Arrivals',
      subtitle: 'Fresh seasonal arrivals & luxury releases',
      image: '/images/hero_banner.jpg',
      description: 'Discover the latest additions to VOY BOUTIQUE. Fresh silhouettes crafted with fine fabrics, fluid drapes, and modern cuts designed to enhance feminine elegance.',
      details: [
        'Curated seasonal silhouettes',
        'Lightweight silk and crepe fabrications',
        'Modern tailored cuts',
        'Available in-store at Muharraq'
      ]
    },
    {
      id: 'elegant-dresses',
      name: 'Elegant Dresses',
      subtitle: 'Refined daywear & sophisticated occasion gowns',
      image: '/images/elegant_dresses.jpg',
      description: 'Sophisticated dress cuts combining flowing lines with meticulous stitching. Perfect for formal gatherings, afternoon receptions, and special occasions.',
      details: [
        'Precision embroidery details',
        'Flattering classic silhouettes',
        'Breathable luxury textiles',
        'Custom tailoring available'
      ]
    },
    {
      id: 'evening-wear',
      name: 'Evening Wear',
      subtitle: 'Gala dresses, luxury gowns & haute couture',
      image: '/images/evening_wear.jpg',
      description: 'Statement gowns designed for memorable nights. Featuring exquisite draping, subtle metallic threads, and timeless glamor tailored to perfection.',
      details: [
        'Luxury evening silhouettes',
        'Rich textures & refined drapes',
        'Delicate handcrafted accents',
        'Exclusive boutique pieces'
      ]
    },
    {
      id: 'modest-fashion',
      name: 'Modest Fashion',
      subtitle: 'Contemporary modest silhouettes & graceful drapes',
      image: '/images/modest_fashion.jpg',
      description: 'Refined modest fashion that pairs full coverage with modern editorial sophistication. Crafted for comfort, dignity, and elevated style.',
      details: [
        'Fluid full-length silhouettes',
        'Soft neutral and earth tone palettes',
        'High-density opaque silks & chiffons',
        'Tailored modest layering'
      ]
    },
    {
      id: 'boutique-styles',
      name: 'Boutique Styles',
      subtitle: 'Bespoke sewing, tailoring & custom creation',
      image: '/images/sewing_craft.jpg',
      description: 'Bespoke tailoring and unique boutique garments stitched with traditional craftsmanship in Muharraq. Designed to fit your exact measurements and aesthetic.',
      details: [
        'Custom sewing & measurement fittings',
        'Tailored alteration service',
        'Hand-selected fabric options',
        'Personal consultation at boutique'
      ]
    }
  ];

  return (
    <section id="collections" className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#A6947C] block mb-3">
            VOY BOUTIQUE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] tracking-wide mb-4">
            Our Collections
          </h2>
          <div className="w-12 h-[1px] bg-[#A6947C] mx-auto mb-4" />
          <p className="font-sans text-sm sm:text-base text-[#6B6357] font-normal">
            Curated styles for every occasion. Experience women&apos;s fashion crafted with timeless sophistication.
          </p>
        </div>

        {/* Collections Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((item, idx) => (
            <div
              key={item.id}
              className={`group cursor-pointer bg-[#FAF8F5] border border-[#E8E2D9] overflow-hidden hover:border-[#A6947C] transition-all duration-500 shadow-xs flex flex-col justify-between ${
                idx === 0 ? 'lg:col-span-2 lg:flex-row' : ''
              }`}
              onClick={() => setSelectedCategory(item)}
            >
              {/* Card Image */}
              <div
                className={`relative overflow-hidden ${
                  idx === 0 ? 'lg:w-1/2 aspect-[4/3] lg:aspect-auto' : 'aspect-[3/4]'
                }`}
              >
                <Image
                  src={item.image}
                  alt={`VOY BOUTIQUE ${item.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1A]/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
              </div>

              {/* Card Text Footer */}
              <div
                className={`p-6 sm:p-8 flex flex-col justify-between flex-1 bg-[#FAF8F5] ${
                  idx === 0 ? 'lg:w-1/2 lg:p-10' : ''
                }`}
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C8275] block mb-2 font-medium">
                    Category • 0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl lg:text-3xl font-light text-[#1C1B1A] tracking-wide mb-2 group-hover:text-[#A6947C] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B6357] line-clamp-2 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E2D9] flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#1C1B1A] group-hover:text-[#A6947C] transition-colors">
                    Explore Details
                  </span>
                  <div className="p-2 border border-[#D8CFC4] text-[#1C1B1A] group-hover:bg-[#1C1B1A] group-hover:text-white transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Category Details Lightbox Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-[#FAF8F5] border border-[#D8CFC4] max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedCategory(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-[#FAF8F5] border border-[#D8CFC4] text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={selectedCategory.image}
                alt={selectedCategory.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              <span className="text-xs uppercase tracking-[0.25em] text-[#A6947C] block mb-1">
                VOY BOUTIQUE Collection
              </span>
              <h3 className="font-serif text-3xl font-light text-[#1C1B1A] mb-3">
                {selectedCategory.name}
              </h3>
              <p className="text-sm text-[#5A5348] mb-6 leading-relaxed">
                {selectedCategory.description}
              </p>

              <div className="mb-6 pt-4 border-t border-[#E8E2D9]">
                <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-[#1C1B1A] mb-3">
                  Highlights & Craftsmanship
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5A5348]">
                  {selectedCategory.details.map((detail, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A6947C]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inquire Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-[#E8E2D9]">
                <div>
                  <span className="text-xs text-[#6B6357] block">Boutique Location:</span>
                  <span className="text-xs font-medium text-[#1C1B1A]">425, Muharraq 495, Bahrain</span>
                </div>
                <a
                  href={`https://wa.me/97339991193?text=${encodeURIComponent(
                    `Hello VOY BOUTIQUE, I am interested in inquiring about your ${selectedCategory.name} collection.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-[#1C1B1A] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#A6947C] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
