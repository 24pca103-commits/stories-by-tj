'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { CATEGORIES_DATA } from '@/data/studioData';

export default function CategoriesSection() {
  const [activeAccordion, setActiveAccordion] = useState(0);

  return (
    <section className="py-14 md:py-20 bg-[#FFFFFF] relative border-b border-[#EAE4DC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <SectionHeading
            kicker="What We Photograph"
            title="Our Photography Services"
            subtitle="Weddings, pre-weddings, portraits, events and more — photographed with care."
          />
        </div>

        {/* ---------------- RESPONSIVE EXPANDING ACCORDION (Desktop, Tablet & Mobile) ---------------- */}
        <div className="flex flex-col lg:flex-row w-full h-[660px] sm:h-[700px] lg:h-[540px] gap-2.5 lg:gap-3">
          {CATEGORIES_DATA.map((category, idx) => {
            const isExpanded = activeAccordion === idx;
            return (
              <div
                key={category.id}
                onClick={() => setActiveAccordion(idx)}
                onMouseEnter={() => setActiveAccordion(idx)}
                className={`relative overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] border ${
                  isExpanded
                    ? 'flex-[5] lg:flex-[3.5] border-[#A5282C] shadow-2xl'
                    : 'flex-1 border-[#E2DBD1] opacity-85 hover:opacity-100 hover:border-[#A5282C]/50'
                }`}
              >
                {/* Photo */}
                <Image
                  src={category.imageUrl}
                  alt={category.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  style={{
                    objectPosition:
                      category.id === 'portrait'
                        ? 'center 8%'
                        : category.id === 'fashion'
                          ? 'center 30%'
                          : 'center 15%',
                  }}
                  className={`object-cover origin-top transition-all duration-700 ${
                    isExpanded ? 'brightness-[0.92] scale-100' : 'brightness-[0.75] hover:brightness-[0.88]'
                  }`}
                />

                {/* Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/25 transition-opacity duration-500 ${
                    isExpanded ? 'opacity-70' : 'opacity-85'
                  }`}
                />

                {/* Collapsed State: Vertical on Desktop (lg), Horizontal Bar on Mobile/Tablet (<lg) */}
                {!isExpanded && (
                  <>
                    {/* Desktop Collapsed: Vertical Rotated Title */}
                    <div className="hidden lg:flex absolute inset-0 items-center justify-center p-4">
                      <span className="[writing-mode:vertical-rl] rotate-180 font-serif text-lg xl:text-xl tracking-[0.2em] text-white uppercase whitespace-nowrap drop-shadow-md">
                        {category.title}
                      </span>
                    </div>

                    {/* Mobile/Tablet Collapsed: Sleek Horizontal Bar with Index, Title & Count */}
                    <div className="flex lg:hidden absolute inset-0 items-center justify-between px-4 sm:px-6 z-10 text-white">
                      <div className="flex items-center space-x-3">
                        <span className="text-[11px] font-mono font-semibold text-[#FFD6D8]">
                          0{idx + 1}
                        </span>
                        <span className="font-serif text-sm sm:text-base text-white tracking-wide font-normal truncate max-w-[200px] sm:max-w-xs">
                          {category.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-300 uppercase tracking-wider">
                        {category.count}
                      </span>
                    </div>
                  </>
                )}

                {/* Expanded Content (Exact Desktop Layout across Mobile, Tablet & Desktop) */}
                {isExpanded && (
                  <div className="absolute inset-0 p-5 sm:p-7 lg:p-8 flex flex-col justify-between z-10 text-white animate-in fade-in duration-300">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-[#A5282C]/60 text-[#FFD6D8] text-[10px] uppercase tracking-[0.25em] font-mono">
                        {category.count}
                      </span>
                      <span className="text-xs uppercase tracking-widest text-neutral-300 font-mono">
                        0{idx + 1} / 0{CATEGORIES_DATA.length}
                      </span>
                    </div>

                    <div className="space-y-3 sm:space-y-4 max-w-md">
                      <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-normal leading-tight">
                        {category.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-neutral-200 font-light leading-relaxed line-clamp-2 sm:line-clamp-none">
                        {category.subtitle}
                      </p>

                      <div className="pt-2">
                        <Link
                          href={category.path}
                          className="inline-flex items-center space-x-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-[#FAF8F5] text-[#171717] hover:bg-[#A5282C] hover:text-white text-xs uppercase tracking-[0.22em] font-semibold transition-all shadow-lg group cursor-pointer"
                        >
                          <span>View Photos</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Link to the full list of event types on the Services page */}
        <div className="mt-10 text-center">
          <Link
            href="/services#events"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#171717] hover:bg-[#A5282C] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-md"
          >
            View All 17 Photography Services
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
