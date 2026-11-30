'use client';

import React from 'react';
import Link from 'next/link';
import { Check, Sparkles, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { PACKAGES_DATA } from '@/data/studioData';

export default function PackagesSection() {
  return (
    <section className="py-24 md:py-32 bg-[#FAF8F5] relative border-b border-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Invest in Eternity"
          title="Signature Storytelling Collections"
          subtitle="Transparent commissions designed to preserve your milestones in bespoke grandeur. Customized multi-day estimates available upon request."
        />

        {/* 3 Packages Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mt-12">
          {PACKAGES_DATA.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between p-8 sm:p-10 bg-white border transition-all duration-500 ${
                pkg.isPopular
                  ? 'border-[#A5282C] shadow-[0_15px_40px_rgba(168,130,76,0.15)] lg:-translate-y-2'
                  : 'border-[#EAE4DC] hover:border-[#A5282C] hover:shadow-lg'
              }`}
            >
              {/* Popular Badge */}
              {pkg.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#A5282C] via-[#A5282C] to-[#7E1E22] text-white text-[10px] uppercase tracking-[0.25em] font-bold shadow-md flex items-center space-x-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{pkg.badge}</span>
                </div>
              )}

              <div>
                {/* Header */}
                <div className="border-b border-[#EAE4DC] pb-6 mb-6">
                  {!pkg.isPopular && pkg.badge && (
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#7E1E22] font-mono block mb-1">
                      {pkg.badge}
                    </span>
                  )}
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#171717] font-semibold">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#5A5652] mt-2 font-light leading-relaxed">
                    {pkg.tagline}
                  </p>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline space-x-3">
                    <span className="font-serif text-4xl text-[#171717] font-semibold">
                      {pkg.price}
                    </span>
                    {pkg.originalPrice && (
                      <span className="text-sm text-neutral-400 line-through">
                        {pkg.originalPrice}
                      </span>
                    )}
                    <span className="text-[11px] text-[#5A5652] uppercase tracking-wider">
                      / Commission
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7E1E22] mt-1 font-mono">
                    *Placeholder pricing subject to travel & date
                  </p>
                </div>

                {/* Scope Specs */}
                <div className="space-y-2.5 text-xs text-[#3A3836] pb-6 border-b border-[#EAE4DC] font-light">
                  <p><strong className="text-[#171717] font-medium">Duration:</strong> {pkg.duration}</p>
                  <p><strong className="text-[#171717] font-medium">Artists:</strong> {pkg.photographers}</p>
                  <p><strong className="text-[#171717] font-medium">Deliverables:</strong> {pkg.editedPhotos}</p>
                  <p><strong className="text-[#171717] font-medium">Turnaround:</strong> {pkg.turnaroundTime}</p>
                </div>

                {/* Features List */}
                <div className="pt-6 space-y-3">
                  <p className="text-[11px] uppercase tracking-widest text-[#171717] font-medium">
                    What Is Included:
                  </p>
                  <ul className="space-y-2.5">
                    {pkg.includes.map((inc, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5 text-xs text-[#5A5652] font-light">
                        <Check className="w-3.5 h-3.5 text-[#A5282C] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-6 border-t border-[#EAE4DC]">
                <Link
                  href={`/booking?package=${pkg.id}`}
                  className={`w-full py-3.5 px-6 flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 ${
                    pkg.isPopular
                      ? 'bg-[#171717] text-white hover:bg-[#A5282C] shadow-md'
                      : 'bg-white border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white'
                  }`}
                >
                  <span>Inquire for {pkg.name.split(' ')[0]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/packages"
            className="text-xs uppercase tracking-[0.2em] text-[#A5282C] hover:text-[#171717] hover:underline font-semibold"
          >
            Explore Complete Comparison Matrix & Custom Bespoke Add-ons →
          </Link>
        </div>
      </div>
    </section>
  );
}
