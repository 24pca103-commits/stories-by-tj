import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin, Quote, ArrowUpRight } from 'lucide-react';
import { WEDDING_STORIES_DATA, STUDIO_INFO } from '@/data/studioData';

export const metadata = {
  title: `Real Wedding Stories & Journals | ${STUDIO_INFO.name}`,
  description: 'Step inside real couple journals documented by TJ — Lake Como, Paris châteaux, and Tuscan vineyards immortalized in cinematic romance.',
};

export default function WeddingStoriesPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-[#171717]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10 md:pb-12">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
          Stories by TJ • Love in Focus
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
          Wedding <span className="gold-gradient-text">Stories</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          Intimate visual memoirs from grand European estates, historic basilicas, and sun-drenched coastal sanctuaries captured by TJ.
        </p>
      </div>

      {/* Stories Editorial Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-14">
        {WEDDING_STORIES_DATA.map((story) => (
          <article
            key={story.id}
            id={story.slug}
            className="p-5 sm:p-10 md:p-14 bg-white border border-[#EAE4DC] shadow-md hover:shadow-xl transition-shadow space-y-7 sm:space-y-10"
          >
            {/* Story Header */}
            <div className="space-y-4 max-w-3xl mx-auto lg:mx-0 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-[11px] sm:text-xs text-[#A5282C] uppercase tracking-widest font-medium font-mono">
                <span className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{story.location}</span>
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center space-x-1.5 text-[#5A5652]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{story.date}</span>
                </span>
              </div>

              <h2 className="text-center lg:text-left font-serif text-3xl sm:text-4xl md:text-5xl text-[#171717] font-normal leading-tight">
                {story.couple}: {story.title}
              </h2>

              <p className="text-xs uppercase tracking-widest text-[#7E1E22] font-mono">
                Vibe: {story.vibe}
              </p>
            </div>

            {/* Hero Cover Image */}
            <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full border border-[#EAE4DC] overflow-hidden shadow-lg">
              <Image
                src={story.coverImage}
                alt={story.title}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              
              <div className="hidden sm:block absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md border border-[#EAE4DC] max-w-xl shadow-md text-[#171717]">
                <p className="text-xs font-light text-[#3A3836]">
                  <strong className="text-[#171717] font-semibold">Ceremony Details:</strong> {story.ceremonyDetails}
                </p>
              </div>
            </div>
            <p className="sm:hidden -mt-3 p-4 bg-[#FAF8F5] border border-[#EAE4DC] text-xs font-light text-[#3A3836] leading-relaxed">
              <strong className="text-[#171717] font-semibold">Ceremony Details:</strong> {story.ceremonyDetails}
            </p>

            {/* Story Synopsis & Quote */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm sm:text-base text-[#3A3836] font-light leading-relaxed">
                  {story.synopsis}
                </p>
              </div>

              <div className="lg:col-span-5 p-6 bg-[#FAF8F5] border-l-2 border-[#A5282C] space-y-3">
                <Quote className="w-6 h-6 text-[#A5282C]" />
                <p className="font-serif italic text-sm text-[#171717] leading-relaxed">
                  "{story.quote}"
                </p>
                <p className="text-xs uppercase tracking-wider text-[#A5282C] font-semibold font-mono">
                  — {story.couple}
                </p>
              </div>
            </div>

            {/* Story Photo Mosaic */}
            <div className="space-y-3">
              <p className="text-center sm:text-left text-[11px] uppercase tracking-widest text-[#5A5652] font-medium font-mono">
                Photo Journal Highlights:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {story.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-[4/5] border border-[#EAE4DC] overflow-hidden group shadow-sm"
                  >
                    <Image
                      src={img}
                      alt={`${story.couple} still ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Inquire Call */}
            <div className="pt-6 border-t border-[#EAE4DC] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
              <span className="text-xs text-[#5A5652] font-light">
                Inspired by {story.couple}'s celebration?
              </span>
              <Link
                href={`/booking?notes=Inspired by ${encodeURIComponent(story.couple)}`}
                className="inline-flex items-center space-x-2 py-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#A5282C] hover:text-[#171717]"
              >
                <span>Plan Your Story with TJ</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
