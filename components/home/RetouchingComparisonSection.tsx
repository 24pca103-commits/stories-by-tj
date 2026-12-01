'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Sparkles, SlidersHorizontal, CheckCircle2, MoveHorizontal } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

export default function RetouchingComparisonSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="py-14 md:py-20 bg-[#FFFFFF] relative border-b border-[#EAE4DC] overflow-hidden">
      {/* Background Architectural Accent Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="w-full h-full bg-[radial-gradient(#171717_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          kicker="The Alchemy of Color"
          title="Master Retouching & Film Color Grading"
          subtitle="Drag the slider to discover our proprietary European fine-art grading process: turning raw sensor captures into timeless, painterly heirlooms."
        />

        {/* Comparison Showcase Container */}
        <div className="mt-12 max-w-5xl mx-auto">
          {/* Top Metadata Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 px-2 text-xs uppercase tracking-[0.2em] font-mono text-[#7A746E]">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-neutral-400" />
              <span>Left: Standard Raw Digital Capture</span>
            </div>
            <div className="flex items-center space-x-2 text-[#A5282C] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Right: Stories by TJ 35mm Master Film Grade</span>
            </div>
          </div>

          {/* Interactive Split-Screen Viewer */}
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative w-full h-[520px] sm:h-[640px] md:h-[720px] overflow-hidden border border-[#DCD5CB] shadow-2xl cursor-ew-resize select-none bg-neutral-900"
          >
            {/* Stationary Unclipped Badges (Always fully visible, never cut off) */}
            <div className="absolute top-3 left-3 sm:top-5 sm:left-5 z-30 px-2 sm:px-3.5 py-1 sm:py-1.5 bg-[#171717]/90 backdrop-blur-md border border-white/20 text-neutral-200 text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] font-medium shadow-xl pointer-events-none flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
              <span>Raw Sensor Log</span>
            </div>

            <div className="absolute top-3 right-3 sm:top-5 sm:right-5 z-30 px-2 sm:px-3.5 py-1 sm:py-1.5 bg-[#A5282C]/95 backdrop-blur-md border border-white/25 text-white text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] font-medium shadow-xl pointer-events-none flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>TJ Master Film Grade</span>
            </div>

            {/* Layer 1: "Graded" Masterpiece (Full Image Behind - Right Side Revealed) */}
            <div className="absolute inset-0">
              <Image
                src="/images/instagram/tj_insta_1.jpg"
                alt="Stories by TJ Signature Master Grade"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-cover object-top scale-[1.08] filter saturate-[1.15] contrast-[1.05] brightness-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Layer 2: "Raw Flat Digital" (Left Side Revealed - Exact Same Dimensions using clip-path) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                WebkitClipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
              }}
            >
              <Image
                src="/images/instagram/tj_insta_1.jpg"
                alt="Raw Camera Capture"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="object-cover object-top scale-[1.08] filter saturate-[0.6] contrast-[0.85] brightness-[0.92]"
              />
              <div className="absolute inset-0 bg-neutral-900/10 pointer-events-none" />
            </div>

            {/* Draggable Divider Line & Luxury Crimson Grip */}
            <div
              className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              style={{ left: `calc(${sliderPosition}% - 2px)` }}
            >
              {/* Center Circular Luxury Grip */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#171717] border-2 border-[#A5282C] shadow-2xl flex items-center justify-center text-white transition-transform duration-150 hover:scale-110 active:scale-95">
                <MoveHorizontal className="w-5 h-5 text-[#A5282C]" />
              </div>
            </div>
          </div>

          {/* Under-Viewer Guide Bar */}
          <div className="mt-4 flex items-center justify-between text-xs text-[#5A5652] bg-[#FAF8F5] px-5 py-3 border border-[#EAE4DC]">
            <span className="font-serif italic text-sm text-[#171717]">
              "Where Every Frame Becomes Forever."
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#A5282C] font-medium">
              Drag divider horizontally to inspect 35mm film tonality
            </span>
          </div>

          {/* 3 Technical Hallmarks Below */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="p-6 bg-[#FAF8F5] border border-[#EAE4DC] space-y-2 hover:border-[#A5282C] transition-colors">
              <div className="flex items-center space-x-2 text-[#A5282C]">
                <CheckCircle2 className="w-4 h-4" />
                <h4 className="font-serif text-base text-[#171717] font-medium">Authentic Skin Tonality</h4>
              </div>
              <p className="text-xs text-[#5C5751] leading-relaxed">
                Micro-contrast balancing and velvety skin tones inspired by traditional European darkroom chemistry.
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] border border-[#EAE4DC] space-y-2 hover:border-[#A5282C] transition-colors">
              <div className="flex items-center space-x-2 text-[#A5282C]">
                <CheckCircle2 className="w-4 h-4" />
                <h4 className="font-serif text-base text-[#171717] font-medium">35mm Kodak Portra Emulation</h4>
              </div>
              <p className="text-xs text-[#5C5751] leading-relaxed">
                Subtle halation in golden highlights, soft shadow rolloff, and organic cinematic grain structure.
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] border border-[#EAE4DC] space-y-2 hover:border-[#A5282C] transition-colors">
              <div className="flex items-center space-x-2 text-[#A5282C]">
                <CheckCircle2 className="w-4 h-4" />
                <h4 className="font-serif text-base text-[#171717] font-medium">Couture Magazine Polish</h4>
              </div>
              <p className="text-xs text-[#5C5751] leading-relaxed">
                Every wedding story image receives bespoke frequency separation and non-destructive architectural straightening.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
