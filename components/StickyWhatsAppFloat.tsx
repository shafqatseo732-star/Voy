'use client';

import { MessageCircle } from 'lucide-react';

export default function StickyWhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      {/* Tooltip on hover */}
      <span className="hidden sm:block mr-3 px-3 py-1.5 bg-[#1C1B1A] text-[#FAF8F5] text-xs uppercase tracking-widest shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap border border-[#33312E]">
        Chat on WhatsApp
      </span>

      {/* Floating Button */}
      <a
        href="https://wa.me/97339991193?text=Hello%20VOY%20BOUTIQUE,%20I%20would%20like%20to%20inquire%20about%20your%20boutique."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact VOY BOUTIQUE on WhatsApp"
        id="floating-whatsapp-btn"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-108 hover:bg-[#20ba59] transition-all duration-300 border-2 border-white focus:outline-hidden"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </div>
  );
}
