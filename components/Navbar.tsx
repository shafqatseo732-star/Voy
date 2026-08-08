'use client';

import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Phone, MapPin } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Visit Us', href: '#visit-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md py-3 shadow-xs border-b border-[#E8E2D9]'
          : 'bg-[#FAF8F5]/80 backdrop-blur-xs py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="group flex flex-col items-start focus:outline-hidden" id="nav-logo-link">
          <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] font-light text-[#1C1B1A] group-hover:text-[#A6947C] transition-colors uppercase">
            VOY
          </span>
          <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.4em] text-[#8C8275] uppercase -mt-1 font-medium">
            BOUTIQUE
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] font-medium text-[#33312E] hover:text-[#A6947C] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#A6947C] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden sm:flex items-center space-x-4">
          <a
            href="https://wa.me/97339991193?text=Hello%20VOY%20BOUTIQUE,%20I%20would%20like%20to%20inquire%20about..."
            target="_blank"
            rel="noopener noreferrer"
            id="nav-whatsapp-btn"
            className="inline-flex items-center space-x-2 px-4 py-2 border border-[#1C1B1A] text-xs uppercase tracking-[0.15em] font-medium text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-[#FAF8F5] transition-all duration-300 rounded-none focus:outline-hidden"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-3">
          <a
            href="https://wa.me/97339991193"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp VOY BOUTIQUE"
            className="p-2 text-[#1C1B1A] hover:text-[#A6947C] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            id="mobile-menu-toggle"
            className="p-2 text-[#1C1B1A] hover:text-[#A6947C] focus:outline-hidden"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden fixed inset-x-0 top-[60px] bg-[#FAF8F5] border-b border-[#E8E2D9] shadow-xl p-6 transition-all animate-in slide-in-from-top duration-300"
        >
          <div className="flex flex-col space-y-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-[0.25em] font-medium text-[#1C1B1A] hover:text-[#A6947C] transition-colors py-2 border-b border-[#F3EFEA]"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 flex flex-col space-y-3">
              <a
                href="https://wa.me/97339991193?text=Hello%20VOY%20BOUTIQUE,%20I%20would%20like%20to%20inquire%20about..."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 bg-[#1C1B1A] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#33312E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+973 3999 1193)</span>
              </a>

              <div className="flex items-center justify-around pt-2 text-xs text-[#6B6357]">
                <a href="tel:+97339991193" className="flex items-center space-x-1.5 hover:text-[#1C1B1A]">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Us</span>
                </a>
                <a
                  href="https://maps.app.goo.gl/yp3HiFfMv2mihe7w8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 hover:text-[#1C1B1A]"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Muharraq 495</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
