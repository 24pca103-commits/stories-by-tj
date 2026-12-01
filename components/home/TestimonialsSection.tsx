'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { TESTIMONIALS_DATA } from '@/data/studioData';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-sliding interval (5 seconds)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section 
      className="py-14 md:py-20 bg-[#FFFFFF] relative overflow-hidden border-b border-[#EAE4DC]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Enduring Impressions"
          title="Love Letters from Our Couples"
          subtitle="Honored reflections from international couples, aristocratic families, and luxury brand houses."
        />

        {/* Testimonial Showcase Container with Auto-Sliding */}
        <div className="max-w-4xl mx-auto bg-[#FAF8F6] border border-[#EAE4DC] p-8 sm:p-12 md:p-16 relative shadow-xl">
          {/* Top Crimson Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#A5282C] to-transparent" />

          {/* Header Bar: Quote Icon, Auto Indicator & Star Rating */}
          <div className="mb-6 flex justify-between items-center">
            <Quote className="w-10 h-10 text-[#A5282C]/30" />
            
            <div className="flex items-center space-x-3">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#A5282C] hidden sm:inline">
                {isPaused ? 'Auto-slide paused' : 'Auto-sliding'}
              </span>
              {/* Star Rating */}
              <div className="flex items-center space-x-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#A5282C] text-[#A5282C]" />
                ))}
              </div>
            </div>
          </div>

          {/* Testimonial Quote with Framer Motion AnimatePresence */}
          <div className="min-h-[140px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="font-serif text-lg sm:text-xl md:text-2xl text-[#171717] font-light italic leading-relaxed"
              >
                "{current.quote}"
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Author Details & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 mt-4 border-t border-[#EAE4DC]">
            <div className="flex items-center space-x-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#A5282C] shrink-0 shadow-md">
                <Image
                  src={current.avatarUrl}
                  alt={current.clientName}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif text-base text-[#171717] font-semibold">
                  {current.clientName}
                </h4>
                <p className="text-xs text-[#A5282C] font-medium mt-0.5">
                  {current.roleOrEvent}
                </p>
                {current.weddingLocation && (
                  <p className="text-[11px] text-[#5A5652] flex items-center space-x-1 mt-0.5 font-mono">
                    <MapPin className="w-3 h-3 text-[#A5282C]" />
                    <span>{current.weddingLocation} • {current.date}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Pagination Dots & Navigation Controls */}
            <div className="flex items-center space-x-4 self-end sm:self-center">
              {/* Dot Indicators */}
              <div className="flex items-center space-x-3">
                {TESTIMONIALS_DATA.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setCurrentIndex(dotIdx)}
                    className={`relative h-1.5 after:absolute after:-inset-x-1 after:-inset-y-4 after:content-[""] transition-all duration-300 ${
                      currentIndex === dotIdx ? 'w-6 bg-[#A5282C]' : 'w-2 bg-neutral-300 hover:bg-neutral-500'
                    }`}
                    aria-label={`Go to testimonial ${dotIdx + 1}`}
                  />
                ))}
              </div>

              {/* Prev/Next Buttons */}
              <div className="flex items-center space-x-1">
                <button
                  onClick={prevSlide}
                  className="p-2.5 bg-white border border-[#EAE4DC] hover:border-[#A5282C] hover:text-[#A5282C] text-[#171717] transition-all shadow-sm focus:outline-none"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2.5 bg-white border border-[#EAE4DC] hover:border-[#A5282C] hover:text-[#A5282C] text-[#171717] transition-all shadow-sm focus:outline-none"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
