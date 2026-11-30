'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, X } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/SocialIcons';
import { STUDIO_INFO } from '@/data/studioData';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const pathname = usePathname();

  // Do not render floating social triggers on admin portal
  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }

  const defaultMessage = encodeURIComponent(
    `Hello TJ, I would like to inquire regarding availability and booking a photography session with Stories by TJ.`
  );
  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsapp}?text=${defaultMessage}`;
  const instagramUrl = STUDIO_INFO.socials.instagram;

  return (
    <aside aria-label="Quick Contact and Social Links" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-end flex-col space-y-2.5">
      {/* Quick Tooltip Popover */}
      {showTooltip && (
        <div className="mb-2 p-3.5 bg-white border border-[#E2DBD1] shadow-2xl max-w-[270px] sm:max-w-xs text-xs text-[#171717] animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[#EAE4DC]">
            <span className="font-serif text-[#171717] font-semibold text-[13px] tracking-wide">
              Stories by TJ Studio
            </span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-neutral-400 hover:text-black"
              aria-label="Close concierge notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] text-[#5A5652] leading-relaxed font-light">
            Connect directly with TJ on WhatsApp or Instagram for wedding bookings and Coimbatore studio appointments.
          </p>
        </div>
      )}

      {/* Floating Buttons Group - Vertical Stack with Authentic Brand Colors */}
      <div className="flex flex-col items-center space-y-3">
        {/* Instagram Floating Trigger - Authentic Instagram Gradient */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-12 h-12 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 rounded-full border border-white/20"
          aria-label="Follow Stories by TJ on Instagram (@stories_by_tj)"
        >
          <InstagramIcon className="w-5 h-5 text-white transition-transform group-hover:scale-110" />
        </a>

        {/* WhatsApp Floating Trigger - Authentic WhatsApp Green */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowTooltip(true)}
          className="group relative flex items-center justify-center w-12 h-12 bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 rounded-full border border-white/20"
          aria-label="Direct WhatsApp Concierge Enquiry: 7667279175"
        >
          <MessageCircle className="w-6 h-6 text-white transition-transform group-hover:scale-110" />
        </a>
      </div>
    </aside>
  );
}
