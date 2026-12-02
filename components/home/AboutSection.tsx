'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Globe } from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioData';

export default function AboutSection() {
  return (
    <section className="py-14 md:py-20 bg-[#FAF8F5] relative overflow-hidden border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Layered Photography Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto shadow-2xl border border-[#E2DBD1] group bg-white p-2">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="/images/instagram/tj_insta_5.jpg"
                  alt="Stories by TJ wedding photography"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_30%] origin-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>
              
              {/* Warm Framing Accent */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#A5282C]/40 -z-10 hidden sm:block" />
              
              {/* Floating Stat Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 sm:p-5 bg-white/95 backdrop-blur-md border border-[#E2DBD1] shadow-xl flex items-center justify-between text-[#171717]">
                <div>
                  <p className="text-xl sm:text-2xl font-serif text-[#A5282C] font-semibold">14+ Years</p>
                  <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-[#5A5652] font-mono">
                    Experience
                  </p>
                </div>
                <div className="h-6 sm:h-8 w-[1px] bg-[#E2DBD1]" />
                <div>
                  <p className="text-xl sm:text-2xl font-serif text-[#171717] font-semibold">900+</p>
                  <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-[#5A5652] font-mono">
                    Weddings Covered
                  </p>
                </div>
                <div className="h-6 sm:h-8 w-[1px] bg-[#E2DBD1]" />
                <div>
                  <p className="text-xl sm:text-2xl font-serif text-[#A5282C] font-semibold">4</p>
                  <p className="text-[8px] sm:text-[9px] uppercase tracking-widest text-[#5A5652] font-mono">
                    Global Destinations
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Studio Introduction */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <span className="w-6 h-[1px] bg-[#A5282C]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
                Meet Stories by TJ
              </span>
            </div>

            <h2 className="text-center lg:text-left font-serif text-3xl sm:text-4xl md:text-5xl text-[#171717] font-normal leading-tight">
              Photography for Every Special Occasion
            </h2>

            <p className="text-[#3A3836] text-sm sm:text-base leading-relaxed font-light">
              Founded by photographer <strong className="text-[#171717] font-medium">TJ</strong>, <strong className="text-[#171717] font-medium">STORIES BY TJ</strong> is a photography and videography studio that captures weddings, family functions and portraits with honesty and warmth.
            </p>

            <p className="text-[#5A5652] text-xs sm:text-sm leading-relaxed font-light">
              We believe good photography is about real emotion, not stiff poses. Whether it is a temple muhurtham in Coimbatore, a grand reception or a small family function, our team keeps you relaxed so the photos feel natural.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 gap-4 pt-4 border-t border-[#EAE4DC]">
              <div className="flex items-start space-x-3 p-3 bg-white border border-[#EAE4DC] shadow-sm">
                <div className="p-2 bg-[#FAF8F5] text-[#A5282C] shrink-0 border border-[#EAE4DC]">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#171717] font-medium">Destination Shoots</h4>
                  <p className="text-[11px] text-[#5A5652]">Available across 4 countries</p>
                </div>
              </div>
            </div>

            {/* Action CTA & Signature */}
            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 px-7 py-3.5 bg-[#171717] text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#A5282C] transition-all group shadow-md"
              >
                <span>Discover Our Story</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <div className="flex flex-col">
                <span className="font-serif italic text-2xl text-[#A5282C]">
                  Gokulnath M
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#5A5652] font-mono">
                  Founder & CEO
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
