'use client';

import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  MessageSquare
} from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsapp}?text=${encodeURIComponent(
    'Hello TJ, I would like to inquire about appointments and consultations.'
  )}`;

  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-[#171717]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10 md:pb-12">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
          Private Consultations
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
          Connect with <span className="gold-gradient-text">TJ</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          Schedule a private consultation with TJ at our gallery suite or arrange a confidential virtual meeting from anywhere in the world.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Contact Dossier & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 sm:p-8 bg-white border border-[#EAE4DC] shadow-md space-y-6">
              <h3 className="text-center lg:text-left font-serif text-2xl text-[#171717] font-semibold">
                Studio Atelier
              </h3>

              <div className="space-y-4 text-xs text-[#5A5652] font-light">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#A5282C] shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-[#171717]">{STUDIO_INFO.address}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-[#A5282C] shrink-0" />
                  <a href={`tel:${STUDIO_INFO.phone}`} className="inline-block py-2 lg:py-0 hover:text-[#A5282C] transition-colors text-[#171717]">
                    {STUDIO_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-[#A5282C] shrink-0" />
                  <a href={`mailto:${STUDIO_INFO.email}`} className="inline-block py-2 lg:py-0 hover:text-[#A5282C] transition-colors text-[#171717]">
                    {STUDIO_INFO.email}
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-[#A5282C] shrink-0" />
                  <span className="text-[#171717]">{STUDIO_INFO.workingHours}</span>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="pt-4 border-t border-[#EAE4DC]">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-3.5 bg-[#171717] text-white hover:bg-[#A5282C] text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] font-semibold transition-colors flex items-center justify-center space-x-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 text-[#A5282C]" />
                  <span>Direct WhatsApp Line to TJ</span>
                </a>
              </div>
            </div>

            {/* Aesthetic Studio Cartography */}
            <div className="relative w-full sm:aspect-[16/7] lg:aspect-[16/10] bg-white border border-[#EAE4DC] overflow-hidden shadow-sm group">
              <div className="sm:absolute sm:inset-0 bg-[#FAF8F5] flex flex-col items-center justify-center px-6 py-10 sm:py-6 text-center">
                <div className="w-12 h-12 rounded-full border border-[#A5282C] bg-white flex items-center justify-center text-[#A5282C] mb-3 shadow-sm animate-pulse">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg text-[#171717] font-semibold">Stories by TJ Studio</h4>
                <p className="text-[11px] text-[#A5282C] uppercase tracking-wider mt-1 font-mono">
                  Coimbatore, Tamil Nadu 641001
                </p>
                <p className="text-[10px] text-[#5A5652] mt-2 max-w-xs">
                  Available for wedding and destination commissions across Tamil Nadu & worldwide.
                </p>
                <a
                  href="https://www.google.com/maps/place/Stories+by+TJ/@11.0434,76.9214251,741m/data=!3m1!1e3!4m12!1m5!3m4!2zMTHCsDAyJzM2LjIiTiA3NsKwNTUnMjYuNCJF!8m2!3d11.0433889!4d76.924!3m5!1s0x3ba859fd63e1c783:0x260bf3421eb9ff35!8m2!3d11.0431464!4d76.9236625!16s%2Fg%2F11vm122tht"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center space-x-1.5 px-4 py-2.5 bg-[#171717] hover:bg-[#A5282C] text-white text-[10px] uppercase tracking-widest font-medium transition-colors shadow-sm"
                >
                  <span>Open in Google Maps</span>
                  <span>↗</span>
                </a>
              </div>

              <div className="hidden sm:block absolute bottom-3 right-3 text-[10px] uppercase tracking-widest text-neutral-400 font-mono">
                11.0431° N, 76.9237° E
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 lg:p-12 bg-white border border-[#EAE4DC] shadow-xl relative">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#A5282C] to-transparent" />

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in">
                  <div className="w-14 h-14 rounded-full bg-[#FAF8F5] border-2 border-[#A5282C] flex items-center justify-center mx-auto text-[#A5282C]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#171717]">Message Dispatched</h3>
                  <p className="text-xs text-[#5A5652] font-light max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Stories by TJ. TJ or our Senior Concierge will respond to your inquiry via your preferred contact channel within 4 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                    }}
                    className="mt-4 px-6 py-2.5 bg-[#171717] text-white hover:bg-[#A5282C] text-xs uppercase tracking-wider font-semibold transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="text-center lg:text-left">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#A5282C] font-mono font-medium block">
                      General Inquiry & Consultation
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#171717] font-normal mt-1">
                      Send a Confidential Note
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs text-[#3A3836] font-medium">
                        Your Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Priya & Arjun"
                        className="w-full bg-[#FAF8F5] border border-[#E2DBD1] px-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs text-[#3A3836] font-medium">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. priya@email.com"
                        className="w-full bg-[#FAF8F5] border border-[#E2DBD1] px-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs text-[#3A3836] font-medium">
                        Mobile / WhatsApp
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#FAF8F5] border border-[#E2DBD1] px-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="text-xs text-[#3A3836] font-medium">
                        Inquiry Subject
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Wedding date availability"
                        className="w-full bg-[#FAF8F5] border border-[#E2DBD1] px-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs text-[#3A3836] font-medium">
                      Your Message or Vision *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your wedding timeline, destination, or inquiries with TJ..."
                      className="w-full bg-[#FAF8F5] border border-[#E2DBD1] p-4 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-4 py-3.5 bg-[#171717] hover:bg-[#A5282C] text-white text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.25em] font-semibold transition-all active:scale-95 disabled:opacity-50 shadow-md"
                  >
                    {submitting ? 'Transmitting Message...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
