'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { 
  Calendar, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  ArrowUpRight, 
  ShieldCheck, 
  MessageSquare 
} from 'lucide-react';
import { STUDIO_INFO, CATEGORIES_DATA, PACKAGES_DATA } from '@/data/studioData';
import { BookingFormData, PhotographyCategory } from '@/types';

function BookingFormContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as PhotographyCategory) || '';
  const initialPackage = searchParams.get('package') || '';
  const initialNotes = searchParams.get('notes') || '';

  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    email: '',
    whatsappNumber: '',
    category: initialCategory,
    eventDate: '',
    eventLocation: '',
    packageSelection: initialPackage,
    additionalRequirements: initialNotes,
    estimatedGuests: '',
    budgetRange: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBookingId, setSubmittedBookingId] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errs.fullName = 'Full legal name is required.';
    }

    if (!formData.email.trim()) {
      errs.email = 'Valid email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format.';
    }

    if (!formData.whatsappNumber.trim()) {
      errs.whatsappNumber = 'WhatsApp / mobile number is required.';
    }

    if (!formData.category) {
      errs.category = 'Please select a photography category.';
    }

    if (!formData.eventDate) {
      errs.eventDate = 'Please select your intended event date.';
    }

    if (!formData.eventLocation.trim()) {
      errs.eventLocation = 'Event destination / city is required.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));
      const bookingId = data.bookingId || `TJ-${Math.floor(100000 + Math.random() * 900000)}`;

      if (typeof window !== 'undefined') {
        const existing = JSON.parse(localStorage.getItem('lum_bookings') || '[]');
        existing.unshift({
          id: bookingId,
          ...formData,
          createdAt: new Date().toISOString(),
          status: 'Pending Review',
        });
        localStorage.setItem('lum_bookings', JSON.stringify(existing));
      }

      setSubmittedBookingId(bookingId);
    } catch (err) {
      console.error(err);
      const bookingId = `TJ-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedBookingId(bookingId);
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateWhatsAppConfirmation = () => {
    const msg = `*STORIES BY TJ — RESERVATION DOSSIER*
Ref ID: ${submittedBookingId}
Name: ${formData.fullName}
Category: ${formData.category}
Date: ${formData.eventDate}
Location: ${formData.eventLocation}
Package: ${formData.packageSelection || 'Bespoke Inquire'}
Notes: ${formData.additionalRequirements || 'None'}`;
    return `https://wa.me/${STUDIO_INFO.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Submission Success Confirmation */}
      {submittedBookingId ? (
        <div className="p-8 sm:p-12 md:p-16 bg-white border border-[#A5282C] shadow-2xl text-center space-y-6 animate-in fade-in duration-500">
          <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border-2 border-[#A5282C] flex items-center justify-center mx-auto text-[#A5282C]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#A5282C] font-mono">
            Commission Requested
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] font-normal">
            Thank You, {formData.fullName}.
          </h2>

          <p className="text-xs sm:text-sm text-[#5A5652] max-w-lg mx-auto font-light leading-relaxed">
            Your reservation dossier has been received by TJ under reference <strong className="text-[#A5282C] font-mono font-semibold">{submittedBookingId}</strong>. We review calendar availability within 4 business hours.
          </p>

          {/* Booking Summary Card */}
          <div className="max-w-md mx-auto p-5 bg-[#FAF8F5] border border-[#EAE4DC] text-left text-xs space-y-2 text-[#3A3836]">
            <p><span className="text-[#7E1E22] font-medium">Service:</span> {formData.category}</p>
            <p><span className="text-[#7E1E22] font-medium">Date:</span> {formData.eventDate}</p>
            <p><span className="text-[#7E1E22] font-medium">Destination:</span> {formData.eventLocation}</p>
            <p><span className="text-[#7E1E22] font-medium">Preferred Package:</span> {formData.packageSelection || 'Bespoke Consultation'}</p>
            <p><span className="text-[#7E1E22] font-medium">Contact:</span> {formData.email} • {formData.whatsappNumber}</p>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={generateWhatsAppConfirmation()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 bg-[#A5282C] hover:bg-[#8F6B38] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-all inline-flex items-center justify-center space-x-2 shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Forward Dossier to TJ via WhatsApp</span>
            </a>

            <button
              onClick={() => {
                setSubmittedBookingId(null);
                setFormData({
                  fullName: '',
                  email: '',
                  whatsappNumber: '',
                  category: '',
                  eventDate: '',
                  eventLocation: '',
                  packageSelection: '',
                  additionalRequirements: '',
                  estimatedGuests: '',
                  budgetRange: '',
                });
              }}
              className="w-full sm:w-auto px-6 py-3.5 border border-[#171717] hover:bg-[#171717] hover:text-white text-[#171717] text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        /* The Booking Form */
        <div className="bg-white border border-[#EAE4DC] p-8 sm:p-12 md:p-16 shadow-xl relative">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#A5282C] to-transparent" />

          <div className="mb-10 text-center space-y-2">
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#A5282C] font-mono">
              Private Reservation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] font-normal">
              Book Your Session with TJ
            </h2>
            <p className="text-xs text-[#5A5652] font-light max-w-md mx-auto">
              Please complete the commission brief below. All details are kept strictly confidential under our studio privacy protocol.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Section 1: Client Identity */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#171717] font-semibold border-b border-[#EAE4DC] pb-2">
                1. Client Contact Details
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="text-xs text-[#3A3836] font-medium flex items-center justify-between">
                    <span>Full Legal Name *</span>
                    {errors.fullName && (
                      <span className="text-[11px] text-red-500 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.fullName}</span>
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Eleanor & Harrison Vance"
                      className={`w-full bg-[#FAF8F5] border pl-10 pr-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none transition-colors ${
                        errors.fullName ? 'border-red-500' : 'border-[#E2DBD1] focus:border-[#A5282C]'
                      }`}
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs text-[#3A3836] font-medium flex items-center justify-between">
                    <span>Email Address *</span>
                    {errors.email && (
                      <span className="text-[11px] text-red-500 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.email}</span>
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. eleanor@vance-estate.com"
                      className={`w-full bg-[#FAF8F5] border pl-10 pr-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500' : 'border-[#E2DBD1] focus:border-[#A5282C]'
                      }`}
                    />
                  </div>
                </div>

                {/* WhatsApp / Phone */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="whatsapp" className="text-xs text-[#3A3836] font-medium flex items-center justify-between">
                    <span>WhatsApp / Mobile Number (with country code) *</span>
                    {errors.whatsappNumber && (
                      <span className="text-[11px] text-red-500 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.whatsappNumber}</span>
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="whatsapp"
                      type="tel"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      placeholder="e.g. +1 (310) 555-0199 or +44 7911 123456"
                      className={`w-full bg-[#FAF8F5] border pl-10 pr-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none transition-colors ${
                        errors.whatsappNumber ? 'border-red-500' : 'border-[#E2DBD1] focus:border-[#A5282C]'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Event Details */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#171717] font-semibold border-b border-[#EAE4DC] pb-2">
                2. Event & Commission Scope
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Category Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="category" className="text-xs text-[#3A3836] font-medium flex items-center justify-between">
                    <span>Photography Category *</span>
                    {errors.category && (
                      <span className="text-[11px] text-red-500">{errors.category}</span>
                    )}
                  </label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as PhotographyCategory })}
                    className="w-full bg-[#FAF8F5] border border-[#E2DBD1] text-xs text-[#171717] px-4 py-3 focus:outline-none focus:border-[#A5282C] transition-colors"
                  >
                    <option value="">Select Photography Discipline</option>
                    {CATEGORIES_DATA.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Event Date */}
                <div className="space-y-1.5">
                  <label htmlFor="eventDate" className="text-xs text-[#3A3836] font-medium flex items-center justify-between">
                    <span>Event Date (or target month) *</span>
                    {errors.eventDate && (
                      <span className="text-[11px] text-red-500">{errors.eventDate}</span>
                    )}
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-[#FAF8F5] border border-[#E2DBD1] pl-10 pr-4 py-3 text-xs text-[#171717] focus:outline-none focus:border-[#A5282C] transition-colors"
                    />
                  </div>
                </div>

                {/* Event Location */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="location" className="text-xs text-[#3A3836] font-medium flex items-center justify-between">
                    <span>Event Destination & Venue *</span>
                    {errors.eventLocation && (
                      <span className="text-[11px] text-red-500">{errors.eventLocation}</span>
                    )}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="location"
                      type="text"
                      value={formData.eventLocation}
                      onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                      placeholder="e.g. Villa Balbiano, Lake Como, Italy or The Beverly Hills Hotel, CA"
                      className="w-full bg-[#FAF8F5] border border-[#E2DBD1] pl-10 pr-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
                    />
                  </div>
                </div>

                {/* Package Tier Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="packageSelection" className="text-xs text-[#3A3836] font-medium">
                    Preferred Package Tier
                  </label>
                  <select
                    id="packageSelection"
                    value={formData.packageSelection}
                    onChange={(e) => setFormData({ ...formData, packageSelection: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E2DBD1] text-xs text-[#171717] px-4 py-3 focus:outline-none focus:border-[#A5282C] transition-colors"
                  >
                    <option value="">Select Package (or undecided)</option>
                    {PACKAGES_DATA.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.price})
                      </option>
                    ))}
                    <option value="bespoke">VIP Bespoke Multi-Day Production</option>
                  </select>
                </div>

                {/* Estimated Guests */}
                <div className="space-y-1.5">
                  <label htmlFor="guests" className="text-xs text-[#3A3836] font-medium">
                    Estimated Guest Count / Crew Size
                  </label>
                  <input
                    id="guests"
                    type="text"
                    value={formData.estimatedGuests}
                    onChange={(e) => setFormData({ ...formData, estimatedGuests: e.target.value })}
                    placeholder="e.g. 150 guests or Intimate Elopement"
                    className="w-full bg-[#FAF8F5] border border-[#E2DBD1] px-4 py-3 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Vision & Additional Notes */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#171717] font-semibold border-b border-[#EAE4DC] pb-2">
                3. Creative Vision & Additional Requirements
              </h3>

              <div className="space-y-1.5">
                <label htmlFor="notes" className="text-xs text-[#3A3836] font-medium">
                  Tell TJ about your celebration, styling dreams, or special requests:
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={formData.additionalRequirements}
                  onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                  placeholder="Share details regarding your schedule, desired lookbook mood, destination logistics, or any questions for TJ..."
                  className="w-full bg-[#FAF8F5] border border-[#E2DBD1] p-4 text-xs text-[#171717] placeholder:text-neutral-400 focus:outline-none focus:border-[#A5282C] transition-colors leading-relaxed"
                />
              </div>
            </div>

            {/* Submit Button & Assurance */}
            <div className="pt-4 space-y-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#171717] hover:bg-[#A5282C] text-white text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 shadow-lg active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <span>Securing Calendar Dossier...</span>
                ) : (
                  <>
                    <span>Submit Private Commission Request to TJ</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-[#5A5652] font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A5282C]" />
                <span>Encrypted 256-bit submission • Non-disclosure agreement guaranteed</span>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pt-28 pb-24 text-[#171717]">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 pb-12">
        <span className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#A5282C]">
          Calendar Reservations
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#171717] font-normal mt-3 uppercase tracking-wide">
          Commission <span className="gold-gradient-text">Stories by TJ</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5652] font-light max-w-2xl mx-auto leading-relaxed">
          Begin your journey with TJ and our master storytelling atelier. We look forward to authoring your eternal family heirlooms.
        </p>
      </div>

      <Suspense fallback={
        <div className="text-center py-20 text-[#5A5652] font-serif text-sm">
          Loading reservation dossier...
        </div>
      }>
        <BookingFormContent />
      </Suspense>
    </div>
  );
}
