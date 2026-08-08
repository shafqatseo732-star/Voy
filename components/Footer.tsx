'use client';

import { Phone, MapPin, Clock, MessageCircle, Navigation } from 'lucide-react';

export default function Footer() {
  const links = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Visit Us', href: '#visit-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#121110] text-[#FAF8F5] pt-16 pb-12 border-t border-[#262422]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#262422]">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#hero" className="inline-block group">
              <span className="font-serif text-3xl tracking-[0.25em] font-light text-white uppercase block">
                VOY
              </span>
              <span className="font-sans text-[10px] tracking-[0.4em] text-[#C5B39A] uppercase block -mt-1 font-medium">
                BOUTIQUE
              </span>
            </a>

            <p className="font-sans text-xs text-[#A69D92] leading-relaxed max-w-sm font-normal">
              Elegant women&apos;s fashion in Muharraq, Bahrain. Curated boutique pieces, evening gowns, and bespoke sewing crafted for timeless sophistication.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <a
                href="https://wa.me/97339991193"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-[#262422] border border-[#3A3632] text-xs text-[#C5B39A] hover:bg-[#C5B39A] hover:text-[#121110] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href="https://maps.app.goo.gl/yp3HiFfMv2mihe7w8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-[#262422] border border-[#3A3632] text-xs text-[#E8E2D9] hover:bg-white hover:text-[#121110] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-sm tracking-[0.2em] uppercase text-[#C5B39A] mb-6 font-normal">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs uppercase tracking-[0.15em] text-[#A69D92] hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm tracking-[0.2em] uppercase text-[#C5B39A] mb-6 font-normal">
              Boutique Info
            </h4>

            <div className="space-y-3 text-xs text-[#A69D92]">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#C5B39A] shrink-0 mt-0.5" />
                <span>425, Muharraq 495, Kingdom of Bahrain</span>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#C5B39A] shrink-0" />
                <a href="tel:+97339991193" className="hover:text-white transition-colors font-medium text-white">
                  +973 3999 1193
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-[#C5B39A] shrink-0 mt-0.5" />
                <div>
                  <p>10:00 AM – 1:00 PM</p>
                  <p>4:00 PM – 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#787168]">
          <p>© 2026 VOY BOUTIQUE. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0 font-serif italic text-xs text-[#A69D92]">
            Muharraq • Bahrain
          </p>
        </div>

      </div>
    </footer>
  );
}
