'use client';

import { MessageCircle, ArrowRight } from 'lucide-react';

export default function WhatsAppCTA() {
  const whatsappUrl = 'https://wa.me/97339991193?text=Hello%20VOY%20BOUTIQUE,%20I%20would%20like%20to%20inquire%20about%20your%20boutique%20collections.';

  return (
    <section className="py-20 bg-[#1C1B1A] text-[#FAF8F5] relative overflow-hidden border-b border-[#33312E]">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#33312E]/40 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#33312E] border border-[#4A463F] text-[11px] uppercase tracking-[0.25em] font-medium text-[#C5B39A] mb-6">
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Direct Boutique Inquiry</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide mb-6">
          Let&apos;s Find Your Perfect Look
        </h2>

        <p className="font-sans text-sm sm:text-base text-[#D8CFC4] max-w-xl mx-auto leading-relaxed mb-10 font-normal">
          Have a question about our boutique or want to visit us? Get in touch directly with VOY BOUTIQUE on WhatsApp for personalized assistance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-whatsapp-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 bg-[#C5B39A] text-[#1C1B1A] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white hover:text-[#1C1B1A] transition-all duration-300 shadow-lg"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Chat on WhatsApp (+973 3999 1193)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-[11px] text-[#8C8275] uppercase tracking-widest mt-6">
          Opening Hours: 10:00 AM – 1:00 PM • 4:00 PM – 10:00 PM
        </p>
      </div>
    </section>
  );
}
