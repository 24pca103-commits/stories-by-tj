'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioData';

export default function BookingCtaSection() {
  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsapp}?text=${encodeURIComponent(
    'Hello TJ, I would like to reserve our photoshoot session with Stories by TJ.'
  )}`;

  return (
    <section className="relative py-28 md:py-36 bg-[#171717] overflow-hidden">
      {/* Background Indian Cinematic Wedding Video with Film Vignette */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/instagram/tj_insta_1.jpg"
          className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.05]"
        >
          <source src="/videos/tj-story-cinema.mp4" type="video/mp4" />
        </video>
        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#121110]/85 via-black/40 to-[#121110]/85" />
      </div>

      {/* Decorative Hairline Border */}
      <div className="absolute inset-4 sm:inset-6 md:inset-12 border border-[#A5282C]/30 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Decorative Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#A5282C]/50 bg-black/60 backdrop-blur-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#E6CDA3]" />
          <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#F5E8D3]">
            Limited Annual Commissions
          </span>
        </div>

        {/* Required Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal uppercase tracking-wide leading-tight">
          Your Story Deserves To Be{' '}
          <span className="text-[#F3D4D5] block font-medium mt-1">
            Captured Beautifully.
          </span>
        </h2>

        {/* Subtext */}
        <p className="mt-6 text-xs sm:text-sm md:text-base text-neutral-300 font-light max-w-2xl leading-relaxed">
          Due to TJ's personalized hands-on creative direction and multi-day destination travel, we accept only 30 weddings and select campaigns each calendar year.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
          <Link
            href="/booking"
            className="w-full sm:w-auto px-9 py-4 bg-gradient-to-r from-[#BA3035] via-[#A5282C] to-[#99743D] text-[#141210] text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 hover:brightness-110 active:scale-95 text-center flex items-center justify-center space-x-2 shadow-xl"
          >
            <span>Book Your Photoshoot</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 border border-white/60 bg-black/50 backdrop-blur-sm text-white text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 hover:bg-white hover:text-black flex items-center justify-center space-x-2 text-center"
          >
            <MessageCircle className="w-4 h-4 text-[#E6CDA3]" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>

        {/* Guarantee Info */}
        <p className="mt-8 text-xs text-neutral-400 font-light tracking-wider font-mono">
          Concierge responses guaranteed within 4 hours • Non-disclosure agreements honored
        </p>
      </div>
    </section>
  );
}
