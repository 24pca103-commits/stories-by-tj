'use client';

import React from 'react';
import { Camera, Sparkles, Sliders, Gem } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { WHY_CHOOSE_US } from '@/data/studioData';

export default function WhyChooseUsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Camera':
        return <Camera className="w-6 h-6 text-[#A5282C]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#A5282C]" />;
      case 'Sliders':
        return <Sliders className="w-6 h-6 text-[#A5282C]" />;
      case 'Gem':
        return <Gem className="w-6 h-6 text-[#A5282C]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#A5282C]" />;
    }
  };

  return (
    <section className="py-14 md:py-20 bg-[#FFFFFF] relative border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="The TJ Standard"
          title="Why Discerning Couples Choose Us"
          subtitle="We combine the precision of high-fashion production with the heartfelt sincerity of timeless emotional legacy."
        />

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {WHY_CHOOSE_US.map((feature, index) => (
            <div
              key={feature.title}
              className="relative p-6 sm:p-8 bg-[#FAF8F5] border border-[#EAE4DC] transition-all duration-500 hover:border-[#A5282C] hover:shadow-xl hover:bg-white group flex flex-col justify-between"
            >
              {/* Subtle Corner Number */}
              <span className="absolute top-4 right-6 font-serif text-3xl font-light text-[#D5CEBF] group-hover:text-[#A5282C]/30 transition-colors">
                0{index + 1}
              </span>

              <div>
                <div className="w-14 h-14 bg-white border border-[#EAE4DC] shadow-sm flex items-center justify-center mb-6 group-hover:border-[#A5282C] group-hover:scale-105 transition-all">
                  {getIcon(feature.icon)}
                </div>

                <h3 className="font-serif text-xl text-[#171717] tracking-wide mb-3 group-hover:text-[#A5282C] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-xs text-[#5A5652] font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Bottom line */}
              <div className="mt-8 pt-4 border-t border-[#EAE4DC]">
                <div className="h-[2px] w-8 bg-[#D5CEBF] group-hover:w-full group-hover:bg-[#A5282C] transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
