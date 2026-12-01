'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Phone, Mail, User } from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Stop the page behind the open mobile drawer from scrolling
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Services', href: '/services' },
    { name: 'Stories', href: '/wedding-stories' },
    { name: 'Team', href: '/team' },
    { name: 'Contact', href: '/contact' },
  ];

  const isHome = pathname === '/';

  // Do not render website navigation on the admin portal
  if (pathname && pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md py-3.5 border-b border-[#EAE4DC] shadow-sm'
            : isHome
            ? 'bg-gradient-to-b from-black/85 via-black/45 to-transparent py-4.5'
            : 'bg-[#FFFFFF] py-4 border-b border-[#EAE4DC]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo: STORIES by TJ Official Image Logo (Clean Transparent PNG, No Box) */}
            <Link
              href="/"
              className="group flex items-center focus:outline-none focus:ring-0 border-0 outline-none shrink-0"
              aria-label="Stories by TJ - Photography & Videography Studio"
            >
              <div className="relative h-8 min-[375px]:h-9 sm:h-11 w-[130px] min-[375px]:w-[160px] sm:w-[215px] transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src={isScrolled || !isHome ? "/images/logo-transparent.png" : "/images/logo-white.png"}
                  alt="Stories by TJ - Photography & Videography Studio"
                  fill
                  priority
                  unoptimized
                  className="object-contain object-left border-0 outline-none"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-6 2xl:space-x-8 px-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-[11px] 2xl:text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 py-1 ${
                      isActive
                        ? isScrolled || !isHome ? 'text-[#A5282C] font-semibold' : 'text-white font-semibold'
                        : isScrolled || !isHome ? 'text-[#4A4744] hover:text-[#A5282C]' : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A5282C]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: Book Now & Login Link */}
            <div className="hidden xl:flex items-center space-x-3 shrink-0">
              <Link
                href="/booking"
                className="relative group inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold text-white bg-[#A5282C] hover:bg-[#851D20] rounded-none overflow-hidden transition-all duration-300 shadow-md active:scale-95 whitespace-nowrap"
              >
                <span className="relative z-10 flex items-center space-x-1.5">
                  <span>Book Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>

              <Link
                href="/login"
                className={`text-[11px] uppercase tracking-wider transition-colors px-3 py-2 flex items-center space-x-1.5 border ${
                  isScrolled || !isHome 
                    ? 'text-neutral-700 border-neutral-300 hover:text-[#A5282C] hover:border-[#A5282C]' 
                    : 'text-neutral-200 border-white/20 hover:text-white hover:border-white'
                }`}
                title="Login"
              >
                <User className="w-3.5 h-3.5" />
                <span className="text-[10px] tracking-[0.16em] font-medium">Login</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 xl:hidden">
              <Link
                href="/booking"
                className="px-4 py-2.5 bg-[#A5282C] text-white text-[10px] uppercase tracking-wider font-semibold shadow-sm"
              >
                Book
              </Link>

              {/* Login — icon-only on small phones, icon + label from sm up */}
              <Link
                href="/login"
                aria-label="Client login"
                className={`h-[35px] min-w-[35px] px-2 sm:px-3 flex items-center justify-center gap-1.5 border text-[10px] uppercase tracking-wider font-semibold transition-colors ${
                  isScrolled || !isHome
                    ? 'text-neutral-700 border-neutral-300 hover:text-[#A5282C] hover:border-[#A5282C]'
                    : 'text-white border-white/40 hover:border-white'
                }`}
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Login</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 focus:outline-none transition-colors ${
                  isScrolled || !isHome ? 'text-[#171717]' : 'text-white'
                }`}
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-[#A5282C]" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-[70] bg-black/60 backdrop-blur-md transition-opacity duration-300 xl:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 h-[100dvh] w-full max-w-sm bg-[#FFFFFF] border-l border-[#EAE4DC] p-6 pb-[calc(env(safe-area-inset-bottom)+6rem)] flex flex-col overflow-y-auto overscroll-contain transition-transform duration-500 ease-in-out shadow-2xl ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#EAE4DC]">
              <div className="relative h-10 w-[170px]">
                <Image
                  src="/images/logo-transparent.png"
                  alt="Stories by TJ"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-neutral-500 hover:text-black"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Links */}
            <nav className="mt-4 flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs uppercase tracking-[0.22em] py-3 transition-all flex items-center justify-between ${
                      isActive
                        ? 'text-[#A5282C] border-l-2 border-[#A5282C] pl-3 font-semibold'
                        : 'text-[#4A4744] hover:text-[#A5282C] pl-1'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="text-[10px] text-neutral-400">→</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Info & Contact */}
          <div className="mt-5 pt-5 border-t border-[#EAE4DC] space-y-3">
            <Link
              href="/booking"
              className="w-full flex items-center justify-center py-3 bg-[#A5282C] text-white text-xs uppercase tracking-[0.25em] font-semibold hover:bg-[#851D20] transition-all shadow-md"
            >
              Reserve A Session
            </Link>

            <div className="space-y-1 text-xs text-[#5A5652]">
              <a href={`tel:${STUDIO_INFO.phone}`} className="flex items-center space-x-2 py-2 hover:text-[#A5282C]">
                <Phone className="w-3.5 h-3.5 text-[#A5282C]" />
                <span>{STUDIO_INFO.phone}</span>
              </a>
              <a href={`mailto:${STUDIO_INFO.email}`} className="flex items-center space-x-2 py-2 hover:text-[#A5282C]">
                <Mail className="w-3.5 h-3.5 text-[#A5282C]" />
                <span>{STUDIO_INFO.email}</span>
              </a>
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] text-neutral-400">
              <span>{STUDIO_INFO.workingHours}</span>
              <Link href="/login" className="py-2 text-[#A5282C] hover:underline font-medium flex items-center space-x-1">
                <User className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
