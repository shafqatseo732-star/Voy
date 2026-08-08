'use client';

import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#FAF8F5]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_banner.jpg"
          alt="VOY BOUTIQUE Luxury Women's Fashion Muharraq Bahrain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85 scale-102 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        {/* Editorial Gradient Overlays for perfect legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/90 via-[#FAF8F5]/65 to-transparent md:w-3/4 lg:w-2/3" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-transparent to-[#FAF8F5]/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl text-left pt-8 sm:pt-0">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#FAF8F5]/90 backdrop-blur-xs border border-[#D8CFC4] text-[11px] uppercase tracking-[0.25em] font-medium text-[#6B6357] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A6947C]" />
            <span>Muharraq 495 • Bahrain</span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.12em] font-light text-[#1C1B1A] leading-[1.05] uppercase mb-4">
            VOY <br />
            <span className="font-serif italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl lowercase font-normal tracking-normal text-[#4A443C] block -mt-2 sm:-mt-4">
              boutique
            </span>
          </h1>

          {/* Tagline */}
          <p className="font-serif text-2xl sm:text-3xl lg:text-4xl italic text-[#2D2A26] font-light tracking-wide mb-6">
            &ldquo;Elegance, Designed for You&rdquo;
          </p>

          {/* Supporting Text */}
          <p className="font-sans text-sm sm:text-base text-[#4A463F] leading-relaxed max-w-lg mb-8 font-normal">
            Discover refined women&apos;s fashion and beautifully crafted boutique pieces in the heart of Muharraq, Bahrain. Experience timeless elegance tailored with meticulous attention to detail.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <a
              href="#collections"
              id="hero-explore-btn"
              className="inline-flex items-center justify-center space-x-3 px-8 py-4 bg-[#1C1B1A] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#A6947C] transition-all duration-300 shadow-sm"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#visit-us"
              id="hero-visit-btn"
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 border border-[#1C1B1A] text-[#1C1B1A] bg-[#FAF8F5]/80 backdrop-blur-xs text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#1C1B1A] hover:text-[#FAF8F5] transition-all duration-300"
            >
              <MapPin className="w-4 h-4" />
              <span>Visit Our Boutique</span>
            </a>
          </div>

          {/* Business Info snippet */}
          <div className="mt-12 pt-6 border-t border-[#D8CFC4]/60 flex flex-wrap items-center gap-6 text-xs text-[#5A5348]">
            <div>
              <span className="font-medium text-[#1C1B1A] uppercase tracking-wider block text-[10px]">Opening Hours</span>
              <span>10:00 AM – 1:00 PM • 4:00 PM – 10:00 PM</span>
            </div>
            <div className="h-4 w-[1px] bg-[#D8CFC4] hidden sm:block" />
            <div>
              <span className="font-medium text-[#1C1B1A] uppercase tracking-wider block text-[10px]">Location</span>
              <span>425, Muharraq 495, Bahrain</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
