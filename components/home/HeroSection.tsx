'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HERO_SLIDES = [
  {
    image: '/images/instagram/tj_insta_5.jpg',
    title: 'The Royal Kongu Heritage Union',
    location: 'Coimbatore, Tamil Nadu',
    coordinates: '11.0431° N, 76.9237° E',
    genre: 'Traditional & Royal Wedding',
    iso: 'Stories by TJ • 85mm f/1.4 Natural Light',
  },
  {
    image: '/images/instagram/tj_insta_1.jpg',
    title: 'Written in the Stars • Sacred Vows',
    location: 'Coimbatore, Tamil Nadu',
    coordinates: '11.0434° N, 76.9214° E',
    genre: 'South Indian Wedding Stories',
    iso: 'Golden Hour Glow • 50mm f/1.2',
  },
  {
    image: '/images/instagram/tj_insta_3.jpg',
    title: 'Love Painted by Sunset',
    location: 'Kerala Nuptials & Destination',
    coordinates: '9.4981° N, 76.3388° E',
    genre: 'Sunset Backwater Wedding',
    iso: 'Warm Ambient Film Grade • 70mm f/2.0',
  },
  {
    image: '/images/instagram/tj_insta_6.jpg',
    title: 'Ethereal Couture & Heirloom Flora',
    location: 'Coimbatore Atelier Gallery',
    coordinates: '11.0431° N, 76.9237° E',
    genre: 'Couture South Indian Heirloom',
    iso: 'Pure Silk Warmth • 85mm f/1.4',
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#121110]">
      {/* Background Slides with Luminous, Natural Golden Hour Lighting */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={current.image}
            alt={`${current.title} - ${current.genre}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center filter brightness-[0.98] contrast-[1.02]"
          />
          {/* Subtle, Luminous Architectural Gradient for Maximum Clarity & Luxury */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/25" />
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Central Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center justify-center pt-28 pb-20 md:py-32">
        
        {/* Classic Kicker Line */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-3 mb-6"
        >
          <span className="w-8 sm:w-12 h-[1px] bg-[#A5282C]" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.42em] text-[#FFFFFF] font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            PHOTOGRAPHY & VIDEOGRAPHY STUDIO
          </span>
          <span className="w-8 sm:w-12 h-[1px] bg-[#A5282C]" />
        </motion.div>

        {/* Classic Editorial Headline: Playfair Serif with Flowing Italic Accents */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] font-normal text-white tracking-[-0.01em] leading-[1.08] drop-shadow-[0_4px_28px_rgba(0,0,0,0.7)]"
        >
          Capturing <span className="font-serif italic font-light text-[#FFFFFF]">Moments</span>,
          <span className="block mt-2 sm:mt-3 font-serif font-normal text-white">
            Curating <span className="font-serif italic font-light text-[#FFD6D8]">Legacies</span>.
          </span>
        </motion.h1>

        {/* Refined Classic Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-neutral-100 font-light max-w-2xl mx-auto leading-relaxed tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
        >
          Every photograph tells an enduring story of human connection. We document intimate destination celebrations, sacred vows, and timeless family heirlooms across the world's most romantic landscapes.
        </motion.p>

        {/* Classic Luxury Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <Link
            href="/portfolio"
            className="w-full sm:w-auto px-10 py-4 bg-[#FFFFFF] text-[#171717] hover:bg-[#A5282C] hover:text-white text-xs uppercase tracking-[0.24em] font-semibold transition-all duration-300 shadow-2xl active:scale-95 text-center"
          >
            Explore Stories
          </Link>

          <Link
            href="/booking"
            className="w-full sm:w-auto px-10 py-4 border border-white/70 bg-black/35 backdrop-blur-md text-white text-xs uppercase tracking-[0.24em] font-medium transition-all duration-300 hover:bg-[#A5282C] hover:border-[#A5282C] hover:text-white flex items-center justify-center space-x-2 text-center"
          >
            <span>Reserve Your Date</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Left: Location & Film Details */}
      <div className="absolute bottom-8 sm:bottom-10 left-6 sm:left-12 z-20 hidden md:flex flex-col space-y-1 pointer-events-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
        <div className="flex items-center space-x-2 text-white">
          <Compass className="w-3.5 h-3.5 text-[#A5282C]" />
          <span className="font-serif text-sm text-white tracking-wide font-medium">
            {current.location}
          </span>
        </div>
        <div className="flex items-center space-x-3 text-[10px] uppercase tracking-widest text-neutral-300 font-mono">
          <span>{current.coordinates}</span>
          <span>•</span>
          <span className="text-[#FFD6D8]">{current.genre}</span>
        </div>
      </div>

      {/* Bottom Center: Slide Progress Dash Indicators */}
      <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2.5 pointer-events-auto">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActiveSlide(idx)}
            className={`h-1.5 transition-all duration-500 cursor-pointer rounded-full ${
              activeSlide === idx ? 'w-8 bg-[#A5282C]' : 'w-3 bg-white/40 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
