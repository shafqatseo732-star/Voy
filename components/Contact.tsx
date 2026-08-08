'use client';

import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: { name?: string; phone?: string; message?: string } = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.phone.trim()) errs.phone = 'Please enter your phone or WhatsApp number';
    if (!formData.message.trim()) errs.message = 'Please enter a message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleSendViaWhatsApp = () => {
    const text = `Hello VOY BOUTIQUE,\nMy Name: ${formData.name}\nPhone/WhatsApp: ${formData.phone}\nMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/97339991193?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-[#A6947C] block mb-3">
            CONNECT WITH US
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#1C1B1A] tracking-wide mb-4">
            Get In Touch
          </h2>
          <div className="w-12 h-[1px] bg-[#A6947C] mx-auto mb-4" />
          <p className="font-sans text-sm sm:text-base text-[#6B6357]">
            We are here to answer your questions regarding our women&apos;s fashion pieces, bespoke sewing services, and boutique visits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Business Info */}
          <div className="lg:col-span-5 bg-[#F3EFEA] border border-[#D8CFC4] p-8 sm:p-10">
            <h3 className="font-serif text-2xl font-light text-[#1C1B1A] mb-2">VOY BOUTIQUE</h3>
            <p className="text-xs text-[#8C8275] uppercase tracking-widest mb-8">Muharraq, Bahrain</p>

            <div className="space-y-6 text-sm text-[#4A463F]">
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-4 h-4 text-[#A6947C] shrink-0 mt-1" />
                <div>
                  <span className="text-xs uppercase tracking-wider font-medium text-[#1C1B1A] block">Location</span>
                  <p className="text-sm text-[#1C1B1A]">425, Muharraq 495, Kingdom of Bahrain</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Phone className="w-4 h-4 text-[#A6947C] shrink-0 mt-1" />
                <div>
                  <span className="text-xs uppercase tracking-wider font-medium text-[#1C1B1A] block">Phone / WhatsApp</span>
                  <a href="tel:+97339991193" className="text-sm font-semibold text-[#1C1B1A] hover:text-[#A6947C] transition-colors">
                    +973 3999 1193
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Clock className="w-4 h-4 text-[#A6947C] shrink-0 mt-1" />
                <div>
                  <span className="text-xs uppercase tracking-wider font-medium text-[#1C1B1A] block">Opening Hours</span>
                  <p className="text-sm text-[#1C1B1A]">10:00 AM – 1:00 PM</p>
                  <p className="text-sm text-[#1C1B1A]">4:00 PM – 10:00 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Buttons */}
            <div className="mt-8 pt-8 border-t border-[#D8CFC4] grid grid-cols-3 gap-2">
              <a
                href="tel:+97339991193"
                className="flex flex-col items-center justify-center p-3 bg-[#FAF8F5] border border-[#E8E2D9] text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-white transition-colors text-center"
              >
                <Phone className="w-4 h-4 mb-1" />
                <span className="text-[10px] uppercase font-medium tracking-wider">Call</span>
              </a>

              <a
                href="https://wa.me/97339991193"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 bg-[#FAF8F5] border border-[#E8E2D9] text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-white transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 mb-1" />
                <span className="text-[10px] uppercase font-medium tracking-wider">WhatsApp</span>
              </a>

              <a
                href="https://maps.app.goo.gl/yp3HiFfMv2mihe7w8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 bg-[#FAF8F5] border border-[#E8E2D9] text-[#1C1B1A] hover:bg-[#1C1B1A] hover:text-white transition-colors text-center"
              >
                <MapPin className="w-4 h-4 mb-1" />
                <span className="text-[10px] uppercase font-medium tracking-wider">Directions</span>
              </a>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#D8CFC4] p-8 sm:p-10 shadow-xs">
            {submitted ? (
              <div className="text-center py-12 px-4 space-y-6">
                <div className="w-16 h-16 bg-[#F3EFEA] border border-[#A6947C] rounded-full flex items-center justify-center mx-auto text-[#1C1B1A]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-light text-[#1C1B1A]">Message Prepared</h3>
                <p className="text-sm text-[#5A5348] max-w-md mx-auto">
                  Thank you, <strong className="text-[#1C1B1A]">{formData.name}</strong>. For instant response, click below to open WhatsApp with your message pre-filled for VOY BOUTIQUE.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <button
                    onClick={handleSendViaWhatsApp}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 bg-[#1C1B1A] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#A6947C] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp (+973 3999 1193)</span>
                  </button>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', message: '' });
                    }}
                    className="w-full sm:w-auto text-xs uppercase tracking-widest text-[#8C8275] hover:text-[#1C1B1A] underline"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" id="boutique-contact-form">
                <div>
                  <h3 className="font-serif text-2xl font-light text-[#1C1B1A] mb-1">Send a Message</h3>
                  <p className="text-xs text-[#6B6357]">Fill in your details below to reach VOY BOUTIQUE directly.</p>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs uppercase tracking-widest font-medium text-[#1C1B1A] mb-2">
                    Your Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Fatima Al-Khalifa"
                    className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                      errors.name ? 'border-red-500' : 'border-[#D8CFC4]'
                    } text-sm text-[#1C1B1A] focus:outline-hidden focus:border-[#1C1B1A] transition-colors`}
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="contact-phone" className="block text-xs uppercase tracking-widest font-medium text-[#1C1B1A] mb-2">
                    Phone / WhatsApp Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+973 3XXXXXXX"
                    className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                      errors.phone ? 'border-red-500' : 'border-[#D8CFC4]'
                    } text-sm text-[#1C1B1A] focus:outline-hidden focus:border-[#1C1B1A] transition-colors`}
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs uppercase tracking-widest font-medium text-[#1C1B1A] mb-2">
                    Message <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the dresses, fittings, or boutique visit you are interested in..."
                    className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                      errors.message ? 'border-red-500' : 'border-[#D8CFC4]'
                    } text-sm text-[#1C1B1A] focus:outline-hidden focus:border-[#1C1B1A] transition-colors resize-none`}
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="w-full inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[#1C1B1A] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#A6947C] transition-all duration-300 shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>

                <p className="text-[11px] text-[#8C8275] text-center">
                  Or message us instantly on WhatsApp at <strong className="text-[#1C1B1A]">+973 3999 1193</strong>
                </p>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
