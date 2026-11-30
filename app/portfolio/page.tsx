'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { 
  Eye, 
  MapPin, 
  Search, 
  Sparkles, 
  SlidersHorizontal, 
  BookOpen, 
  Grid3X3, 
  Film, 
  ArrowUpRight, 
  Camera,
  Calendar,
  Heart
} from 'lucide-react';
import Lightbox from '@/components/ui/Lightbox';
import { PORTFOLIO_ITEMS } from '@/data/studioData';
import { PortfolioItem, PhotographyCategory } from '@/types';

const CATEGORY_TABS: { label: string; value: 'all' | PhotographyCategory }[] = [
  { label: 'All Stories', value: 'all' },
  { label: 'Royal Weddings', value: 'wedding' },
  { label: 'Pre-Wedding', value: 'pre-wedding' },
  { label: 'Bridal Portraits', value: 'portrait' },
  { label: 'Festive Couture', value: 'fashion' },
  { label: 'Sacred Rituals', value: 'event' },
  { label: 'Heirloom Jewelry', value: 'commercial' },
];

type ViewMode = 'lookbook' | 'masonry' | 'filmstrip';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | PhotographyCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('lookbook');
  const [selectedPhoto, setSelectedPhoto] = useState<PortfolioItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Filtered by category and search keyword
  const filteredItems = useMemo(() => {
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.client?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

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
    <div className="bg-[#FAF8F5] min-h-screen pt-28 pb-28 text-[#171717] selection:bg-[#A5282C] selection:text-white">
      
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#A5282C]/10 border border-[#A5282C]/20 rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#A5282C]" />
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#A5282C] font-semibold">
            Stories by TJ Master Archives
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal uppercase tracking-tight">
          Curated <span className="italic font-light text-[#A5282C]">Portfolio</span>
        </h1>
        
        <p className="mt-4 text-xs sm:text-sm md:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          An editorial tapestry of South Indian heritage celebrations, sacred rituals, and candid emotions documented on medium format & 35mm master film.
        </p>
      </div>

      {/* Spotlight Feature Showcase (High-End Magazine Cover Spread) */}
      {spotlightItem && activeCategory === 'all' && !searchQuery && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div 
            onClick={() => handleOpenLightbox(spotlightItem)}
            className="group relative cursor-pointer overflow-hidden bg-neutral-900 border border-[#EAE4DC] shadow-2xl h-[460px] sm:h-[540px] lg:h-[620px] transition-all duration-700"
          >
            <Image
              src={spotlightItem.imageUrl}
              alt={spotlightItem.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-1000 ease-out brightness-[0.88] group-hover:brightness-[0.95]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

            {/* Top Badge */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white z-10">
              <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-mono uppercase tracking-widest text-neutral-200">
                Editorial Spotlight • Issue No. 24
              </span>
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#A5282C] group-hover:border-[#A5282C] transition-all">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            {/* Bottom Story Overlaid */}
            <div className="absolute bottom-8 left-6 sm:left-10 right-6 sm:right-10 text-white z-10 max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FFD6D8] block mb-2">
                {spotlightItem.categoryLabel} • {spotlightItem.location}
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-light text-white leading-tight mb-3">
                {spotlightItem.title}
              </h2>
              {spotlightItem.description && (
                <p className="text-xs sm:text-sm text-neutral-200 font-light leading-relaxed line-clamp-2">
                  {spotlightItem.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sticky Interactive Filter & Layout Controls Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-white border border-[#EAE4DC] p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-5">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 w-full lg:w-auto">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveCategory(tab.value)}
                  className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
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

          {/* Right Tools: View Mode Toggle & Search */}
          <div className="flex items-center space-x-4 w-full lg:w-auto justify-between lg:justify-end">
            
            {/* View Mode Switcher */}
            <div className="inline-flex items-center border border-[#E0D9CE] bg-[#FAF8F5] p-1">
              <button
                type="button"
                onClick={() => setViewMode('lookbook')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-all ${
                  viewMode === 'lookbook'
                    ? 'bg-[#171717] text-white font-medium shadow-sm'
                    : 'text-[#6A645E] hover:text-black'
                }`}
                title="Editorial Lookbook Spread"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Lookbook</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('masonry')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-all ${
                  viewMode === 'masonry'
                    ? 'bg-[#171717] text-white font-medium shadow-sm'
                    : 'text-[#6A645E] hover:text-black'
                }`}
                title="Waterfall Masonry"
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Masonry</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('filmstrip')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-all ${
                  viewMode === 'filmstrip'
                    ? 'bg-[#171717] text-white font-medium shadow-sm'
                    : 'text-[#6A645E] hover:text-black'
                }`}
                title="Cinematic Filmstrip"
              >
                <Film className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Filmstrip</span>
              </button>
            </div>

            {/* Keyword Search */}
            <div className="relative w-44 sm:w-56">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories..."
                className="w-full bg-[#FAF8F5] border border-[#E0D9CE] pl-9 pr-3 py-1.5 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Results Counter & Active Filter Pills */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#5A5652] font-mono">
          <span>{filteredItems.length} Photographs Documented</span>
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

      {/* =========================================================================
          VIEW MODE 1: EDITORIAL LOOKBOOK (Asymmetric Fashion Magazine Spread)
          ========================================================================= */}
      {viewMode === 'lookbook' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredItems.map((item, index) => {
            const isEven = index % 2 === 0;
            const isFullBleed = index % 5 === 0;

            if (isFullBleed) {
              return (
                <div
                  key={item.id}
                  onClick={() => handleOpenLightbox(item)}
                  className="group cursor-pointer relative bg-white border border-[#EAE4DC] p-4 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-500"
                >
                  <div className="relative h-[480px] sm:h-[600px] w-full overflow-hidden bg-neutral-900">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="100vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />
                    
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-white border border-white/20">
                      35mm Master Grade • 1/{125}s
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FFD6D8] block mb-1">
                          {item.categoryLabel}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl text-white">
                          {item.title}
                        </h3>
                        {item.client && (
                          <p className="text-xs text-neutral-300 font-light mt-1">Couple: {item.client}</p>
                        )}
                      </div>
                      <div className="flex items-center space-x-1.5 text-xs text-[#FFD6D8] uppercase tracking-wider font-mono">
                        <Eye className="w-4 h-4" />
                        <span>Inspect Frame</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(item)}
                className={`group cursor-pointer flex flex-col ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-8 lg:gap-14 bg-white border border-[#EAE4DC] p-6 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-500`}
              >
                {/* Visual Frame */}
                <div className="w-full lg:w-7/12 relative h-[380px] sm:h-[480px] overflow-hidden bg-neutral-900">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />
                  
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/70 backdrop-blur-md text-[10px] font-mono text-white">
                    {item.location}
                  </div>
                </div>

                {/* Editorial Story Text */}
                <div className="w-full lg:w-5/12 space-y-4 text-left">
                  <div className="inline-flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#A5282C]" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#A5282C] font-semibold">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#171717] font-normal leading-tight group-hover:text-[#A5282C] transition-colors">
                    {item.title}
                  </h3>

                  {item.client && (
                    <div className="text-xs font-serif italic text-[#5A5652]">
                      Featuring {item.client}
                    </div>
                  )}

                  {item.description && (
                    <p className="text-xs sm:text-sm text-[#5A5652] font-light leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-[#FAF8F5] border border-[#EAE4DC] text-[10px] font-mono text-[#6A645E]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 flex items-center space-x-2 text-xs uppercase tracking-wider text-[#A5282C] font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Enlarge Proof</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =========================================================================
          VIEW MODE 2: MASONRY WATERFALL (Natural Proportions Grid)
          ========================================================================= */}
      {viewMode === 'masonry' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(item)}
                className="group cursor-pointer break-inside-avoid relative overflow-hidden bg-white border border-[#EAE4DC] shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className={`relative w-full ${idx % 3 === 0 ? 'h-[500px]' : idx % 2 === 0 ? 'h-[360px]' : 'h-[440px]'} overflow-hidden bg-neutral-900`}>
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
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
        </div>
      )}

      {/* =========================================================================
          VIEW MODE 3: CINEMATIC FILMSTRIP (Wide Cinematic Reels)
          ========================================================================= */}
      {viewMode === 'filmstrip' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              className="group cursor-pointer bg-neutral-950 text-white p-4 sm:p-6 border border-neutral-800 shadow-xl hover:border-[#A5282C] transition-all flex flex-col md:flex-row items-center gap-6"
            >
              <div className="w-full md:w-1/2 relative h-64 sm:h-80 overflow-hidden bg-black">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/80 text-[10px] font-mono text-neutral-300 border border-white/20">
                  FRAME #{String(idx + 1).padStart(2, '0')}
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FFD6D8]">
                  {item.categoryLabel} • {item.year || '2024'}
                </span>
                <h3 className="text-2xl font-serif text-white group-hover:text-[#FFD6D8] transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center space-x-2 text-xs text-neutral-400 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[#A5282C]" />
                  <span>{item.location}</span>
                </div>
                {item.description && (
                  <p className="text-xs text-neutral-300 font-light leading-relaxed">
                    {item.description}
                  </p>
                )}
                <div className="pt-2 text-xs text-[#A5282C] font-semibold uppercase tracking-wider flex items-center space-x-1">
                  <span>Open Medium-Format Film Proof</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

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
