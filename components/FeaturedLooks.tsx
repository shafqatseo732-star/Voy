'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function FeaturedLooks() {
  const looks = [
    {
      id: 1,
      image: '/images/evening_wear.jpg',
      aspect: 'aspect-[3/4]',
      colSpan: 'col-span-1 md:col-span-1',
      title: 'Haute Couture Evening Gown'
    },
    {
      id: 2,
      image: '/images/modest_fashion.jpg',
      aspect: 'aspect-[3/4]',
      colSpan: 'col-span-1 md:col-span-1',
      title: 'Refined Modest Silk Ensemble'
    },
    {
      id: 3,
      image: '/images/elegant_dresses.jpg',
      aspect: 'aspect-[3/4]',
      colSpan: 'col-span-1 md:col-span-1',
      title: 'Embroidered Satin Silhouette'
    },
    {
      id: 4,
      image: '/images/sewing_craft.jpg',
      aspect: 'aspect-[4/3] md:aspect-[16/9]',
      colSpan: 'col-span-1 md:col-span-2',
      title: 'Artisanal Tailoring & Embroidery'
    },
    {
      id: 5,
      image: '/images/boutique_interior.jpg',
      aspect: 'aspect-[4/3] md:aspect-[3/4]',
      colSpan: 'col-span-1 md:col-span-1',
      title: 'Boutique Display & Consultation'
    }
  ];

  return (
    <section id="featured-looks" className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 pb-6 border-b border-[#E8E2D9]">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#A6947C] block mb-2">
              VOY BOUTIQUE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] tracking-wide">
              Featured Looks
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-[#6B6357] max-w-md mt-4 md:mt-0 font-normal">
            A visual showcase of timeless craftsmanship, fluid drapes, and bespoke fashion in Muharraq, Bahrain.
          </p>
        </div>

        {/* Editorial Masonry/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {looks.map((look) => (
            <div
              key={look.id}
              className={`group relative overflow-hidden bg-[#F3EFEA] border border-[#E8E2D9] ${look.colSpan}`}
            >
              <div className={`relative w-full ${look.aspect}`}>
                <Image
                  src={look.image}
                  alt={`VOY BOUTIQUE Featured Look - ${look.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1A]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" />
              </div>
            </div>
          ))}
        </div>

        {/* Editorial CTA Banner at bottom */}
        <div className="mt-16 p-8 sm:p-12 bg-[#F3EFEA] border border-[#D8CFC4] text-center max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#A6947C] block mb-2">
            Personalized Boutique Experience
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-[#1C1B1A] mb-3">
            Looking for something special?
          </h3>
          <p className="font-sans text-sm sm:text-base text-[#5A5348] font-normal mb-8 max-w-lg mx-auto">
            Visit VOY BOUTIQUE and discover our latest styles, fine fabrics, and bespoke sewing services in Muharraq.
          </p>
          <a
            href="#contact"
            id="featured-contact-btn"
            className="inline-flex items-center space-x-3 px-8 py-4 bg-[#1C1B1A] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#A6947C] transition-all duration-300"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
