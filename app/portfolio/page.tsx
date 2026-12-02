'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Search, Sparkles, ArrowUpRight } from 'lucide-react';
import Lightbox from '@/components/ui/Lightbox';
import { PORTFOLIO_ITEMS } from '@/data/studioData';
import { PortfolioItem, PhotographyCategory } from '@/types';

const CATEGORY_TABS: { label: string; value: 'all' | PhotographyCategory }[] = [
  { label: 'All Stories', value: 'all' },
  { label: 'Weddings', value: 'wedding' },
  { label: 'Pre-Wedding', value: 'pre-wedding' },
  { label: 'Portraits', value: 'portrait' },
  { label: 'Fashion', value: 'fashion' },
  { label: 'Events', value: 'event' },
  { label: 'Product', value: 'commercial' },
];

const VALID_CATEGORIES = CATEGORY_TABS.map((t) => t.value);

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

// useSearchParams needs a Suspense boundary for static rendering
export default function PortfolioPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F5]" />}>
      <PortfolioContent />
    </Suspense>
  );
}

function PortfolioContent() {
  // Honour links like /portfolio?category=wedding (services "View Samples", home categories)
  const searchParams = useSearchParams();
  const requested = searchParams.get('category') as 'all' | PhotographyCategory | null;
  const [activeCategory, setActiveCategory] = useState<'all' | PhotographyCategory>(
    requested && VALID_CATEGORIES.includes(requested) ? requested : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<PortfolioItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Filtered by category and search keyword
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        q === '' ||
        item.title.toLowerCase().includes(q) ||
        item.location?.toLowerCase().includes(q) ||
        item.client?.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleOpenLightbox = (item: PortfolioItem) => {
    setSelectedPhoto(item);
    setLightboxOpen(true);
  };

  // Hero Spotlight Story
  const spotlightItem = filteredItems[0] || PORTFOLIO_ITEMS[0];

  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-[#171717] selection:bg-[#A5282C] selection:text-white overflow-x-hidden">

      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-8 sm:pb-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#A5282C]/10 border border-[#A5282C]/20 rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#A5282C]" />
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#A5282C] font-semibold">
            Stories by TJ Portfolio
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#171717] font-normal uppercase tracking-tight">
          Our <span className="italic font-light text-[#A5282C]">Portfolio</span>
        </h1>

        <p className="mt-4 text-xs sm:text-sm md:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          A selection of our wedding, pre-wedding, portrait, event and product photography.
        </p>
      </div>

      {/* Spotlight Feature Showcase (Portrait-Safe Split so faces & turbans are never clipped) */}
      {spotlightItem && activeCategory === 'all' && !searchQuery && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
          <div
            onClick={() => handleOpenLightbox(spotlightItem)}
            className="group relative cursor-pointer overflow-hidden bg-[#141312] border border-[#EAE4DC] shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-700"
          >
            <div className="lg:col-span-6 relative aspect-[4/5] max-h-[580px] w-full overflow-hidden bg-neutral-900">
              <Image
                src={spotlightItem.imageUrl}
                alt={spotlightItem.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{
                  objectPosition: PORTFOLIO_SAFE_POS[spotlightItem.id] ?? 'center top',
                }}
                className="object-cover origin-top group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 bg-white/10 border border-white/20 text-[10px] font-mono uppercase tracking-widest text-[#FFD6D8]">
                  Featured Photo
                </span>
                <div className="w-10 h-10 shrink-0 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#A5282C] group-hover:border-[#A5282C] transition-all">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              <div className="my-8 space-y-3">
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-[#FFD6D8] block">
                  {spotlightItem.categoryLabel} • {spotlightItem.location}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-white leading-tight">
                  {spotlightItem.title}
                </h2>
                {spotlightItem.description && (
                  <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed max-w-lg">
                    {spotlightItem.description}
                  </p>
                )}
              </div>

              <div className="pt-5 border-t border-white/15 flex items-center justify-between text-xs font-mono text-neutral-300">
                <span>{spotlightItem.client}</span>
                <span className="text-[#FFD6D8] uppercase tracking-wider">Open Fullscreen ↗</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        <div className="bg-white border border-[#EAE4DC] p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 lg:gap-5">

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveCategory(tab.value)}
                  className={`px-3 sm:px-3.5 py-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#A5282C] text-white font-semibold shadow-sm'
                      : 'bg-[#FAF8F5] text-[#5A5652] hover:text-[#171717] hover:bg-[#F0EBE3] border border-[#E0D9CE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Keyword Search */}
          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stories..."
              className="w-full bg-[#FAF8F5] border border-[#E0D9CE] pl-9 pr-3 py-2 text-sm sm:text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
            />
          </div>
        </div>

        {/* Results Counter & Reset */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#5A5652] font-mono">
          <span>{filteredItems.length} Photos</span>
          {(activeCategory !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-[#A5282C] hover:underline font-semibold"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Uniform Even Portrait Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <p className="text-center text-sm text-[#5A5652] font-light py-16">
            No stories match your search. Try another keyword or category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(item)}
                className="group cursor-pointer relative overflow-hidden bg-white border border-[#EAE4DC] shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-900">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{
                      objectPosition: PORTFOLIO_SAFE_POS[item.id] ?? 'center top',
                    }}
                    className="object-cover origin-top group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  {/* Caption: always visible on touch screens, on hover for desktop */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFD6D8] block mb-1">
                      {item.categoryLabel}
                    </span>
                    <h4 className="font-serif text-lg text-white font-medium">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-neutral-300 font-light mt-0.5">
                      {item.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Component with Stories by TJ Branding */}
      <Lightbox
        item={selectedPhoto}
        items={filteredItems}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newItem) => setSelectedPhoto(newItem)}
      />
    </div>
  );
}
