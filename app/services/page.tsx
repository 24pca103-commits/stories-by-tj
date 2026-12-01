import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowUpRight, Sparkles } from 'lucide-react';
import EventCategoryGrid from '@/components/ui/EventCategoryGrid';
import { SERVICES_DATA, STUDIO_INFO } from '@/data/studioData';

export const metadata = {
  title: `Photography Services | ${STUDIO_INFO.name}`,
  description: 'Wedding, pre-wedding, event, portrait, fashion and product photography services by Stories by TJ in Coimbatore.',
};

export default function ServicesPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-[#171717]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10 md:pb-12">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
          Stories by TJ Services
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
          Photography <span className="gold-gradient-text">Services</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          From weddings and family functions to portraits and product shoots — here is everything we photograph.
        </p>
      </div>

      {/* All 18 event types we photograph */}
      <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 md:mb-16 scroll-mt-28">
        <div className="text-center mb-8">
          <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">Events We Cover</span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#171717] mt-2">18 Types of Photography</h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5A5652] font-light">Tap any event to send us an enquiry.</p>
        </div>
        <EventCategoryGrid />
      </section>

      {/* Main Services in Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">Packages & Details</span>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#171717] mt-2">Our Main Services</h2>
      </div>

      {/* Services List with Alternating Editorial Layouts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 md:space-y-10">
        {SERVICES_DATA.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={service.id}
              id={service.id}
              className="scroll-mt-32 p-5 sm:p-10 lg:p-12 bg-white border border-[#EAE4DC] hover:border-[#A5282C] transition-all duration-500 shadow-sm hover:shadow-xl"
            >
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`}>
                
                {/* Image Showcase */}
                <div className={`lg:col-span-6 relative aspect-[4/3] w-full border border-[#EAE4DC] overflow-hidden group ${
                  !isEven ? 'lg:order-2' : ''
                }`}>
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    style={{ objectPosition: service.heroPosition ?? 'center 25%' }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-4 left-4 px-4 py-2 bg-white/95 backdrop-blur-md border border-[#EAE4DC] shadow-md">
                    <span className="text-[10px] uppercase tracking-widest text-[#5A5652] block font-mono">
                      Starting From
                    </span>
                    <span className="font-serif text-xl text-[#A5282C] font-semibold">
                      {service.startingPrice}
                    </span>
                  </div>
                </div>

                {/* Service Details */}
                <div className={`lg:col-span-6 space-y-5 ${!isEven ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center justify-center lg:justify-start space-x-2">
                    <span className="w-5 h-[1px] bg-[#A5282C]" />
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#7E1E22] font-mono font-medium">
                      {service.title}
                    </span>
                  </div>

                  <h2 className="text-center lg:text-left font-serif text-2xl sm:text-3xl md:text-4xl text-[#171717] font-normal leading-tight">
                    {service.title}
                  </h2>

                  <p className="text-center lg:text-left text-xs sm:text-sm text-[#A5282C] font-serif italic">
                    "{service.tagline}"
                  </p>

                  <p className="text-xs sm:text-sm text-[#5A5652] font-light leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="space-y-2 pt-2">
                    <p className="text-[11px] uppercase tracking-widest text-[#171717] font-medium">
                      What You Get:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#3A3836]">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2 font-light">
                          <Check className="w-3.5 h-3.5 text-[#A5282C] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Link */}
                  <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      href={`/booking?category=${service.category}`}
                      className="px-5 sm:px-6 py-3 bg-[#171717] hover:bg-[#A5282C] text-white text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold transition-all inline-flex items-center space-x-2 shadow-md"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={`/portfolio?category=${service.category}`}
                      className="py-2 text-xs uppercase tracking-widest text-[#5A5652] hover:text-[#171717] transition-colors"
                    >
                      View Samples →
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Bespoke Production Callout */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 md:mt-16">
        <div className="p-8 sm:p-12 bg-white border border-[#A5282C]/40 shadow-xl text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#A5282C] mx-auto" />
          <h3 className="font-serif text-2xl sm:text-3xl text-[#171717]">
            Planning a Destination Wedding or Custom Project?
          </h3>
          <p className="text-xs sm:text-sm text-[#5A5652] max-w-xl mx-auto font-light leading-relaxed">
            TJ regularly plans multi-day weddings, destination travel and private portrait sessions. Tell us what you need and we will plan it with you.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-6 sm:px-8 py-3.5 bg-[#171717] hover:bg-[#A5282C] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-md"
            >
              <span>Schedule Direct Discussion with TJ</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
