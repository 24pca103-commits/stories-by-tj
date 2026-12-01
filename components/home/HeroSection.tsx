'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// `focus` = CSS object-position. These are portrait frames shown in a wide hero, so the
// vertical focus keeps faces fully in view (upper part) instead of cropping through heads.
const HERO_SLIDES = [
  {
    image: '/images/instagram/tj_insta_1.jpg',
    focus: 'center 30%',
    title: 'Written in the Stars • Sacred Vows',
    location: 'Coimbatore, Tamil Nadu',
    coordinates: '11.0434° N, 76.9214° E',
    genre: 'South Indian Wedding Stories',
  },
  {
    image: '/images/instagram/tj_insta_5.jpg',
    focus: 'center 38%',
    title: 'The Royal Kongu Heritage Union',
    location: 'Coimbatore, Tamil Nadu',
    coordinates: '11.0431° N, 76.9237° E',
    genre: 'Couture Bridal Portrait',
  },
  {
    image: '/images/instagram/tj_insta_14.jpg',
    focus: 'center 8%',
    title: 'Bridal Mirror Moments',
    location: 'Coimbatore Atelier Gallery',
    coordinates: '11.0431° N, 76.9237° E',
    genre: 'Traditional Bridal Story',
  },
  {
    image: '/images/instagram/tj_insta_6.jpg',
    focus: 'center 26%',
    title: 'Ethereal Couture & Heirloom Silk',
    location: 'Coimbatore Atelier Gallery',
    coordinates: '11.0431° N, 76.9237° E',
    genre: 'Couture South Indian Heirloom',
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
    // Mobile: stacked — headline + buttons first (under the navbar), photo band below.
    // md+: full-screen photo with the content overlaid at the bottom.
    <section className="relative w-full flex flex-col overflow-hidden bg-[#121110] md:min-h-[100svh] md:flex-row md:items-end md:justify-center">
      {/* Photo area: its own band on mobile, full-bleed background from md up */}
      <div className="order-2 md:order-none relative w-full h-[52svh] min-h-[320px] max-h-[520px] md:absolute md:inset-0 md:h-auto md:min-h-0 md:max-h-none">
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
            style={{ objectPosition: current.focus }}
            className="object-cover filter brightness-[0.98] contrast-[1.02]"
          />
          {/* Subtle, Luminous Architectural Gradient for Maximum Clarity & Luxury */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>
      </AnimatePresence>

        {/* Mobile: soft fade from the dark content band into the photo */}
        <div className="md:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#121110] to-transparent z-10" />

        {/* Slide progress dashes — bottom of the photo on mobile, bottom of the hero on md+ */}
        <div className="absolute bottom-5 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2.5 pointer-events-auto">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`relative h-1.5 after:absolute after:-inset-x-1 after:-inset-y-4 after:content-[""] transition-all duration-500 cursor-pointer rounded-full ${
                activeSlide === idx ? 'w-8 bg-[#A5282C]' : 'w-3 bg-white/40 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Hero Central Content */}
      <div className="order-1 md:order-none relative z-20 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center justify-end pt-24 pb-6 md:w-auto md:pt-28 md:pb-28">
        
        {/* Classic Kicker Line */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-3 mb-4 sm:mb-6"
        >
          <span className="w-5 sm:w-12 h-[1px] bg-[#A5282C] shrink-0" />
          <span className="text-[9px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.42em] whitespace-nowrap text-[#FFFFFF] font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            PHOTOGRAPHY & VIDEOGRAPHY STUDIO
          </span>
          <span className="w-5 sm:w-12 h-[1px] bg-[#A5282C] shrink-0" />
        </motion.div>

        {/* Classic Editorial Headline: Playfair Serif with Flowing Italic Accents */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="font-serif text-[1.85rem] min-[400px]:text-4xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[5rem] font-normal text-white tracking-[-0.01em] leading-[1.08] drop-shadow-[0_4px_28px_rgba(0,0,0,0.7)]"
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
          className="hidden sm:block mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-neutral-100 font-light max-w-2xl mx-auto leading-relaxed tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
        >
          Every photograph tells an enduring story of human connection. We document intimate destination celebrations, sacred vows, and timeless family heirlooms across the world's most romantic landscapes.
        </motion.p>

        {/* Classic Luxury Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-6 sm:mt-10 flex flex-row items-stretch gap-3 sm:gap-6 w-full sm:w-auto"
        >
          <Link
            href="/portfolio"
            className="flex-1 sm:flex-none flex items-center justify-center px-3 sm:px-10 py-3.5 sm:py-4 bg-[#FFFFFF] text-[#171717] hover:bg-[#A5282C] hover:text-white text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.24em] font-semibold transition-all duration-300 shadow-2xl active:scale-95 text-center"
          >
            Explore Stories
          </Link>

          <Link
            href="/booking"
            className="flex-1 sm:flex-none px-3 sm:px-10 py-3.5 sm:py-4 border border-white/70 bg-black/35 backdrop-blur-md text-white text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.24em] font-medium transition-all duration-300 hover:bg-[#A5282C] hover:border-[#A5282C] hover:text-white flex items-center justify-center space-x-2 text-center"
          >
            <span>Reserve Your Date</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Left: Location & Film Details */}
      <div className="absolute bottom-8 sm:bottom-10 left-6 sm:left-12 z-20 hidden lg:flex flex-col space-y-1 pointer-events-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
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
    </section>
  );
}
