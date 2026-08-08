'use client';

import Image from 'next/image';
import { Sparkles, Scissors, Clock } from 'lucide-react';

export default function BrandIntroduction() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with layered border styling */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden shadow-sm border border-[#E8E2D9]">
              <Image
                src="/images/boutique_interior.jpg"
                alt="Inside VOY BOUTIQUE Muharraq Bahrain interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover hover:scale-103 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Subtle decorative offset border box */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-2/3 h-2/3 border border-[#C5B39A] -z-1 pointer-events-none" />
            
            {/* Stamp Badge */}
            <div className="absolute top-6 left-6 bg-[#FAF8F5]/95 backdrop-blur-xs p-4 border border-[#D8CFC4] text-center">
              <span className="block font-serif text-2xl font-light text-[#1C1B1A]">Bahrain</span>
              <span className="block font-sans text-[9px] uppercase tracking-[0.3em] text-[#8C8275] mt-0.5">Muharraq 495</span>
            </div>
          </div>

          {/* Right Column: Text & Editorial Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] font-medium text-[#A6947C] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About VOY BOUTIQUE</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide font-light text-[#1C1B1A] leading-tight mb-6">
              Where Elegance Meets Individuality
            </h2>

            <div className="w-12 h-[1px] bg-[#A6947C] mb-8" />

            <div className="space-y-5 text-sm sm:text-base text-[#4A463F] font-normal leading-relaxed">
              <p>
                <strong className="font-medium text-[#1C1B1A]">VOY BOUTIQUE</strong> is a women&apos;s fashion boutique in Muharraq, Bahrain, created for women who appreciate elegant design, refined details and timeless style.
              </p>
              <p>
                From carefully selected boutique pieces to sophisticated looks, our collection is designed to help every woman express her own sense of elegance.
              </p>
            </div>

            {/* Feature Callouts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 pt-8 border-t border-[#E8E2D9]">
              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-[#F3EFEA] border border-[#D8CFC4] text-[#1C1B1A]">
                  <Scissors className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-normal text-[#1C1B1A] tracking-wide">Refined Sewing & Tailoring</h3>
                  <p className="text-xs text-[#6B6357] mt-1 leading-normal">
                    Thoughtful tailoring and precision in every seam.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-[#F3EFEA] border border-[#D8CFC4] text-[#1C1B1A]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-normal text-[#1C1B1A] tracking-wide">Timeless Aesthetics</h3>
                  <p className="text-xs text-[#6B6357] mt-1 leading-normal">
                    Curated garments designed beyond temporary trends.
                  </p>
                </div>
              </div>
            </div>

            {/* Section CTA */}
            <div className="mt-10">
              <a
                href="https://wa.me/97339991193?text=Hello%20VOY%20BOUTIQUE,%20I%20would%20like%20to%20learn%20more%20about%20your%20boutique%20collections."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 px-6 py-3.5 border border-[#1C1B1A] text-xs uppercase tracking-[0.2em] font-medium text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-[#FAF8F5] transition-all duration-300"
              >
                <span>Inquire With Us</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
