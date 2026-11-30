'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, ArrowRight, Check, User } from 'lucide-react';
import { InstagramIcon, PinterestIcon } from '@/components/ui/SocialIcons';
import { STUDIO_INFO, CATEGORIES_DATA } from '@/data/studioData';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const pathname = usePathname();

  // Do not render website footer on the admin portal
  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-[#121212] text-neutral-300 border-t border-neutral-800 relative z-20">
      {/* Top Banner Accent */}
      <div className="border-b border-neutral-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-[#A5282C]" />
            <span className="text-neutral-200 tracking-wider">
              STORIES BY TJ • PHOTOGRAPHY & VIDEOGRAPHY STUDIO
            </span>
          </div>

          <div className="flex items-center space-x-6 text-[11px] uppercase tracking-widest">
            <span>{STUDIO_INFO.weddingsCaptured}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#A5282C]" />
            <span>{STUDIO_INFO.countriesVisited}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#A5282C]" />
            <span>Est. {STUDIO_INFO.foundedYear}</span>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Col 1 & 2: Brand & Tagline */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block focus:outline-none">
              <div className="relative h-12 sm:h-14 w-[220px] sm:w-[245px]">
                <Image
                  src="/images/logo-white.png"
                  alt="Stories by TJ - Photography & Videography Studio"
                  fill
                  unoptimized
                  className="object-contain object-left border-0 outline-none"
                />
              </div>
            </Link>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-md font-light">
              "{STUDIO_INFO.tagline}" We specialize in timeless destination celebrations, romantic pre-weddings, and cinematic films crafted to endure for generations.
            </p>
            
            {/* VIP Newsletter */}
            <div className="pt-2 max-w-md">
              <div className="flex items-center space-x-2 mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A5282C]" />
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-200 font-medium">
                  Request Annual Story Lookbook
                </p>
              </div>

              {subscribed ? (
                <div className="p-3.5 bg-neutral-900/90 border border-[#A5282C]/50 rounded-xl flex items-center space-x-3 text-xs text-neutral-200 animate-in fade-in duration-300">
                  <div className="w-6 h-6 rounded-full bg-[#A5282C]/20 text-[#FFD6D8] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#A5282C]" />
                  </div>
                  <div>
                    <span className="font-medium text-white block">Lookbook Request Received</span>
                    <span className="text-[11px] text-neutral-400">Our studio concierge will email your digital preview shortly.</span>
                  </div>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="relative flex items-center bg-neutral-900/80 border border-neutral-700/80 focus-within:border-[#A5282C] focus-within:ring-1 focus-within:ring-[#A5282C]/40 transition-all duration-300 rounded-full p-1 pl-4 shadow-inner"
                >
                  <Mail className="w-4 h-4 text-neutral-400 shrink-0 mr-2.5" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    className="w-full bg-transparent text-white text-xs py-2.5 focus:outline-none placeholder:text-neutral-500 font-light"
                  />
                  <button
                    type="submit"
                    className="bg-[#A5282C] hover:bg-[#851D20] text-white text-[11px] font-semibold px-5 py-2.5 rounded-full uppercase tracking-[0.18em] transition-all duration-300 shrink-0 flex items-center space-x-1.5 shadow-md active:scale-95 cursor-pointer ml-1"
                  >
                    <span>Request</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-white font-semibold">
              The Studio
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Meet TJ & Story
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Curated Portfolio
                </Link>
              </li>
              <li>
                <Link href="/wedding-stories" className="hover:text-white transition-colors">
                  Real Wedding Stories
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-white transition-colors">
                  TJ & Ensemble
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white text-[#A5282C] transition-colors flex items-center space-x-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Login</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Services */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-white font-semibold">
              Disciplines
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              {CATEGORIES_DATA.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/services#${cat.id}`}
                    className="hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>{cat.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Concierge */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-white font-semibold">
              Concierge Atelier
            </h4>
            <div className="space-y-3 text-xs text-neutral-300 font-light">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#A5282C] shrink-0 mt-0.5" />
                <a
                  href={STUDIO_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-[#A5282C] transition-colors"
                >
                  {STUDIO_INFO.address}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#A5282C] shrink-0" />
                <a href={`tel:${STUDIO_INFO.phone}`} className="hover:text-white transition-colors">
                  {STUDIO_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#A5282C] shrink-0" />
                <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-white transition-colors">
                  {STUDIO_INFO.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-[#A5282C] shrink-0" />
                <span>{STUDIO_INFO.workingHours}</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={STUDIO_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-700/80 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-[#A5282C] hover:border-[#A5282C] transition-all"
                aria-label="Instagram @stories_by_tj"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={STUDIO_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-700/80 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all"
                aria-label="WhatsApp 7667279175"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <a
                href={STUDIO_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-700/80 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-[#A5282C] hover:border-[#A5282C] transition-all"
                aria-label="Google Maps Location"
              >
                <MapPin className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-2">
              <Link
                href="/booking"
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#A5282C] hover:text-white font-medium group transition-colors"
              >
                <span>Reserve VIP Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800 py-8 pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-mono">
          <div>
            © {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved. Worldwide Copyright.
          </div>
          <div className="flex items-center space-x-6 sm:pr-44">
            <span className="text-[#A5282C]">#WhereEveryFrameBecomesForever</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Protocol
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Commission
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
