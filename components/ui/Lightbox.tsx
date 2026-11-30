'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Tag } from 'lucide-react';
import { PortfolioItem } from '@/types';

interface LightboxProps {
  item: PortfolioItem | null;
  items: PortfolioItem[];
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newItem: PortfolioItem) => void;
}

export default function Lightbox({
  item,
  items,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, item, items]);

  if (!isOpen || !item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);
  const totalCount = items.length;

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + totalCount) % totalCount;
    onNavigate(items[prevIndex]);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % totalCount;
    onNavigate(items[nextIndex]);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl animate-in fade-in duration-300 select-none"
      onClick={onClose}
    >
      {/* Top Bar with Brand & Actions */}
      <div 
        className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-50 bg-gradient-to-b from-black/80 to-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-[#A5282C]" />
          <span className="text-xs uppercase tracking-[0.25em] text-neutral-200 font-mono font-medium">
            STORIES BY TJ • {currentIndex + 1} of {totalCount}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#A5282C] text-neutral-400 hover:text-white transition-all focus:outline-none"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Prev / Next Buttons */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        className="absolute left-2 sm:left-4 md:left-8 z-50 p-2 sm:p-3 rounded-full bg-black/60 border border-white/20 hover:border-[#A5282C] text-white hover:bg-[#A5282C] hover:text-white transition-all transform hover:scale-110 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
        aria-label="Previous photograph"
      >
        <ChevronLeft className="w-5 sm:w-6 h-5 sm:h-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="absolute right-2 sm:right-4 md:right-8 z-50 p-2 sm:p-3 rounded-full bg-black/60 border border-white/20 hover:border-[#A5282C] text-white hover:bg-[#A5282C] hover:text-white transition-all transform hover:scale-110 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
        aria-label="Next photograph"
      >
        <ChevronRight className="w-5 sm:w-6 h-5 sm:h-6" />
      </button>

      {/* Main Image Frame */}
      <div 
        className="relative max-w-5xl max-h-[85vh] w-full mx-auto px-4 sm:px-6 flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-[50vh] sm:h-[65vh] shadow-[0_0_50px_rgba(0,0,0,0.9)] border border-neutral-800">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
            className="object-contain"
          />
        </div>

        {/* Image Caption & Meta */}
        <div className="w-full mt-4 flex flex-col md:flex-row md:items-center justify-between text-left gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#FFD6D8] border border-[#A5282C]/60 bg-[#A5282C]/20 px-2 py-0.5">
                {item.categoryLabel}
              </span>
              {item.location && (
                <span className="text-xs text-neutral-300 flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-[#A5282C]" />
                  <span>{item.location}</span>
                </span>
              )}
            </div>
            <h3 className="font-serif text-lg md:text-xl text-white tracking-wide mt-1">
              {item.title}
            </h3>
            {item.description && (
              <p className="text-xs text-neutral-400 max-w-2xl mt-1 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>

          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 self-start md:self-center">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] text-neutral-400 bg-neutral-900 border border-neutral-800 px-2.5 py-1 uppercase tracking-wider"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
