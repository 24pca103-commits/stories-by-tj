import React from 'react';
import Link from 'next/link';
import { Check, Sparkles, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { PACKAGES_DATA, STUDIO_INFO } from '@/data/studioData';

export const metadata = {
  title: `Packages & Investment | ${STUDIO_INFO.name}`,
  description: 'Transparent investment tiers for luxury destination weddings and storytelling commissions by TJ.',
};

export default function PackagesPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-24 md:pt-28 pb-14 md:pb-16 text-[#171717]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6 pb-10 md:pb-12">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
          Stories by TJ Investment
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
          Our <span className="gold-gradient-text">Packages</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          Artisanal commissions crafted to preserve the soul of your celebrations in physical and digital perfection. Custom multi-day packages available.
        </p>
      </div>

      {/* Main 3 Packages Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES_DATA.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between p-8 sm:p-10 bg-white border transition-all duration-500 ${
                pkg.isPopular
                  ? 'border-[#A5282C] shadow-[0_15px_40px_rgba(168,130,76,0.15)] lg:-translate-y-2'
                  : 'border-[#EAE4DC] hover:border-[#A5282C] hover:shadow-lg'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#A5282C] via-[#A5282C] to-[#7E1E22] text-white text-[10px] uppercase tracking-[0.25em] font-bold shadow-md flex items-center space-x-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{pkg.badge}</span>
                </div>
              )}

              <div>
                <div className="border-b border-[#EAE4DC] pb-6 mb-6 text-center lg:text-left">
                  {!pkg.isPopular && pkg.badge && (
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#7E1E22] font-mono block mb-1">
                      {pkg.badge}
                    </span>
                  )}
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#171717] font-semibold">
                    {pkg.name}
                  </h2>
                  <p className="text-xs text-[#5A5652] mt-2 font-light leading-relaxed">
                    {pkg.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline justify-center lg:justify-start space-x-3">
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
                <div className="space-y-2 text-xs text-[#3A3836] pb-6 border-b border-[#EAE4DC] font-light">
                  <p><strong className="text-[#171717] font-medium">Duration:</strong> {pkg.duration}</p>
                  <p><strong className="text-[#171717] font-medium">Lead Photographers:</strong> {pkg.photographers}</p>
                  <p><strong className="text-[#171717] font-medium">Hand-Retouched Heirlooms:</strong> {pkg.editedPhotos}</p>
                  <p><strong className="text-[#171717] font-medium">Turnaround Time:</strong> {pkg.turnaroundTime}</p>
                  <p><strong className="text-[#171717] font-medium">Ideal For:</strong> {pkg.idealFor}</p>
                </div>

                {/* Includes List */}
                <div className="pt-6 space-y-3">
                  <p className="text-[11px] uppercase tracking-widest text-[#171717] font-medium">
                    Deliverables & Inclusions:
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

              <div className="mt-8 pt-6 border-t border-[#EAE4DC]">
                <Link
                  href={`/booking?package=${pkg.id}`}
                  className={`w-full py-3.5 px-6 flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 ${
                    pkg.isPopular
                      ? 'bg-[#171717] text-white hover:bg-[#A5282C] shadow-md'
                      : 'bg-white border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white'
                  }`}
                >
                  <span>Commission {pkg.name.split(' ')[0]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Deliverables Matrix */}
        <div className="mt-14 md:mt-16 bg-white border border-[#EAE4DC] p-8 sm:p-12 overflow-x-auto shadow-sm">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#171717]">
              Detailed Deliverables Matrix
            </h3>
            <p className="text-xs text-[#5A5652] mt-2">
              Compare features across our three hallmark collections
            </p>
            <p className="text-[10px] uppercase tracking-wider text-[#A5282C] mt-1 sm:hidden">
              ← Swipe horizontally to view full matrix →
            </p>
          </div>

          <table className="w-full text-left text-xs min-w-[600px]">
            <thead>
              <tr className="border-b border-[#EAE4DC] text-[#A5282C] uppercase tracking-wider font-mono">
                <th className="py-4 font-medium">Deliverable Feature</th>
                <th className="py-4 font-medium">Silver Heritage</th>
                <th className="py-4 font-medium text-[#171717]">Gold Opulence</th>
                <th className="py-4 font-medium">Platinum Sovereign</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4DC] text-[#4A4744] font-light">
              <tr>
                <td className="py-3.5 text-[#171717] font-medium">Coverage Hours</td>
                <td className="py-3.5">6 Consecutive Hours</td>
                <td className="py-3.5 text-[#171717] font-medium">10 Consecutive Hours</td>
                <td className="py-3.5 text-[#A5282C] font-semibold">Multi-Day Unlimited</td>
              </tr>
              <tr>
                <td className="py-3.5 text-[#171717] font-medium">Lead Photographers</td>
                <td className="py-3.5">1 Master Principal</td>
                <td className="py-3.5 text-[#171717] font-medium">2 Master Photographers</td>
                <td className="py-3.5 text-[#A5282C] font-semibold">TJ + 2 Masters + Aerial</td>
              </tr>
              <tr>
                <td className="py-3.5 text-[#171717] font-medium">Aerial Drone Stills</td>
                <td className="py-3.5 text-neutral-400">Optional Add-on</td>
                <td className="py-3.5 text-[#171717] font-medium">Included</td>
                <td className="py-3.5 text-[#A5282C] font-semibold">Included (Multi-Flight)</td>
              </tr>
              <tr>
                <td className="py-3.5 text-[#171717] font-medium">Pre-Wedding Shoot</td>
                <td className="py-3.5 text-neutral-400">—</td>
                <td className="py-3.5 text-[#171717] font-medium">2-Hour Golden Hour</td>
                <td className="py-3.5 text-[#A5282C] font-semibold">Full-Day Destination Session</td>
              </tr>
              <tr>
                <td className="py-3.5 text-[#171717] font-medium">Handcrafted Italian Album</td>
                <td className="py-3.5 text-neutral-400">Optional Add-on</td>
                <td className="py-3.5 text-[#171717] font-medium">12x12 Linen (30 Spreads)</td>
                <td className="py-3.5 text-[#A5282C] font-semibold">14x14 Full Leather (50 Spreads)</td>
              </tr>
              <tr>
                <td className="py-3.5 text-[#171717] font-medium">Parent Companion Albums</td>
                <td className="py-3.5 text-neutral-400">—</td>
                <td className="py-3.5 text-[#171717] font-medium">2 Matching 8x8</td>
                <td className="py-3.5 text-[#A5282C] font-semibold">4 Custom Hardcovers</td>
              </tr>
              <tr>
                <td className="py-3.5 text-[#171717] font-medium">Worldwide Travel Inclusions</td>
                <td className="py-3.5 text-neutral-500">Custom Quote</td>
                <td className="py-3.5 text-neutral-500">Regional Included</td>
                <td className="py-3.5 text-[#A5282C] font-semibold">All Global Flights & Stays Included</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* FAQs */}
        <div className="mt-12 md:mt-14 max-w-4xl mx-auto space-y-6">
          <SectionHeading
            kicker="Clarity & Protocol"
            title="Investment Questions"
            subtitle="Important information regarding deposits, travel expenses, and custom timelines."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#5A5652] font-light">
            <div className="p-6 bg-white border border-[#EAE4DC] shadow-sm space-y-2">
              <h4 className="font-serif text-base text-[#171717] font-medium">How do booking deposits operate?</h4>
              <p className="leading-relaxed">
                To reserve your exclusive calendar date with TJ, an initial 30% retainer is placed alongside a signed mutual commission agreement. The remaining balance is split into structured milestone installments prior to your celebration.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#EAE4DC] shadow-sm space-y-2">
              <h4 className="font-serif text-base text-[#171717] font-medium">What is your turnaround timeframe?</h4>
              <p className="leading-relaxed">
                You receive a curated 50-image digital sneak peek within 48 hours for immediate social announcements. Your full high-resolution gallery and album proofs are delivered in 2 to 4 weeks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
