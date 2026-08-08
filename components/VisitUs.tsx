'use client';

import { MapPin, Clock, Phone, Navigation, MessageCircle, ExternalLink } from 'lucide-react';

export default function VisitUs() {
  const googleMapsUrl = 'https://maps.app.goo.gl/yp3HiFfMv2mihe7w8';

  return (
    <section id="visit-us" className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#A6947C] block mb-3">
            STORE LOCATION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] tracking-wide mb-4">
            Visit VOY BOUTIQUE
          </h2>
          <div className="w-12 h-[1px] bg-[#A6947C] mx-auto mb-4" />
          <p className="font-sans text-sm sm:text-base text-[#6B6357] font-normal">
            Experience our personal shopping environment in the historical city of Muharraq, Bahrain.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Details Card */}
          <div className="lg:col-span-5 bg-[#F3EFEA] border border-[#D8CFC4] p-8 sm:p-10 flex flex-col justify-between shadow-xs">
            <div>
              <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-[#A6947C] mb-6 px-3 py-1 bg-[#FAF8F5] border border-[#E8E2D9]">
                <MapPin className="w-3 h-3" />
                <span>Boutique Address</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#1C1B1A] mb-6">
                Muharraq, Bahrain
              </h3>

              {/* Address detail */}
              <div className="space-y-6 text-sm text-[#4A463F]">
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-[#FAF8F5] border border-[#D8CFC4] text-[#1C1B1A] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-medium text-[#1C1B1A] block">Address</span>
                    <p className="text-sm font-medium text-[#1C1B1A] mt-0.5">425, Muharraq 495, Bahrain</p>
                    <p className="text-xs text-[#8C8275] mt-0.5">Kingdom of Bahrain</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-[#FAF8F5] border border-[#D8CFC4] text-[#1C1B1A] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-medium text-[#1C1B1A] block">Opening Hours</span>
                    <div className="mt-1 space-y-1 text-sm text-[#33312E]">
                      <p>Morning: <strong className="font-medium text-[#1C1B1A]">10:00 AM – 1:00 PM</strong></p>
                      <p>Evening: <strong className="font-medium text-[#1C1B1A]">4:00 PM – 10:00 PM</strong></p>
                    </div>
                    <p className="text-[11px] text-[#8C8275] mt-1">Open 7 Days a Week</p>
                  </div>
                </div>

                {/* Phone / WhatsApp */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-[#FAF8F5] border border-[#D8CFC4] text-[#1C1B1A] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-medium text-[#1C1B1A] block">Phone & WhatsApp</span>
                    <a href="tel:+97339991193" className="text-sm font-semibold text-[#1C1B1A] hover:text-[#A6947C] transition-colors mt-0.5 block">
                      +973 3999 1193
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 pt-8 border-t border-[#D8CFC4] flex flex-col space-y-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="visit-directions-btn"
                className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-[#1C1B1A] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#A6947C] transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+97339991193"
                  className="inline-flex items-center justify-center space-x-2 px-4 py-3 border border-[#1C1B1A] text-[#1C1B1A] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#1C1B1A] hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Us</span>
                </a>

                <a
                  href="https://wa.me/97339991193?text=Hello%20VOY%20BOUTIQUE,%20I%20would%20like%20to%20visit%20your%20boutique."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-2 px-4 py-3 border border-[#1C1B1A] text-[#1C1B1A] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#1C1B1A] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Location Card & Visual Map Frame */}
          <div className="lg:col-span-7 bg-[#F3EFEA] border border-[#D8CFC4] p-2 flex flex-col justify-between relative min-h-[400px]">
            {/* Embedded Google Map iframe with fallback */}
            <div className="relative w-full h-full min-h-[380px] bg-[#FAF8F5] border border-[#E8E2D9] overflow-hidden flex flex-col">
              <iframe
                title="VOY BOUTIQUE Muharraq Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.102!2d50.6119!3d26.2572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE1JzI1LjkiTiA1MMKwMzYnNDIuOCJF!5e0!3m2!1sen!2sbh!4v1700000000000!5m2!1sen!2sbh"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-90 opacity-90 hover:opacity-100 transition-opacity"
              />

              {/* Location Badge overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#FAF8F5]/95 backdrop-blur-md p-4 border border-[#D8CFC4] shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-[#1C1B1A] text-white">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-medium text-[#1C1B1A]">VOY BOUTIQUE</h4>
                    <p className="text-xs text-[#6B6357]">425, Muharraq 495, Bahrain</p>
                  </div>
                </div>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 bg-[#1C1B1A] text-white text-xs uppercase tracking-widest hover:bg-[#A6947C] transition-colors shrink-0"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
