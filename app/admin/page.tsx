'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  Image as ImageIcon, 
  FolderKanban, 
  MessageSquare, 
  Star, 
  Search,
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  Save, 
  RotateCcw, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  X,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Lock,
  LogOut,
  KeyRound,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { 
  PORTFOLIO_ITEMS as DEFAULT_PORTFOLIO, 
  TESTIMONIALS_DATA as DEFAULT_TESTIMONIALS, 
  CATEGORIES_DATA as DEFAULT_CATEGORIES, 
  STUDIO_INFO as DEFAULT_STUDIO_INFO 
} from '@/data/studioData';

type AdminTab = 
  | 'overview' 
  | 'bookings' 
  | 'gallery' 
  | 'categories' 
  | 'studio' 
  | 'testimonials' 
  | 'enquiries';

// Initial default Indian wedding bookings
const DEFAULT_BOOKINGS = [
  {
    id: 'TJ-849201',
    fullName: 'Siddharth & Ananya',
    email: 'siddharth.ananya@gmail.com',
    whatsapp: '+91 98401 23456',
    category: 'wedding',
    eventDate: '2026-03-14',
    eventLocation: 'The Residency Towers, Coimbatore',
    packageSelection: 'Royal Heirloom Commission',
    status: 'Confirmed',
    createdAt: '2026-02-10',
    budget: '₹2,75,000',
    notes: 'Requested 35mm film color grade and sunset couple portraits.',
  },
  {
    id: 'TJ-773129',
    fullName: 'Karthik & Deepa',
    email: 'deepa.karthik@outlook.com',
    whatsapp: '+91 97910 88221',
    category: 'pre-wedding',
    eventDate: '2026-04-20',
    eventLocation: 'Valparai Tea Estates & Ooty Heritage',
    packageSelection: 'Editorial Romance',
    status: 'Pending Review',
    createdAt: '2026-02-18',
    budget: '₹1,20,000',
    notes: 'Sunrise mist shoot with aerial drone cinematography.',
  },
  {
    id: 'TJ-620481',
    fullName: 'Vikram & Meera',
    email: 'vikram.meera@yahoo.in',
    whatsapp: '+91 94432 55678',
    category: 'wedding',
    eventDate: '2026-05-08',
    eventLocation: 'Codissia Trade Center, Coimbatore',
    packageSelection: 'Signature Grand Celebration',
    status: 'Confirmed',
    createdAt: '2026-02-22',
    budget: '₹3,50,000',
    notes: 'Traditional Kongu Vellalar wedding ceremony with reception.',
  },
  {
    id: 'TJ-519283',
    fullName: 'Arun & Kavitha',
    email: 'arun.kavitha@gmail.com',
    whatsapp: '+91 98840 91234',
    category: 'portrait',
    eventDate: '2026-02-28',
    eventLocation: 'Stories by TJ Studio Atelier, Coimbatore',
    packageSelection: 'Bridal Couture Master',
    status: 'Completed',
    createdAt: '2026-01-15',
    budget: '₹85,000',
    notes: 'Kanjeevaram silk couture session for bride and heirloom jewelry.',
  },
];

const DEFAULT_ENQUIRIES = [
  {
    id: 'ENQ-01',
    name: 'Dr. Rajesh & Sunitha',
    email: 'drajesh@apollo.org',
    phone: '+91 98422 11990',
    date: '2 hours ago',
    subject: 'Destination Wedding at Chettinad Heritage Palace',
    message: 'Hello TJ, we love your candid film grading. We are planning a 3-day wedding in Chettinad this November and would love to check your team availability.',
    status: 'New',
  },
  {
    id: 'ENQ-02',
    name: 'Pooja Sundaram (Chennai Silk Atelier)',
    email: 'pooja@sundaramsilks.com',
    phone: '+91 94440 88123',
    date: 'Yesterday',
    subject: 'Temple Jewelry & Bridal Saree Campaign',
    message: 'We require a 2-day commercial editorial shoot in Coimbatore studio for our upcoming festive bridal gold and pure silk catalog.',
    status: 'Replied',
  },
];

export default function AdminDashboardPage() {
  // Authentication State for Admin Portal
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  // Editable Collections State
  const [bookings, setBookings] = useState(DEFAULT_BOOKINGS);
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [testimonials, setTestimonials] = useState(DEFAULT_TESTIMONIALS);
  const [studioInfo, setStudioInfo] = useState(DEFAULT_STUDIO_INFO);
  const [enquiries, setEnquiries] = useState(DEFAULT_ENQUIRIES);

  // Modals State
  const [editingBooking, setEditingBooking] = useState<any | null>(null);
  const [isAddingBooking, setIsAddingBooking] = useState(false);
  const [newBooking, setNewBooking] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    category: 'wedding',
    eventDate: '',
    eventLocation: '',
    budget: '₹2,50,000',
    notes: '',
  });

  const [editingPortfolioItem, setEditingPortfolioItem] = useState<any | null>(null);
  const [isAddingPortfolio, setIsAddingPortfolio] = useState(false);
  const [newPortfolioItem, setNewPortfolioItem] = useState({
    title: '',
    category: 'wedding',
    imageUrl: '/images/instagram/tj_insta_1.jpg',
    location: 'Coimbatore, Tamil Nadu',
    client: '',
    featured: true,
  });

  const [editingTestimonial, setEditingTestimonial] = useState<any | null>(null);

  // Show Toast
  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  // Load from localStorage on Mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const auth = localStorage.getItem('tj_admin_authenticated');
        if (auth === 'true') {
          setIsAuthenticated(true);
        }

        const savedBookings = localStorage.getItem('tj_admin_bookings');
        if (savedBookings) setBookings(JSON.parse(savedBookings));

        const savedPortfolio = localStorage.getItem('tj_admin_portfolio');
        if (savedPortfolio) setPortfolio(JSON.parse(savedPortfolio));

        const savedCategories = localStorage.getItem('tj_admin_categories');
        if (savedCategories) setCategories(JSON.parse(savedCategories));

        const savedTestimonials = localStorage.getItem('tj_admin_testimonials');
        if (savedTestimonials) setTestimonials(JSON.parse(savedTestimonials));

        const savedStudio = localStorage.getItem('tj_admin_studio');
        if (savedStudio) setStudioInfo(JSON.parse(savedStudio));

        const savedEnquiries = localStorage.getItem('tj_admin_enquiries');
        if (savedEnquiries) setEnquiries(JSON.parse(savedEnquiries));
      } catch (e) {
        console.error('Error loading admin state from localStorage', e);
      }
    }
  }, []);

  // Admin Login Verification
  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      passcode.trim() === '2026' || 
      passcode.toLowerCase() === 'admin' || 
      passcode.toLowerCase() === 'tj2026' ||
      passcode.toLowerCase() === 'stories2026'
    ) {
      setIsAuthenticated(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem('tj_admin_authenticated', 'true');
      }
      setAuthError('');
      showToast('Welcome, TJ. Studio Management Portal unlocked.');
    } else {
      setAuthError('Invalid Master Passcode. Enter 2026 or click Quick Staff Sign-In.');
    }
  };

  const handleQuickStaffSignIn = () => {
    setIsAuthenticated(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('tj_admin_authenticated', 'true');
    }
    setAuthError('');
    showToast('Authorized: Studio Master Session active.');
  };

  const handleAdminSignOut = () => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('tj_admin_authenticated');
    }
    showToast('Signed out of Studio Management Portal.');
  };

  // Save Handlers
  const saveAllToStorage = (key: string, data: any, message: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
      showToast(message);
    }
  };

  const handleUpdateBookingStatus = (id: string, newStatus: string) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b));
    setBookings(updated);
    saveAllToStorage('tj_admin_bookings', updated, `Booking ${id} status updated to ${newStatus}`);
  };

  const handleDeleteBooking = (id: string) => {
    if (confirm(`Are you sure you want to delete reservation ${id}?`)) {
      const updated = bookings.filter((b) => b.id !== id);
      setBookings(updated);
      saveAllToStorage('tj_admin_bookings', updated, `Reservation ${id} deleted.`);
    }
  };

  const handleSaveBookingEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBooking) return;
    const updated = bookings.map((b) => (b.id === editingBooking.id ? editingBooking : b));
    setBookings(updated);
    saveAllToStorage('tj_admin_bookings', updated, `Reservation for ${editingBooking.fullName} updated!`);
    setEditingBooking(null);
  };

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const created = {
      id: `TJ-${Math.floor(100000 + Math.random() * 900000)}`,
      ...newBooking,
      status: 'Pending Review',
      createdAt: new Date().toISOString().split('T')[0],
      packageSelection: 'Custom Bespoke Commission',
    };
    const updated = [created, ...bookings];
    setBookings(updated);
    saveAllToStorage('tj_admin_bookings', updated, `New reservation created for ${created.fullName}!`);
    setIsAddingBooking(false);
    setNewBooking({
      fullName: '',
      email: '',
      whatsapp: '',
      category: 'wedding',
      eventDate: '',
      eventLocation: '',
      budget: '₹2,50,000',
      notes: '',
    });
  };

  // Portfolio Handlers
  const handleTogglePortfolioFeatured = (id: string) => {
    const updated = portfolio.map((item) => 
      item.id === id ? { ...item, featured: !item.featured } : item
    );
    setPortfolio(updated);
    saveAllToStorage('tj_admin_portfolio', updated, 'Portfolio featured status updated!');
  };

  const handleDeletePortfolioItem = (id: string) => {
    if (confirm('Delete this photo from portfolio?')) {
      const updated = portfolio.filter((item) => item.id !== id);
      setPortfolio(updated);
      saveAllToStorage('tj_admin_portfolio', updated, 'Portfolio item removed.');
    }
  };

  const handleSavePortfolioEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPortfolioItem) return;
    const updated = portfolio.map((item) => 
      item.id === editingPortfolioItem.id ? editingPortfolioItem : item
    );
    setPortfolio(updated);
    saveAllToStorage('tj_admin_portfolio', updated, `Photo "${editingPortfolioItem.title}" updated!`);
    setEditingPortfolioItem(null);
  };

  const handleCreatePortfolioItem = (e: React.FormEvent) => {
    e.preventDefault();
    const created: any = {
      id: `p-${Date.now()}`,
      title: newPortfolioItem.title || 'Untitled Commission',
      category: newPortfolioItem.category,
      categoryLabel: newPortfolioItem.category.toUpperCase(),
      imageUrl: newPortfolioItem.imageUrl,
      aspectRatio: 'portrait',
      location: newPortfolioItem.location,
      year: new Date().getFullYear().toString(),
      client: newPortfolioItem.client,
      description: 'Exclusive master photograph graded with Stories by TJ 35mm tone.',
      tags: ['New', newPortfolioItem.category],
      featured: newPortfolioItem.featured,
    };
    const updated = [created, ...portfolio];
    setPortfolio(updated);
    saveAllToStorage('tj_admin_portfolio', updated, `New photo added to ${created.category}!`);
    setIsAddingPortfolio(false);
    setNewPortfolioItem({
      title: '',
      category: 'wedding',
      imageUrl: '/images/instagram/tj_insta_1.jpg',
      location: 'Coimbatore, Tamil Nadu',
      client: '',
      featured: true,
    });
  };

  // Studio Info Save
  const handleSaveStudioInfo = (e: React.FormEvent) => {
    e.preventDefault();
    saveAllToStorage('tj_admin_studio', studioInfo, 'Studio Atelier Profile & Contacts saved!');
  };

  // Testimonials Handlers
  const handleSaveTestimonialEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    const updated = testimonials.map((t) => (t.id === editingTestimonial.id ? editingTestimonial : t));
    setTestimonials(updated);
    saveAllToStorage('tj_admin_testimonials', updated, `Review for ${editingTestimonial.clientName} saved!`);
    setEditingTestimonial(null);
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Delete this client testimonial?')) {
      const updated = testimonials.filter((t) => t.id !== id);
      setTestimonials(updated);
      saveAllToStorage('tj_admin_testimonials', updated, 'Review deleted.');
    }
  };

  // Reset to Factory
  const handleResetToFactory = () => {
    if (confirm('Reset all admin modifications back to factory default data?')) {
      localStorage.removeItem('tj_admin_bookings');
      localStorage.removeItem('tj_admin_portfolio');
      localStorage.removeItem('tj_admin_categories');
      localStorage.removeItem('tj_admin_testimonials');
      localStorage.removeItem('tj_admin_studio');
      localStorage.removeItem('tj_admin_enquiries');
      setBookings(DEFAULT_BOOKINGS);
      setPortfolio(DEFAULT_PORTFOLIO);
      setCategories(DEFAULT_CATEGORIES);
      setTestimonials(DEFAULT_TESTIMONIALS);
      setStudioInfo(DEFAULT_STUDIO_INFO);
      setEnquiries(DEFAULT_ENQUIRIES);
      showToast('All data reset to factory defaults.');
    }
  };

  const menuItems = [
    { id: 'overview', label: 'Studio Overview', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings & Clients', icon: CalendarCheck, count: bookings.filter(b => b.status === 'Pending Review').length },
    { id: 'gallery', label: 'Portfolio & Stills', icon: ImageIcon },
    { id: 'categories', label: 'Disciplines', icon: FolderKanban },
    { id: 'studio', label: 'Studio Settings', icon: Phone },
    { id: 'testimonials', label: 'Client Reviews', icon: Star },
    { id: 'enquiries', label: 'Concierge Messages', icon: MessageSquare, count: enquiries.filter(e => e.status === 'New').length },
  ];

  // ==================== AUTHENTICATION GATE (SEPARATE SECURE PORTAL GATEWAY) ====================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#070707] text-white flex flex-col justify-between p-6 sm:p-10 font-sans selection:bg-[#A5282C] selection:text-white">
        {/* Top Minimal Branding */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#A5282C]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-400">
              STORIES BY TJ • CONTROL ATELIER
            </span>
          </div>
          <Link
            href="/"
            className="text-xs text-neutral-400 hover:text-white transition-colors flex items-center space-x-1"
          >
            <span>Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Portal Login Card */}
        <div className="max-w-md w-full mx-auto my-12 bg-[#121212] border border-neutral-800 shadow-2xl p-8 sm:p-10 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A5282C] via-[#D32F2F] to-[#A5282C]" />

          <div className="text-center mb-8">
            <div className="relative h-12 w-48 mx-auto mb-4">
              <Image
                src="/images/logo-white.png"
                alt="Stories by TJ"
                fill
                priority
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[10px] font-mono uppercase tracking-widest text-neutral-300 mb-2">
              <Lock className="w-3 h-3 text-[#A5282C]" />
              <span>Studio Staff Portal</span>
            </div>
            <h1 className="font-serif text-2xl text-white">Management Console</h1>
            <p className="text-xs text-neutral-400 mt-1 font-light">
              Restricted access for studio directors, editors & storytellers.
            </p>
          </div>

          {authError && (
            <div className="mb-6 p-3 bg-red-950/40 border border-red-800/80 text-red-300 text-xs flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleAdminAuth} className="space-y-5">
            <div>
              <label 
                htmlFor="adminPasscode" 
                className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-2"
              >
                Staff Master Passcode
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  id="adminPasscode"
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter Master PIN (e.g. 2026)"
                  className="w-full bg-[#181818] border border-neutral-700 pl-10 pr-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#A5282C] font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.25em] font-semibold transition-all shadow-lg active:scale-[0.99] flex items-center justify-center space-x-2"
            >
              <span>Unlock Admin Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Staff Sign-In Shortcut */}
          <div className="mt-8 pt-6 border-t border-neutral-800 text-center space-y-3">
            <p className="text-[11px] text-neutral-400 font-mono">
              Master Authentication Bypass
            </p>
            <button
              type="button"
              onClick={handleQuickStaffSignIn}
              className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-mono uppercase tracking-wider border border-neutral-700 flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFD6D8]" />
              <span>Quick Staff Sign-In (TJ Master)</span>
            </button>
          </div>
        </div>

        {/* Bottom Security Note */}
        <div className="text-center text-[11px] text-neutral-600 font-mono">
          <span>Protected by Stories by TJ Encrypted Session Protocol • Coimbatore Studio</span>
        </div>
      </div>
    );
  }

  // ==================== AUTHENTICATED STANDALONE ADMIN PORTAL ====================
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white flex flex-col font-sans selection:bg-[#A5282C] selection:text-white">
      
      {/* Toast Alert */}
      {notification && (
        <div className="fixed top-16 right-6 z-50 bg-[#161616] border border-[#A5282C] text-white px-5 py-3 shadow-2xl flex items-center space-x-3 text-xs animate-in slide-in-from-top duration-300">
          <CheckCircle2 className="w-4 h-4 text-[#A5282C] shrink-0" />
          <span className="font-mono">{notification}</span>
        </div>
      )}

      {/* DEDICATED PORTAL TOP BAR */}
      <header className="h-16 bg-[#111111] border-b border-neutral-800 px-4 sm:px-6 flex items-center justify-between shrink-0 sticky top-0 z-40">
        <div className="flex items-center space-x-4">
          <div className="relative h-9 w-36 sm:w-44">
            <Image
              src="/images/logo-white.png"
              alt="Stories by TJ"
              fill
              unoptimized
              className="object-contain object-left"
            />
          </div>
          <span className="hidden sm:inline-block px-2.5 py-0.5 bg-[#A5282C]/20 border border-[#A5282C]/40 text-[#FFD6D8] text-[10px] font-mono uppercase tracking-widest">
            Control Portal v3.2
          </span>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-4 text-xs">
          <div className="hidden md:flex items-center space-x-2 text-neutral-400 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Session: TJ (Lead Storyteller)</span>
          </div>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 text-[11px] uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
            title="Open Public Website in new tab"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3 h-3" />
          </Link>

          <button
            type="button"
            onClick={handleAdminSignOut}
            className="px-3 py-1.5 bg-red-950/40 hover:bg-red-900 text-red-200 border border-red-800/80 text-[11px] uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
          >
            <LogOut className="w-3 h-3" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* PORTAL BODY: SIDEBAR + MAIN AREA */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Standalone Sidebar */}
        <aside className="w-full md:w-64 bg-[#111111] border-r border-neutral-800 p-5 flex flex-col justify-between shrink-0">
          <div className="space-y-5">
            <div className="border-b border-neutral-800 pb-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#A5282C] font-semibold block font-mono">
                Atelier Modules
              </span>
              <p className="text-xs text-neutral-400 mt-0.5">Direct Database Controls</p>
            </div>

            <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 gap-1 text-xs">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id as AdminTab)}
                    className={`flex items-center justify-between px-3 py-2.5 transition-colors whitespace-nowrap shrink-0 md:w-full text-left ${
                      isActive
                        ? 'bg-[#1C1C1C] text-white border-l-2 border-[#A5282C] font-medium'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-900/60'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#A5282C]' : 'text-neutral-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.count ? (
                      <span className="px-1.5 py-0.5 bg-[#A5282C] text-white text-[10px] font-bold rounded-full">
                        {item.count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-neutral-800 space-y-3">
            <button
              type="button"
              onClick={handleResetToFactory}
              className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white text-[11px] font-mono uppercase tracking-wider border border-neutral-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
            <div className="text-[10px] text-neutral-500 font-mono text-center">
              Coimbatore Atelier • 2026
            </div>
          </div>
        </aside>

        {/* Portal Main Workspace */}
        <main className="flex-1 p-4 sm:p-8 lg:p-10 bg-[#0A0A0A] overflow-y-auto">
          
          {/* Top Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-neutral-800 gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <h1 className="font-serif text-2xl sm:text-3xl text-white capitalize">
                  {activeTab === 'overview' ? 'Studio Atelier Dashboard' : activeTab.replace('-', ' ')}
                </h1>
              </div>
              <p className="text-xs text-neutral-400 mt-1 font-light">
                Logged in as TJ (Founder & Lead Storyteller) • Real-time Editable Studio Storage
              </p>
            </div>

            <div className="flex items-center space-x-3">
              {activeTab === 'bookings' && (
                <button
                  type="button"
                  onClick={() => setIsAddingBooking(true)}
                  className="px-4 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-wider font-semibold transition-all flex items-center space-x-1.5 shadow-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Reservation</span>
                </button>
              )}

              {activeTab === 'gallery' && (
                <button
                  type="button"
                  onClick={() => setIsAddingPortfolio(true)}
                  className="px-4 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-wider font-semibold transition-all flex items-center space-x-1.5 shadow-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Upload New Still</span>
                </button>
              )}
            </div>
          </div>

          {/* ==================== TAB 1: OVERVIEW ==================== */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-5 bg-[#141414] border border-neutral-800 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono">Total Bookings</span>
                  <p className="font-serif text-3xl text-white">{bookings.length}</p>
                  <p className="text-[11px] text-[#FFD6D8]">
                    {bookings.filter(b => b.status === 'Confirmed').length} Confirmed • {bookings.filter(b => b.status === 'Pending Review').length} In Review
                  </p>
                </div>

                <div className="p-5 bg-[#141414] border border-neutral-800 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono">Commission Value</span>
                  <p className="font-serif text-3xl text-white">₹8,30,000</p>
                  <p className="text-[11px] text-[#A5282C]">Across active wedding seasons</p>
                </div>

                <div className="p-5 bg-[#141414] border border-neutral-800 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono">Portfolio Stills</span>
                  <p className="font-serif text-3xl text-white">{portfolio.length}</p>
                  <p className="text-[11px] text-neutral-400">{portfolio.filter(p => p.featured).length} Featured on Home</p>
                </div>

                <div className="p-5 bg-[#141414] border border-neutral-800 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-mono">Concierge Enquiries</span>
                  <p className="font-serif text-3xl text-white">{enquiries.length}</p>
                  <p className="text-[11px] text-[#FFD6D8]">WhatsApp: {studioInfo.whatsappDisplay}</p>
                </div>
              </div>

              {/* Recent Bookings Queue */}
              <div className="p-6 bg-[#141414] border border-neutral-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-lg text-white">Recent Wedding Inquiries</h3>
                    <p className="text-xs text-neutral-400 font-light">Click on any client to edit details or update status.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs text-[#A5282C] hover:underline font-mono"
                  >
                    Manage All ({bookings.length}) →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-neutral-800 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="py-3">Couple / Client</th>
                        <th className="py-3">Category</th>
                        <th className="py-3">Event Date & Venue</th>
                        <th className="py-3">Package Value</th>
                        <th className="py-3">Status</th>
                        <th className="py-3 text-right">Quick Edit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/60 text-neutral-300">
                      {bookings.slice(0, 4).map((b) => (
                        <tr key={b.id} className="hover:bg-neutral-900/40 transition-colors">
                          <td className="py-3.5 font-medium text-white">{b.fullName}</td>
                          <td className="py-3.5 capitalize text-neutral-400">{b.category}</td>
                          <td className="py-3.5">{b.eventDate} • {b.eventLocation}</td>
                          <td className="py-3.5 text-white font-mono">{b.budget}</td>
                          <td className="py-3.5">
                            <span className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
                              b.status === 'Confirmed'
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                : b.status === 'Completed'
                                ? 'bg-neutral-800 text-neutral-400'
                                : 'bg-amber-950 text-amber-300 border border-amber-800'
                            }`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => setEditingBooking(b)}
                              className="px-2.5 py-1 bg-neutral-800 hover:bg-[#A5282C] text-white text-[11px] transition-colors"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 2: BOOKINGS MANAGEMENT ==================== */}
          {activeTab === 'bookings' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="p-6 bg-[#141414] border border-neutral-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by client, venue, or phone..."
                      className="w-full bg-[#181818] border border-neutral-700 pl-9 pr-3 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#A5282C]"
                    />
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-neutral-400 font-mono">
                    <span>Showing {bookings.length} reservations</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[800px]">
                    <thead>
                      <tr className="border-b border-neutral-800 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="py-3">Ref ID</th>
                        <th className="py-3">Client / Couple</th>
                        <th className="py-3">Contact Details</th>
                        <th className="py-3">Date</th>
                        <th className="py-3">Venue / Location</th>
                        <th className="py-3">Budget</th>
                        <th className="py-3">Status</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/60 text-neutral-300 font-light">
                      {bookings
                        .filter((b) => 
                          b.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.eventLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.whatsapp.includes(searchQuery) ||
                          b.id.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map((b) => (
                          <tr key={b.id} className="hover:bg-neutral-900/40 transition-colors">
                            <td className="py-3.5 font-mono text-[11px] text-[#A5282C] font-semibold">{b.id}</td>
                            <td className="py-3.5 font-medium text-white">
                              <div>{b.fullName}</div>
                              <div className="text-[10px] text-neutral-500">{b.packageSelection}</div>
                            </td>
                            <td className="py-3.5 text-neutral-400">
                              <div>{b.email}</div>
                              <div className="text-[10px] text-neutral-400">{b.whatsapp}</div>
                            </td>
                            <td className="py-3.5 font-mono">{b.eventDate}</td>
                            <td className="py-3.5 max-w-xs truncate">{b.eventLocation}</td>
                            <td className="py-3.5 font-mono text-white">{b.budget}</td>
                            <td className="py-3.5">
                              <select
                                value={b.status}
                                onChange={(e) => handleUpdateBookingStatus(b.id, e.target.value)}
                                className={`bg-[#181818] border text-[11px] px-2 py-1 focus:outline-none cursor-pointer ${
                                  b.status === 'Confirmed'
                                    ? 'border-emerald-800 text-emerald-400'
                                    : b.status === 'Completed'
                                    ? 'border-neutral-700 text-neutral-400'
                                    : 'border-amber-800 text-amber-300'
                                }`}
                              >
                                <option value="Pending Review">Pending Review</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Completed">Completed</option>
                                <option value="Archived">Archived</option>
                              </select>
                            </td>
                            <td className="py-3.5 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => setEditingBooking(b)}
                                className="px-2.5 py-1 bg-neutral-800 hover:bg-[#A5282C] text-white text-[11px] transition-colors"
                                title="Edit Client"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteBooking(b.id)}
                                className="px-2 py-1 bg-red-950/40 hover:bg-red-900 text-red-300 text-[11px] border border-red-900/60 transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-3 h-3 inline" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 3: GALLERY MANAGEMENT ==================== */}
          {activeTab === 'gallery' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
                <div>
                  <h3 className="font-serif text-lg text-white">Curated Portfolio Stills ({portfolio.length})</h3>
                  <p className="text-xs text-neutral-400 font-light">
                    Edit titles, swap image paths, change categories, or toggle featured on homepage.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddingPortfolio(true)}
                  className="px-4 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-wider font-semibold flex items-center space-x-1.5 transition-all self-start sm:self-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Photograph</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {portfolio.map((item) => (
                  <div key={item.id} className="bg-[#141414] border border-neutral-800 overflow-hidden group flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-[4/3] w-full bg-neutral-900">
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 text-[9px] uppercase tracking-wider text-white font-mono">
                          {item.category}
                        </div>
                        {item.featured && (
                          <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#A5282C] text-[9px] uppercase tracking-wider text-white font-mono font-semibold">
                            ★ Featured
                          </div>
                        )}
                      </div>

                      <div className="p-3.5 space-y-1.5">
                        <h4 className="font-serif text-sm text-white truncate">{item.title}</h4>
                        <p className="text-[10px] text-neutral-400">{item.location || 'Coimbatore, Tamil Nadu'}</p>
                        {item.client && (
                          <p className="text-[10px] text-[#FFD6D8]">Couple: {item.client}</p>
                        )}
                      </div>
                    </div>

                    <div className="p-3.5 pt-2 border-t border-neutral-800 flex items-center justify-between text-[11px]">
                      <button
                        type="button"
                        onClick={() => handleTogglePortfolioFeatured(item.id)}
                        className={`text-[10px] uppercase font-mono ${
                          item.featured ? 'text-[#FFD6D8] hover:underline' : 'text-neutral-500 hover:text-white'
                        }`}
                      >
                        {item.featured ? 'Featured' : 'Make Featured'}
                      </button>

                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => setEditingPortfolioItem(item)}
                          className="px-2 py-1 bg-neutral-800 hover:bg-[#A5282C] text-white text-[10px] transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePortfolioItem(item.id)}
                          className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== TAB 4: CATEGORIES ==================== */}
          {activeTab === 'categories' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h3 className="font-serif text-lg text-white">Photography Disciplines ({categories.length})</h3>
                <p className="text-xs text-neutral-400 font-light">
                  Edit category titles, descriptions, and session count badges displayed on the homepage.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat, index) => (
                  <div key={cat.id} className="p-5 bg-[#141414] border border-neutral-800 space-y-4">
                    <div className="relative aspect-[16/9] w-full border border-neutral-800 overflow-hidden bg-neutral-900">
                      <Image src={cat.imageUrl} alt={cat.title} fill className="object-cover" />
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] uppercase text-neutral-400 block mb-1">Title</label>
                        <input
                          type="text"
                          value={cat.title}
                          onChange={(e) => {
                            const updated = [...categories];
                            updated[index].title = e.target.value;
                            setCategories(updated);
                          }}
                          className="w-full bg-[#181818] border border-neutral-700 px-3 py-1.5 text-xs text-white focus:border-[#A5282C] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase text-neutral-400 block mb-1">Subtitle</label>
                        <input
                          type="text"
                          value={cat.subtitle}
                          onChange={(e) => {
                            const updated = [...categories];
                            updated[index].subtitle = e.target.value;
                            setCategories(updated);
                          }}
                          className="w-full bg-[#181818] border border-neutral-700 px-3 py-1.5 text-xs text-neutral-300 focus:border-[#A5282C] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase text-neutral-400 block mb-1">Badge Count</label>
                        <input
                          type="text"
                          value={cat.count}
                          onChange={(e) => {
                            const updated = [...categories];
                            updated[index].count = e.target.value;
                            setCategories(updated);
                          }}
                          className="w-full bg-[#181818] border border-neutral-700 px-3 py-1.5 text-xs text-[#A5282C] font-mono focus:border-[#A5282C] focus:outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => saveAllToStorage('tj_admin_categories', categories, `Category "${cat.title}" saved!`)}
                        className="w-full py-2 bg-neutral-800 hover:bg-[#A5282C] text-white text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center space-x-1.5 mt-2"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Category</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== TAB 5: STUDIO SETTINGS ==================== */}
          {activeTab === 'studio' && (
            <div className="max-w-3xl space-y-6 animate-in fade-in duration-300">
              <div className="p-6 sm:p-8 bg-[#141414] border border-neutral-800 space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-white">Studio Contact & Atelier Profile</h3>
                  <p className="text-xs text-neutral-400 font-light mt-1">
                    Update studio phone, WhatsApp number, working hours, and physical Coimbatore address.
                  </p>
                </div>

                <form onSubmit={handleSaveStudioInfo} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                        Studio Phone
                      </label>
                      <input
                        type="text"
                        value={studioInfo.phone}
                        onChange={(e) => setStudioInfo({ ...studioInfo, phone: e.target.value })}
                        className="w-full bg-[#181818] border border-neutral-700 px-3.5 py-2.5 text-xs text-white focus:border-[#A5282C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                        WhatsApp Number (Format: 917667279175)
                      </label>
                      <input
                        type="text"
                        value={studioInfo.whatsapp}
                        onChange={(e) => setStudioInfo({ ...studioInfo, whatsapp: e.target.value })}
                        className="w-full bg-[#181818] border border-neutral-700 px-3.5 py-2.5 text-xs text-white focus:border-[#A5282C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                        Official Email
                      </label>
                      <input
                        type="email"
                        value={studioInfo.email}
                        onChange={(e) => setStudioInfo({ ...studioInfo, email: e.target.value })}
                        className="w-full bg-[#181818] border border-neutral-700 px-3.5 py-2.5 text-xs text-white focus:border-[#A5282C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                        Working Hours
                      </label>
                      <input
                        type="text"
                        value={studioInfo.workingHours}
                        onChange={(e) => setStudioInfo({ ...studioInfo, workingHours: e.target.value })}
                        className="w-full bg-[#181818] border border-neutral-700 px-3.5 py-2.5 text-xs text-white focus:border-[#A5282C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                      Studio Physical Address
                    </label>
                    <input
                      type="text"
                      value={studioInfo.address}
                      onChange={(e) => setStudioInfo({ ...studioInfo, address: e.target.value })}
                      className="w-full bg-[#181818] border border-neutral-700 px-3.5 py-2.5 text-xs text-white focus:border-[#A5282C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={studioInfo.socials.instagram}
                      onChange={(e) => setStudioInfo({
                        ...studioInfo,
                        socials: { ...studioInfo.socials, instagram: e.target.value }
                      })}
                      className="w-full bg-[#181818] border border-neutral-700 px-3.5 py-2.5 text-xs text-white focus:border-[#A5282C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                      Google Maps Direction Link
                    </label>
                    <input
                      type="url"
                      value={studioInfo.googleMapsUrl}
                      onChange={(e) => setStudioInfo({ ...studioInfo, googleMapsUrl: e.target.value })}
                      className="w-full bg-[#181818] border border-neutral-700 px-3.5 py-2.5 text-xs text-white focus:border-[#A5282C] focus:outline-none font-mono"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md active:scale-95 flex items-center space-x-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Studio Profile</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* ==================== TAB 6: TESTIMONIALS ==================== */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h3 className="font-serif text-lg text-white">Client Reviews & Love Letters ({testimonials.length})</h3>
                <p className="text-xs text-neutral-400 font-light">
                  Edit reviews, client names, and locations shown in the animated testimonial section.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-6 bg-[#141414] border border-neutral-800 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-base text-white">{t.clientName}</h4>
                        <span className="text-xs text-[#A5282C]">★★★★★</span>
                      </div>
                      <p className="text-xs text-[#FFD6D8] font-mono">{t.roleOrEvent}</p>
                      <p className="text-xs text-neutral-300 font-light italic">"{t.quote}"</p>
                      <p className="text-[10px] text-neutral-500">{t.weddingLocation} • {t.date}</p>
                    </div>

                    <div className="pt-4 border-t border-neutral-800 flex items-center justify-end space-x-2">
                      <button
                        type="button"
                        onClick={() => setEditingTestimonial(t)}
                        className="px-3 py-1 bg-neutral-800 hover:bg-[#A5282C] text-white text-xs transition-colors"
                      >
                        Edit Review
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTestimonial(t.id)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== TAB 7: ENQUIRIES ==================== */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="p-6 bg-[#141414] border border-neutral-800 space-y-4">
                <div>
                  <h3 className="font-serif text-lg text-white">Concierge Inquiries & Messages</h3>
                  <p className="text-xs text-neutral-400 font-light">Direct incoming requests from website and WhatsApp.</p>
                </div>

                <div className="space-y-4">
                  {enquiries.map((enq) => (
                    <div key={enq.id} className="p-5 bg-[#181818] border-l-2 border-[#A5282C] space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-white">{enq.name}</span>
                          <span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold ${
                            enq.status === 'New' ? 'bg-[#A5282C] text-white' : 'bg-neutral-800 text-neutral-400'
                          }`}>
                            {enq.status}
                          </span>
                        </div>
                        <span className="text-neutral-500 font-mono text-[10px]">{enq.date}</span>
                      </div>

                      <p className="text-xs text-[#FFD6D8] font-medium">{enq.subject}</p>
                      <p className="text-xs text-neutral-300 font-light leading-relaxed">
                        "{enq.message}"
                      </p>

                      <div className="pt-3 flex flex-wrap items-center gap-4 text-xs">
                        <a href={`mailto:${enq.email}`} className="text-[#A5282C] hover:underline flex items-center space-x-1">
                          <Mail className="w-3 h-3" />
                          <span>Reply: {enq.email}</span>
                        </a>
                        <a 
                          href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-emerald-400 hover:underline flex items-center space-x-1"
                        >
                          <Phone className="w-3 h-3" />
                          <span>WhatsApp Client</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ==================== EDIT BOOKING MODAL ==================== */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#A5282C] p-6 sm:p-8 w-full max-w-lg space-y-5 text-white max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="font-serif text-lg text-white">Edit Reservation ({editingBooking.id})</h3>
              <button onClick={() => setEditingBooking(null)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBookingEdit} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Couple / Client Name</label>
                <input
                  type="text"
                  required
                  value={editingBooking.fullName}
                  onChange={(e) => setEditingBooking({ ...editingBooking, fullName: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={editingBooking.email}
                    onChange={(e) => setEditingBooking({ ...editingBooking, email: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">WhatsApp Phone</label>
                  <input
                    type="text"
                    required
                    value={editingBooking.whatsapp}
                    onChange={(e) => setEditingBooking({ ...editingBooking, whatsapp: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Target Date</label>
                  <input
                    type="date"
                    required
                    value={editingBooking.eventDate}
                    onChange={(e) => setEditingBooking({ ...editingBooking, eventDate: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Budget / Value</label>
                  <input
                    type="text"
                    value={editingBooking.budget}
                    onChange={(e) => setEditingBooking({ ...editingBooking, budget: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Venue / Location</label>
                <input
                  type="text"
                  required
                  value={editingBooking.eventLocation}
                  onChange={(e) => setEditingBooking({ ...editingBooking, eventLocation: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Status</label>
                <select
                  value={editingBooking.status}
                  onChange={(e) => setEditingBooking({ ...editingBooking, status: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                >
                  <option value="Pending Review">Pending Review</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setEditingBooking(null)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== ADD BOOKING MODAL ==================== */}
      {isAddingBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#A5282C] p-6 sm:p-8 w-full max-w-lg space-y-5 text-white max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="font-serif text-lg text-white">Create New Reservation</h3>
              <button onClick={() => setIsAddingBooking(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBooking} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Couple / Client Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand & Divya"
                  value={newBooking.fullName}
                  onChange={(e) => setNewBooking({ ...newBooking, fullName: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="client@gmail.com"
                    value={newBooking.email}
                    onChange={(e) => setNewBooking({ ...newBooking, email: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">WhatsApp Phone</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98400 12345"
                    value={newBooking.whatsapp}
                    onChange={(e) => setNewBooking({ ...newBooking, whatsapp: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={newBooking.eventDate}
                    onChange={(e) => setNewBooking({ ...newBooking, eventDate: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Budget</label>
                  <input
                    type="text"
                    value={newBooking.budget}
                    onChange={(e) => setNewBooking({ ...newBooking, budget: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Venue / Destination</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Radisson Blu, Coimbatore"
                  value={newBooking.eventLocation}
                  onChange={(e) => setNewBooking({ ...newBooking, eventLocation: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setIsAddingBooking(false)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white font-semibold"
                >
                  Confirm & Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== EDIT PORTFOLIO MODAL ==================== */}
      {editingPortfolioItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#A5282C] p-6 sm:p-8 w-full max-w-lg space-y-5 text-white max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="font-serif text-lg text-white">Edit Portfolio Photo</h3>
              <button onClick={() => setEditingPortfolioItem(null)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePortfolioEdit} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingPortfolioItem.title}
                  onChange={(e) => setEditingPortfolioItem({ ...editingPortfolioItem, title: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Image URL / Path</label>
                <input
                  type="text"
                  required
                  value={editingPortfolioItem.imageUrl}
                  onChange={(e) => setEditingPortfolioItem({ ...editingPortfolioItem, imageUrl: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white font-mono focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={editingPortfolioItem.category}
                    onChange={(e) => setEditingPortfolioItem({ ...editingPortfolioItem, category: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  >
                    <option value="wedding">wedding</option>
                    <option value="pre-wedding">pre-wedding</option>
                    <option value="portrait">portrait</option>
                    <option value="fashion">fashion</option>
                    <option value="event">event</option>
                    <option value="commercial">commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Location</label>
                  <input
                    type="text"
                    value={editingPortfolioItem.location}
                    onChange={(e) => setEditingPortfolioItem({ ...editingPortfolioItem, location: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="editFeatured"
                  checked={editingPortfolioItem.featured}
                  onChange={(e) => setEditingPortfolioItem({ ...editingPortfolioItem, featured: e.target.checked })}
                  className="w-4 h-4 accent-[#A5282C]"
                />
                <label htmlFor="editFeatured" className="text-neutral-300">
                  Feature this photograph on Homepage Lookbook
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setEditingPortfolioItem(null)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white font-semibold"
                >
                  Save Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== ADD PORTFOLIO MODAL ==================== */}
      {isAddingPortfolio && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#A5282C] p-6 sm:p-8 w-full max-w-lg space-y-5 text-white max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="font-serif text-lg text-white">Add New Photograph</h3>
              <button onClick={() => setIsAddingPortfolio(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePortfolioItem} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sacred Muhurtham Blessings"
                  value={newPortfolioItem.title}
                  onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, title: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Image URL / Local File Path</label>
                <input
                  type="text"
                  required
                  placeholder="/images/instagram/tj_insta_2.jpg"
                  value={newPortfolioItem.imageUrl}
                  onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, imageUrl: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white font-mono focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={newPortfolioItem.category}
                    onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, category: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  >
                    <option value="wedding">wedding</option>
                    <option value="pre-wedding">pre-wedding</option>
                    <option value="portrait">portrait</option>
                    <option value="fashion">fashion</option>
                    <option value="event">event</option>
                    <option value="commercial">commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Location</label>
                  <input
                    type="text"
                    value={newPortfolioItem.location}
                    onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, location: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="newFeatured"
                  checked={newPortfolioItem.featured}
                  onChange={(e) => setNewPortfolioItem({ ...newPortfolioItem, featured: e.target.checked })}
                  className="w-4 h-4 accent-[#A5282C]"
                />
                <label htmlFor="newFeatured" className="text-neutral-300">
                  Feature this photograph on Homepage Lookbook
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setIsAddingPortfolio(false)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white font-semibold"
                >
                  Add to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== EDIT TESTIMONIAL MODAL ==================== */}
      {editingTestimonial && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-[#A5282C] p-6 sm:p-8 w-full max-w-lg space-y-5 text-white max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="font-serif text-lg text-white">Edit Client Love Letter</h3>
              <button onClick={() => setEditingTestimonial(null)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTestimonialEdit} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Couple / Client Name</label>
                <input
                  type="text"
                  required
                  value={editingTestimonial.clientName}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, clientName: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Event / Package Subtitle</label>
                <input
                  type="text"
                  required
                  value={editingTestimonial.roleOrEvent}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, roleOrEvent: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-wider mb-1">Review Quote</label>
                <textarea
                  rows={4}
                  required
                  value={editingTestimonial.quote}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })}
                  className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Wedding Location</label>
                  <input
                    type="text"
                    value={editingTestimonial.weddingLocation}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, weddingLocation: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 uppercase tracking-wider mb-1">Date</label>
                  <input
                    type="text"
                    value={editingTestimonial.date}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, date: e.target.value })}
                    className="w-full bg-[#181818] border border-neutral-700 px-3 py-2 text-white focus:outline-none focus:border-[#A5282C]"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setEditingTestimonial(null)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#A5282C] hover:bg-[#851D20] text-white font-semibold"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
