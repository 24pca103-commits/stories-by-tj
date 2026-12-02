'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, MessageCircle, Sparkles, X } from 'lucide-react';
import {
  EVENT_CATEGORIES,
  SERVICES_DATA,
  type EventCategory,
  type EventGroup,
} from '@/data/studioData';
import {
  GROUPS,
  enquiryHref,
  getSafeObjectPosition,
  whatsappEnquiryHref,
} from '@/components/services/servicesShared';

export default function ServicesContent() {
  const [activeGroup, setActiveGroup] = useState<'all' | EventGroup>('all');
  const [selectedShoot, setSelectedShoot] = useState<EventCategory | null>(null);

  useEffect(() => {
    if (!selectedShoot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedShoot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedShoot]);

  const visibleShoots = useMemo(() => {
    if (activeGroup === 'all') return EVENT_CATEGORIES;
    return EVENT_CATEGORIES.filter((e) => e.group === activeGroup);
  }, [activeGroup]);

  const relatedService = useMemo(() => {
    if (!selectedShoot) return null;
    if (selectedShoot.group === 'weddings') {
      return selectedShoot.id === 'pre-wedding'
        ? SERVICES_DATA.find((s) => s.category === 'pre-wedding')
        : SERVICES_DATA.find((s) => s.category === 'wedding');
    }
    if (selectedShoot.group === 'ceremonies' || selectedShoot.group === 'family') {
      return SERVICES_DATA.find((s) => s.category === 'event');
    }
    if (selectedShoot.id === 'fashion') {
      return SERVICES_DATA.find((s) => s.category === 'fashion');
    }
    return SERVICES_DATA.find((s) => s.category === 'portrait');
  }, [selectedShoot]);

  return (
    <div className="bg-[#FAF8F5] text-[#171717] pt-24 md:pt-28 pb-16">
      {/* Header & Category Filters */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#A5282C]/10 border border-[#A5282C]/20 rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#A5282C]" />
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#A5282C] font-semibold">
            Our Photography Services
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal uppercase tracking-tight">
          Services <span className="italic font-light text-[#A5282C]">Gallery</span>
        </h1>
        <p className="mt-3 text-xs sm:text-sm md:text-base text-[#5A5652] font-light max-w-2xl mx-auto">
          Browse our 17 photography offerings in a balanced gallery grid. Tap any frame to see
          shoot details, deliverables and book your date.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveGroup('all')}
            className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.2em] transition-all cursor-pointer ${
              activeGroup === 'all'
                ? 'bg-[#171717] text-white'
                : 'bg-white text-[#5A5652] border border-[#E4DDD4] hover:border-[#A5282C]'
            }`}
          >
            All ({EVENT_CATEGORIES.length})
          </button>
          {GROUPS.map((g) => {
            const count = EVENT_CATEGORIES.filter((e) => e.group === g.id).length;
            const active = activeGroup === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroup(g.id)}
                className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.2em] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#A5282C] text-white'
                    : 'bg-white text-[#5A5652] border border-[#E4DDD4] hover:border-[#A5282C]'
                }`}
              >
                {g.shortTitle} ({count})
              </button>
            );
          })}
        </div>
      </header>

      {/* Uniform Even Event Grid */}
      <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleShoots.map((ev, idx) => {
            const groupLabel = GROUPS.find((g) => g.id === ev.group)?.title;
            return (
              <div
                key={ev.id}
                onClick={() => setSelectedShoot(ev)}
                className="group cursor-pointer relative overflow-hidden bg-neutral-900 border border-[#EAE4DC] shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden">
                  {ev.image && (
                    <Image
                      src={ev.image}
                      alt={ev.title}
                      fill
                      priority={idx < 3}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      style={{ objectPosition: getSafeObjectPosition(ev.id, ev.imagePosition) }}
                      className="object-cover origin-top group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 opacity-90 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white opacity-85 group-hover:opacity-100 group-hover:bg-[#A5282C] group-hover:border-[#A5282C] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#FFD6D8]">
                      {groupLabel}
                    </span>
                    <h2 className="mt-1 font-serif text-2xl leading-tight">{ev.title}</h2>
                    <p className="mt-1.5 text-xs text-neutral-200 font-light line-clamp-2 opacity-95 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                      {ev.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Service Lightbox Modal */}
      {selectedShoot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedShoot.title}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedShoot(null)}
        >
          <div
            className="bg-[#FAF8F5] text-[#171717] max-w-4xl w-full max-h-[88dvh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 shadow-2xl border border-white/15 relative my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedShoot(null)}
              aria-label="Close service preview"
              className="sticky md:absolute top-3 right-3 ml-auto z-20 w-9 h-9 bg-[#171717] text-white hover:bg-[#A5282C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-6 relative aspect-[4/5] md:aspect-auto md:min-h-[420px] bg-neutral-900">
              {selectedShoot.image && (
                <Image
                  src={selectedShoot.image}
                  alt={selectedShoot.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{
                    objectPosition: getSafeObjectPosition(
                      selectedShoot.id,
                      selectedShoot.imagePosition
                    ),
                  }}
                  className="object-cover"
                />
              )}
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#A5282C]">
                  {GROUPS.find((g) => g.id === selectedShoot.group)?.title}
                </span>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl">{selectedShoot.title}</h3>
                <p className="mt-3 text-sm text-[#5A5652] font-light leading-relaxed">
                  {selectedShoot.description}
                </p>

                {relatedService && (
                  <div className="mt-5 pt-4 border-t border-[#E4DDD4]">
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8A847E] mb-3">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-1.5">
                      {relatedService.deliverables.slice(0, 4).map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-[#4A4744]">
                          <Check className="w-3.5 h-3.5 text-[#A5282C] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={enquiryHref(selectedShoot.title)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                >
                  <span>Book This Shoot</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappEnquiryHref(selectedShoot.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#D4CCC2] bg-white hover:border-[#171717] text-xs uppercase tracking-[0.2em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
