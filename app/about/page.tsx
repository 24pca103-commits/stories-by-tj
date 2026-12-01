import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Camera, Heart, Globe, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { STUDIO_INFO, TEAM_MEMBERS } from '@/data/studioData';

export const metadata = {
  title: `About Stories by TJ | ${STUDIO_INFO.name}`,
  description: 'The philosophy, history, and international wedding storytellers behind Stories by TJ.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-[72px] sm:pt-[76px] pb-14 md:pb-16 text-[#171717]">
      {/* Header Banner — starts directly under the fixed navbar */}
      <div className="relative pt-10 pb-12 md:pt-12 md:pb-14 border-b border-[#EAE4DC] overflow-hidden bg-white">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
            Stories by TJ • Heritage & Vision
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
            Where Moments Become <span className="gold-gradient-text">Forever</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
            Founded by TJ, Stories by TJ has redefined modern wedding storytelling by treating life’s grandest milestones as emotional, heartfelt works of art.
          </p>
        </div>
      </div>

      {/* Main Story & Philosophy */}
      <section className="py-14 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none border border-[#E2DBD1] shadow-xl bg-white p-2">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85"
                  alt="TJ - Founder & Storyteller"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md border border-[#E2DBD1] shadow-lg">
                <p className="font-serif text-lg text-[#171717] font-semibold">TJ</p>
                <p className="text-[10px] uppercase tracking-widest text-[#7E1E22] font-mono">
                  Founder & Principal Storyteller
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <span className="w-6 h-[1px] bg-[#A5282C]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
                The Story Behind the Lens
              </span>
            </div>

            <h2 className="text-center lg:text-left font-serif text-3xl sm:text-4xl text-[#171717] font-normal leading-tight">
              Real Moments, Natural Light.
            </h2>

            <p className="text-sm text-[#3A3836] font-light leading-relaxed">
              With over 14 years of experience photographing weddings and events across 4 countries, TJ started Stories by TJ with a simple goal: photos that feel as real and emotional years from now as they did on the day.
            </p>

            <p className="text-sm text-[#5A5652] font-light leading-relaxed">
              We cover events across Tamil Nadu and travel for destination shoots. Instead of forced poses, we help you feel comfortable so every natural laugh, tear and hug is captured.
            </p>

            {/* Key Milestones */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#EAE4DC]">
              <div className="p-4 bg-white border border-[#EAE4DC] shadow-sm">
                <p className="text-3xl font-serif text-[#A5282C] font-semibold">900+</p>
                <p className="text-xs text-[#5A5652] uppercase tracking-wider mt-1">Weddings Captured</p>
              </div>
              <div className="p-4 bg-white border border-[#EAE4DC] shadow-sm">
                <p className="text-3xl font-serif text-[#A5282C] font-semibold">4</p>
                <p className="text-xs text-[#5A5652] uppercase tracking-wider mt-1">Countries Covered</p>
              </div>
              <div className="p-4 bg-white border border-[#EAE4DC] shadow-sm">
                <p className="text-3xl font-serif text-[#A5282C] font-semibold">100%</p>
                <p className="text-xs text-[#5A5652] uppercase tracking-wider mt-1">Hand Edited</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Standards */}
      <section className="py-14 md:py-16 bg-white border-y border-[#EAE4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Our Equipment"
            title="Professional Equipment & Editing"
            subtitle="Good photos need reliable gear. We use professional full-frame cameras, quality lenses and backup systems at every event."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-8 bg-[#FAF8F5] border border-[#EAE4DC] space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white border border-[#A5282C] flex items-center justify-center text-[#A5282C] shadow-sm">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#171717]">Professional Cameras</h3>
              <p className="text-xs text-[#5A5652] font-light leading-relaxed">
                We shoot on full-frame Sony and Leica cameras for sharp detail, beautiful background blur and files large enough for wall prints.
              </p>
            </div>

            <div className="p-8 bg-[#FAF8F5] border border-[#EAE4DC] space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white border border-[#A5282C] flex items-center justify-center text-[#A5282C] shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#171717]">Artisan Color Grading</h3>
              <p className="text-xs text-[#5A5652] font-light leading-relaxed">
                Every image is graded individually upon color-calibrated monitors. We preserve authentic skin tones and natural wedding florals without heavy fake filters.
              </p>
            </div>

            <div className="p-8 bg-[#FAF8F5] border border-[#EAE4DC] space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-white border border-[#A5282C] flex items-center justify-center text-[#A5282C] shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl text-[#171717]">Triple Redundancy Vault</h3>
              <p className="text-xs text-[#5A5652] font-light leading-relaxed">
                Your precious memories are captured with dual-card in-camera backups, cloned to encrypted SSDs on site, and mirrored to secure cloud vaults that same evening.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Prompt */}
      <div className="pt-14 text-center">
        <Link
          href="/booking"
          className="inline-flex items-center space-x-2 px-9 py-4 bg-[#171717] hover:bg-[#A5282C] text-white text-xs uppercase tracking-[0.22em] font-semibold transition-all shadow-xl"
        >
          <span>Schedule a Consultation with TJ</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
