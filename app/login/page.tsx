'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Lock, 
  Mail, 
  Key, 
  ArrowRight, 
  Download, 
  Heart, 
  Share2, 
  CheckCircle2, 
  Sparkles, 
  LogOut, 
  Camera, 
  Calendar, 
  MapPin, 
  Eye, 
  FolderDown,
  ShieldCheck
} from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioData';

// Demo Client Vault Data
const DEMO_CLIENT = {
  coupleName: 'Ananya & Karthik',
  eventDate: 'February 18, 2026',
  location: 'The Leela Palace, Chennai & Coimbatore Atelier',
  accessCode: 'TJ-2026-AK',
  package: 'Signature Royal Heritage Commission',
  status: 'Ready for High-Res Download',
  totalPhotos: 842,
  resolution: '45MP Canon R5 RAW • 35mm Master Film Grade',
  coverImage: '/images/instagram/tj_insta_1.jpg',
  highlights: [
    {
      id: 1,
      title: 'Muhurtham & Sacred Vows',
      category: 'Ceremony',
      count: 240,
      image: '/images/instagram/tj_insta_1.jpg',
    },
    {
      id: 2,
      title: 'Royal Bridal Portraits',
      category: 'Portraits',
      count: 185,
      image: '/images/instagram/tj_insta_2.jpg',
    },
    {
      id: 3,
      title: 'Grand Palace Reception',
      category: 'Reception',
      count: 260,
      image: '/images/instagram/tj_insta_3.jpg',
    },
    {
      id: 4,
      title: 'Vibrant Haldi & Sangeet',
      category: 'Celebration',
      count: 157,
      image: '/images/instagram/tj_insta_4.jpg',
    },
  ],
};

export default function ClientLoginPage() {
  const [accessCode, setAccessCode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginMethod, setLoginMethod] = useState<'code' | 'email'>('code');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (loginMethod === 'code') {
      if (accessCode.trim().length >= 4) {
        setIsLoggedIn(true);
      } else {
        setErrorMessage('Please enter a valid 6-digit couple passcode (e.g. TJ-2026-AK or DEMO).');
      }
    } else {
      if (email.includes('@') && password.length >= 4) {
        setIsLoggedIn(true);
      } else {
        setErrorMessage('Please provide a valid registered email and password.');
      }
    }
  };

  const handleDemoLogin = () => {
    setAccessCode('TJ-2026-AK');
    setIsLoggedIn(true);
  };

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171717] pt-28 pb-20 selection:bg-[#A5282C] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {!isLoggedIn ? (
          /* Login Container */
          <div className="max-w-xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#A5282C]/10 border border-[#A5282C]/20 rounded-full mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A5282C]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A5282C] font-semibold">
                  Couple & Client Portal
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-light text-[#171717] tracking-tight mb-2">
                Login
              </h1>
              <p className="text-xs sm:text-sm text-[#5A5652] font-light leading-relaxed max-w-md mx-auto">
                Welcome to your bespoke wedding archive. Enter your couple access code or email to view, download, and share your fine-art photographs.
              </p>
            </div>

            {/* Login Card */}
            <div className="bg-white border border-[#EAE4DC] shadow-xl p-8 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A5282C] via-[#851D20] to-[#A5282C]" />

              {/* Toggle Methods */}
              <div className="flex border-b border-[#EAE4DC] mb-8">
                <button
                  type="button"
                  onClick={() => { setLoginMethod('code'); setErrorMessage(''); }}
                  className={`flex-1 pb-3 text-xs uppercase tracking-[0.2em] font-medium transition-all text-center relative ${
                    loginMethod === 'code'
                      ? 'text-[#A5282C] font-semibold'
                      : 'text-[#8A847E] hover:text-[#171717]'
                  }`}
                >
                  Passcode Access
                  {loginMethod === 'code' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A5282C]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => { setLoginMethod('email'); setErrorMessage(''); }}
                  className={`flex-1 pb-3 text-xs uppercase tracking-[0.2em] font-medium transition-all text-center relative ${
                    loginMethod === 'email'
                      ? 'text-[#A5282C] font-semibold'
                      : 'text-[#8A847E] hover:text-[#171717]'
                  }`}
                >
                  Email & Password
                  {loginMethod === 'email' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A5282C]" />
                  )}
                </button>
              </div>

              {errorMessage && (
                <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-none">
                  {errorMessage}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-6">
                {loginMethod === 'code' ? (
                  <div>
                    <label 
                      htmlFor="accessCode" 
                      className="block text-xs uppercase tracking-[0.18em] font-medium text-[#4A4744] mb-2"
                    >
                      Couple Access Passcode
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                        <Key className="w-4 h-4" />
                      </div>
                      <input
                        id="accessCode"
                        type="text"
                        required
                        value={accessCode}
                        onChange={(e) => setAccessCode(e.target.value)}
                        placeholder="e.g. TJ-2026-AK or your couple code"
                        className="w-full bg-[#FAF8F5] border border-[#D5CFC7] pl-10 pr-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#A5282C] focus:bg-white transition-colors"
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-[#7A746E]">
                      Provided in your wedding delivery dossier or WhatsApp message from TJ.
                    </p>
                  </div>
                ) : (
                  <>
                    <div>
                      <label 
                        htmlFor="clientEmail" 
                        className="block text-xs uppercase tracking-[0.18em] font-medium text-[#4A4744] mb-2"
                      >
                        Registered Client Email
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          id="clientEmail"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ananya.karthik@example.com"
                          className="w-full bg-[#FAF8F5] border border-[#D5CFC7] pl-10 pr-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#A5282C] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label 
                        htmlFor="clientPassword" 
                        className="block text-xs uppercase tracking-[0.18em] font-medium text-[#4A4744] mb-2"
                      >
                        Client Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          id="clientPassword"
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full bg-[#FAF8F5] border border-[#D5CFC7] pl-10 pr-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#A5282C] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.25em] font-semibold transition-all shadow-md active:scale-[0.99] flex items-center justify-center space-x-2"
                >
                  <span>Unlock Private Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Demo Mode Button */}
              <div className="mt-8 pt-6 border-t border-[#EAE4DC] text-center">
                <p className="text-[11px] text-[#7A746E] uppercase tracking-wider mb-3">
                  Want to preview how couples view their gallery?
                </p>
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#F4F1EA] hover:bg-[#EAE4DC] text-[#171717] text-xs font-mono uppercase tracking-wider border border-[#D5CFC7] transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#A5282C]" />
                  <span>Launch Demo Couple Vault</span>
                </button>
              </div>
            </div>

            {/* Assistance Note */}
            <div className="mt-8 text-center text-xs text-[#7A746E]">
              <span>Need help accessing your wedding gallery? </span>
              <a
                href={`https://wa.me/917667279175?text=${encodeURIComponent('Hello TJ, I need assistance logging into my couple gallery.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A5282C] font-semibold underline hover:text-[#851D20]"
              >
                Chat with Studio Concierge on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          /* Client Dashboard (Authenticated Gallery Vault) */
          <div className="space-y-10 animate-in fade-in duration-500">
            {/* Top Navigation Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#EAE4DC] gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#A5282C] block">
                  Private Heirlooms Vault
                </span>
                <h1 className="text-2xl sm:text-3xl font-serif text-[#171717]">
                  {DEMO_CLIENT.coupleName}
                </h1>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-5 py-2.5 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.18em] font-semibold flex items-center space-x-2 transition-all shadow-sm"
                >
                  <FolderDown className="w-4 h-4" />
                  <span>Download Master ZIP</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsLoggedIn(false)}
                  className="px-4 py-2.5 bg-white border border-[#D5CFC7] hover:bg-neutral-50 text-[#5A5652] hover:text-[#171717] text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Exit Vault</span>
                </button>
              </div>
            </div>

            {downloadSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center space-x-3 rounded-none animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-semibold block">Preparing High-Resolution Archive</span>
                  <span>Generating direct 45MP uncompressed ZIP package. Your download will initiate automatically.</span>
                </div>
              </div>
            )}

            {/* Couple Cover Hero */}
            <div className="relative h-[360px] sm:h-[420px] w-full overflow-hidden bg-neutral-900 border border-[#EAE4DC] shadow-lg">
              <Image
                src={DEMO_CLIENT.coverImage}
                alt={DEMO_CLIENT.coupleName}
                fill
                priority
                className="object-cover object-center brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-white flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-mono uppercase tracking-widest text-white mb-2">
                    <Sparkles className="w-3 h-3 text-[#FFD6D8]" />
                    <span>{DEMO_CLIENT.package}</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif tracking-tight text-white mb-2">
                    {DEMO_CLIENT.coupleName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-200 font-light">
                    <span className="flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#FFD6D8]" />
                      <span>{DEMO_CLIENT.eventDate}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#FFD6D8]" />
                      <span>{DEMO_CLIENT.location}</span>
                    </span>
                  </div>
                </div>

                <div className="bg-black/60 backdrop-blur-md p-4 border border-white/20 text-right">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-300 block">
                    Collection Status
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 block mt-0.5">
                    ● {DEMO_CLIENT.status}
                  </span>
                  <span className="text-[11px] text-neutral-300 block mt-1">
                    {DEMO_CLIENT.totalPhotos} Master Color Graded Photographs
                  </span>
                </div>
              </div>
            </div>

            {/* Gallery Collections */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EAE4DC] gap-4 mb-8">
                <div>
                  <h3 className="text-xl font-serif text-[#171717]">
                    Wedding Stories & Chapter Albums
                  </h3>
                  <p className="text-xs text-[#7A746E] font-light">
                    Click any collection to view high-resolution proofs or download individual frames.
                  </p>
                </div>

                <div className="flex items-center space-x-2 text-xs font-mono">
                  {['All', 'Ceremony', 'Portraits', 'Reception', 'Celebration'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 transition-colors uppercase tracking-wider text-[11px] ${
                        selectedCategory === cat
                          ? 'bg-[#A5282C] text-white font-medium'
                          : 'bg-white border border-[#D5CFC7] text-[#5A5652] hover:text-[#171717]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid of Albums */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {DEMO_CLIENT.highlights
                  .filter((item) => selectedCategory === 'All' || item.category === selectedCategory)
                  .map((item) => (
                    <div 
                      key={item.id}
                      className="group bg-white border border-[#EAE4DC] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
                    >
                      <div className="relative h-64 w-full overflow-hidden bg-neutral-900">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                        <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 backdrop-blur-md text-white text-[10px] font-mono">
                          {item.count} Photos
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#A5282C] block mb-1">
                            {item.category}
                          </span>
                          <h4 className="text-sm font-serif font-medium text-[#171717] group-hover:text-[#A5282C] transition-colors">
                            {item.title}
                          </h4>
                        </div>

                        <div className="pt-4 mt-3 border-t border-[#F0EBE3] flex items-center justify-between text-xs text-[#5A5652]">
                          <span className="font-mono text-[11px]">300 DPI Film RAW</span>
                          <button
                            type="button"
                            onClick={handleDownload}
                            className="text-[#A5282C] hover:underline font-medium flex items-center space-x-1"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Fine-Art Print & Leather Album Ordering Banner */}
            <div className="bg-[#171717] text-white p-8 sm:p-10 border border-neutral-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl text-center md:text-left">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FFD6D8]">
                  Handcrafted In Florence & Coimbatore
                </span>
                <h3 className="text-2xl font-serif text-white">
                  Commission Your Heirloom Leather Album
                </h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Select your favorite 120 frames to be printed on archival cotton rag paper with blind-debossed Japanese linen or Italian leather binding.
                </p>
              </div>

              <a
                href={`https://wa.me/917667279175?text=${encodeURIComponent('Hello TJ, we are reviewing our wedding gallery and would like to order our custom fine-art heirloom album.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap transition-all shadow-md active:scale-95 flex items-center space-x-2 shrink-0"
              >
                <span>Curate Album With TJ</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
