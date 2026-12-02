'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Sparkles, Eye } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Lightbox from '@/components/ui/Lightbox';
import { PORTFOLIO_ITEMS } from '@/data/studioData';
import { PortfolioItem, PhotographyCategory } from '@/types';

const FILTER_TABS: { label: string; value: 'all' | PhotographyCategory }[] = [
  { label: 'All Stories', value: 'all' },
  { label: 'Weddings', value: 'wedding' },
  { label: 'Pre-Wedding', value: 'pre-wedding' },
  { label: 'Portraits', value: 'portrait' },
  { label: 'Fashion', value: 'fashion' },
  { label: 'Commercial', value: 'commercial' },
];

const PORTFOLIO_SAFE_POS: Record<string, string> = {
  p1: 'center top',
  p2: 'center 30%',
  p3: 'center 15%',
  p4: 'center center',
  p5: 'center 8%',
  p6: 'center top',
  p7: 'center 15%',
  p8: 'center top',
  p9: 'center 8%',
  p10: 'center 4%',
  p11: 'center 15%',
  p12: 'center 6%',
};

export default function FeaturedPortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | PhotographyCategory>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<PortfolioItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lookbookIndex, setLookbookIndex] = useState(0);

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const handleOpenLightbox = (item: PortfolioItem) => {
    setSelectedPhoto(item);
    setLightboxOpen(true);
  };

  const currentLookbookItem = filteredItems[lookbookIndex % filteredItems.length] || filteredItems[0];

  return (
    <section className="py-14 md:py-20 bg-[#FAF8F5] relative border-b border-[#EAE4DC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Our Work"
          title="Featured Photography"
          subtitle="A selection of our recent wedding, portrait and event photography."
        />

        {/* Category Filters Bar & Lookbook Badge */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 pb-6 border-b border-[#E2DBD1]">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => {
                    setActiveCategory(tab.value);
                    setLookbookIndex(0);
                  }}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 min-h-[38px] flex items-center justify-center ${
                    isActive
                      ? 'bg-[#171717] text-white font-semibold shadow-md'
                      : 'bg-white text-[#4A4744] hover:text-[#171717] hover:bg-[#F2ECE1] border border-[#E2DBD1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Lookbook Badge */}
          <div className="flex items-center space-x-2 px-4 py-2 bg-[#171717] text-white border border-[#A5282C] text-xs uppercase tracking-wider font-semibold shadow-sm">
            <BookOpen className="w-3.5 h-3.5 text-[#A5282C]" />
            <span>LOOKBOOK</span>
          </div>
        </div>

        {/* ---------------- EDITORIAL LOOKBOOK SPREAD ---------------- */}
        <div className="bg-white border border-[#E2DBD1] shadow-xl p-6 sm:p-10 transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Portrait-Safe Masterpiece Photo */}
            <div 
              onClick={() => handleOpenLightbox(currentLookbookItem)}
              className="lg:col-span-6 relative aspect-[4/5] max-h-[580px] w-full mx-auto border border-[#E2DBD1] overflow-hidden cursor-pointer group shadow-lg bg-neutral-900"
            >
              <Image
                src={currentLookbookItem.imageUrl}
                alt={currentLookbookItem.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                style={{
                  objectPosition: PORTFOLIO_SAFE_POS[currentLookbookItem.id] ?? 'center top',
                }}
                className="object-cover origin-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Vintage Archival Stamp */}
              <div className="absolute top-6 left-6 z-10 px-3.5 py-1 bg-[#171717]/90 text-[#F5EAD9] text-[10px] uppercase tracking-[0.25em] font-mono border border-[#A5282C]/60">
                PHOTO #{currentLookbookItem.id.toUpperCase()}
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between text-white">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#F3D4D5] font-mono">
                    {currentLookbookItem.categoryLabel}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    {currentLookbookItem.title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg group-hover:bg-[#A5282C] group-hover:text-white transition-colors">
                  <Eye className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Storytelling & Detail Carousel */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#A5282C] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Featured Photo</span>
                </div>

                <h4 className="font-serif text-3xl sm:text-4xl text-[#171717] font-normal leading-tight">
                  {currentLookbookItem.title}
                </h4>

                <p className="text-sm text-[#5C5751] font-light leading-relaxed">
                  {currentLookbookItem.description || "Captured with natural light and candid moments, celebrating the real emotions of this sacred milestone."}
                </p>

                {/* Curated Details Box */}
                <div className="pt-4 border-t border-[#EAE4DC] grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-neutral-400 block text-[10px] uppercase">Destination</span>
                    <span className="text-[#171717] font-medium">{currentLookbookItem.location || 'Coimbatore, Tamil Nadu'}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[10px] uppercase">Year</span>
                    <span className="text-[#171717] font-medium">{currentLookbookItem.year || '2024'}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[10px] uppercase">Client</span>
                    <span className="text-[#171717] font-medium">{currentLookbookItem.client || 'Private Client'}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[10px] uppercase">Style</span>
                    <span className="text-[#A5282C] font-medium">Natural, warm colours</span>
                  </div>
                </div>
              </div>

              {/* Thumbnails of other works to quick-select */}
              <div className="pt-6 border-t border-[#EAE4DC] space-y-3">
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">
                  Select Photo ({lookbookIndex + 1} of {filteredItems.length}):
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {filteredItems.slice(0, 4).map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => setLookbookIndex(idx)}
                      className={`relative h-20 border cursor-pointer overflow-hidden transition-all ${
                        lookbookIndex === idx ? 'border-2 border-[#A5282C] scale-105 shadow-md' : 'border-[#E2DBD1] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        style={{
                          objectPosition: PORTFOLIO_SAFE_POS[item.id] ?? 'center top',
                        }}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View All Portfolio CTA Button */}
        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center space-x-2 px-10 py-4 border border-[#171717] bg-[#171717] text-white text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#A5282C] hover:border-[#A5282C] transition-all duration-300 shadow-xl group"
          >
            <span>View Full Portfolio</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>

      {/* Lightbox Component */}
      <Lightbox
        item={selectedPhoto}
        items={filteredItems}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newItem) => setSelectedPhoto(newItem)}
      />
    </section>
  );
}
