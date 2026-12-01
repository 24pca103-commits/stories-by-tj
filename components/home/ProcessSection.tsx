'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import { PROCESS_STEPS } from '@/data/studioData';

export default function ProcessSection() {
  return (
    <section className="py-14 md:py-20 bg-[#FAF8F6] relative border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Artisanal Methodology"
          title="Our Photography Process"
          subtitle="From your initial private consultation to the delivery of your handcrafted Italian leather albums."
        />

        {/* 4 Step Visual Timeline with Cards and Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-10">
          {PROCESS_STEPS.map((stepItem) => (
            <div
              key={stepItem.step}
              className="relative z-10 flex flex-col bg-white border border-[#EAE4DC] shadow-sm transition-all duration-500 hover:border-[#A5282C] hover:shadow-xl group overflow-hidden"
            >
              {/* Step Card Photography Header */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-neutral-900">
                <Image
                  src={stepItem.imageUrl}
                  alt={stepItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108 filter brightness-[0.92]"
                />
                
                {/* Dark Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Step Badge */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#171717]/90 backdrop-blur-md border border-[#A5282C] text-white font-serif text-sm font-semibold flex items-center space-x-1.5 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A5282C]" />
                  <span>STEP {stepItem.step}</span>
                </div>
              </div>

              {/* Step Body Content */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#A5282C] font-mono block mb-1">
                    {stepItem.subtitle}
                  </span>

                  <h3 className="font-serif text-xl text-[#171717] tracking-wide mb-2 group-hover:text-[#A5282C] transition-colors">
                    {stepItem.title}
                  </h3>

                  <p className="text-xs text-[#5A5652] font-light leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F2EDE7] flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span>PHASE 0{stepItem.step}</span>
                  <span className="text-[#A5282C] group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs text-[#5A5652] tracking-wider">
            Have questions about our travel itinerary or turnaround schedules?{' '}
            <Link href="/contact" className="inline-block py-2 text-[#A5282C] hover:underline font-medium">
              Consult directly with TJ →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
