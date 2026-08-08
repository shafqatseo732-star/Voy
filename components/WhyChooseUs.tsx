'use client';

import { Sparkles, Heart, ShieldCheck, MapPin } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      id: 'refined-style',
      icon: Sparkles,
      title: 'Refined Style',
      description: 'Elegant and carefully selected fashion pieces crafted with subtle luxury.'
    },
    {
      id: 'personal-touch',
      icon: Heart,
      title: 'Personal Touch',
      description: 'A boutique experience designed around your individual style and fit preferences.'
    },
    {
      id: 'timeless-elegance',
      icon: ShieldCheck,
      title: 'Timeless Elegance',
      description: 'Discover sophisticated looks that transcend temporary seasonal trends.'
    },
    {
      id: 'visit-us',
      icon: MapPin,
      title: 'Visit Us',
      description: 'Find our welcoming boutique at 425, Muharraq 495 in the heart of Bahrain.'
    }
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#A6947C] block mb-3">
            THE VOY EXPERIENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] tracking-wide mb-4">
            Why Choose VOY
          </h2>
          <div className="w-12 h-[1px] bg-[#A6947C] mx-auto" />
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-8 bg-[#F3EFEA] border border-[#E8E2D9] hover:border-[#A6947C] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 mb-6 border border-[#D8CFC4] bg-[#FAF8F5] flex items-center justify-center text-[#1C1B1A] group-hover:bg-[#1C1B1A] group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5 stroke-1" />
                  </div>
                  <h3 className="font-serif text-xl font-normal text-[#1C1B1A] tracking-wide mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#5A5348] font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#D8CFC4]/50 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#8C8275]">
                    VOY Quality
                  </span>
                  <span className="w-2 h-[1px] bg-[#A6947C]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
