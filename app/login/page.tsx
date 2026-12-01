'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  Download,
  CheckCircle2,
  Sparkles,
  LogOut,
  Calendar,
  MapPin,
  FolderDown,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  AlertCircle,
  Loader2,
  Home,
} from 'lucide-react';
import {
  validateEmail,
  validatePassword,
  validateCode,
  validateLogin,
  type LoginErrors,
  type LoginFields,
  type LoginMethod,
} from '@/lib/authValidation';

// Demo Client Vault Data
const DEMO_CLIENT = {
  coupleName: 'Ananya & Karthik',
  eventDate: 'February 18, 2026',
  location: 'The Leela Palace, Chennai & Coimbatore Atelier',
  package: 'Signature Royal Heritage Commission',
  status: 'Ready for High-Res Download',
  totalPhotos: 842,
  coverImage: '/images/instagram/tj_insta_1.jpg',
  highlights: [
    { id: 1, title: 'Muhurtham & Sacred Vows', category: 'Ceremony', count: 240, image: '/images/instagram/tj_insta_1.jpg' },
    { id: 2, title: 'Royal Bridal Portraits', category: 'Portraits', count: 185, image: '/images/instagram/tj_insta_2.jpg' },
    { id: 3, title: 'Grand Palace Reception', category: 'Reception', count: 260, image: '/images/instagram/tj_insta_3.jpg' },
    { id: 4, title: 'Vibrant Haldi & Sangeet', category: 'Celebration', count: 157, image: '/images/instagram/tj_insta_4.jpg' },
  ],
};

const DEMO_CREDENTIALS = { email: 'ananya.karthik@example.com', password: 'Heirloom@2026', code: 'TJ-2026-AK' };

// Left-panel slideshow — studio's own frames (cropped from the top so no watermark/logo shows)
const SHOWCASE = [
  { src: '/images/instagram/tj_insta_1.jpg', caption: 'Muhurtham glances, Coimbatore', position: 'center 20%' },
  { src: '/images/instagram/tj_insta_14.jpg', caption: 'Bridal mirror moments', position: 'center 20%' },
  { src: '/images/login-camera.png', caption: 'Behind every frame', position: 'center' },
];

const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 30;
const SESSION_KEY = 'tj-client-session';

export default function ClientLoginPage() {
  const [method, setMethod] = useState<LoginMethod>('email');
  const [fields, setFields] = useState<LoginFields>({ email: '', password: '', code: '' });
  const [touched, setTouched] = useState<Partial<Record<keyof LoginFields, boolean>>>({});
  const [errors, setErrors] = useState<LoginErrors>({});
  const [formError, setFormError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [slide, setSlide] = useState(0);

  const [session, setSession] = useState<{ coupleName: string } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const codeRef = useRef<HTMLInputElement>(null);

  // Restore session for this tab
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = sessionStorage.getItem(SESSION_KEY);
        if (saved) setSession(JSON.parse(saved));
      } catch { /* storage unavailable */ }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Slideshow
  useEffect(() => {
    // Restarts on every slide change so a clicked indicator gets a full 6s.
    const t = setTimeout(() => setSlide((s) => (s + 1) % SHOWCASE.length), 6000);
    return () => clearTimeout(t);
  }, [slide]);

  // Lockout countdown
  useEffect(() => {
    if (!lockedUntil) return;
    const t = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= lockedUntil) {
        setLockedUntil(null);
        setFailedAttempts(0);
        setFormError('');
      }
    }, 1000);
    return () => clearInterval(t);
  }, [lockedUntil]);

  const isLocked = lockedUntil !== null && now < lockedUntil;
  const secondsLeft = isLocked ? Math.ceil((lockedUntil! - now) / 1000) : 0;

  const fieldValidators: Record<keyof LoginFields, (v: string) => string | undefined> = {
    email: validateEmail,
    password: validatePassword,
    code: validateCode,
  };

  const updateField = (name: keyof LoginFields, value: string) => {
    setFields((f) => ({ ...f, [name]: value }));
    setFormError('');
    // Re-validate live once the user has left the field at least once
    if (touched[name]) setErrors((e) => ({ ...e, [name]: fieldValidators[name](value) }));
  };

  const blurField = (name: keyof LoginFields) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: fieldValidators[name](fields[name]) }));
  };

  const switchMethod = (m: LoginMethod) => {
    setMethod(m);
    setErrors({});
    setTouched({});
    setFormError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || isLocked) return;
    setFormError('');

    // Step 1 — client-side validation
    const v = validateLogin(method, fields);
    setErrors(v);
    setTouched(method === 'email' ? { email: true, password: true } : { code: true });
    if (Object.keys(v).length > 0) {
      if (v.email) emailRef.current?.focus();
      else if (v.password) passwordRef.current?.focus();
      else if (v.code) codeRef.current?.focus();
      return;
    }

    // Step 2 — server verification
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          method === 'email' ? { method, email: fields.email, password: fields.password } : { method, code: fields.code }
        ),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        const s = { coupleName: data.coupleName as string };
        try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch { /* ignore */ }
        setFailedAttempts(0);
        setFields({ email: '', password: '', code: '' });
        setSession(s);
        window.scrollTo(0, 0);
        return;
      }

      if (data.fieldErrors) setErrors(data.fieldErrors);
      const attempts = failedAttempts + 1;
      setFailedAttempts(attempts);
      if (attempts >= MAX_ATTEMPTS) {
        setLockedUntil(Date.now() + LOCK_SECONDS * 1000);
        setNow(Date.now());
        setFormError(`Too many failed attempts. Please wait ${LOCK_SECONDS} seconds before trying again.`);
      } else {
        const left = MAX_ATTEMPTS - attempts;
        setFormError(`${data.error || 'Sign in failed.'} ${left} attempt${left === 1 ? '' : 's'} remaining.`);
      }
    } catch {
      setFormError('Could not reach the server. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setFields({ ...DEMO_CREDENTIALS });
    setErrors({});
    setFormError('');
  };

  const handleLogout = () => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    setSession(null);
    switchMethod('email');
  };

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  const inputBase =
    'w-full h-12 bg-white border rounded-xl px-4 text-[15px] text-[#171717] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-4';
  const inputState = (name: keyof LoginFields) =>
    errors[name] && touched[name]
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-[#DCD5CC] focus:border-[#A5282C] focus:ring-[#A5282C]/10';

  const fieldError = (name: keyof LoginFields) =>
    errors[name] && touched[name] ? (
      <p id={`${name}-error`} role="alert" className="mt-2 flex items-start gap-1.5 text-xs text-red-600">
        <AlertCircle className="w-3.5 h-3.5 mt-px shrink-0" />
        <span>{errors[name]}</span>
      </p>
    ) : null;

  /* ============================== LOGIN ============================== */
  if (!session) {
    return (
      <div className="min-h-screen lg:h-[100svh] lg:min-h-0 lg:overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-[#F6F3EE]">
        {/* Visual panel — studio photography, no logo overlay */}
        <aside className="relative h-56 sm:h-72 lg:h-full overflow-hidden bg-neutral-900">
          {SHOWCASE.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={s.caption}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectPosition: s.position }}
              className={`object-cover scale-[1.04] transition-opacity duration-[1500ms] motion-reduce:transition-none ${
                i === slide ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14 text-white text-center lg:text-left">
            <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#F2A7AA]">Client Portal</span>
            <h2 className="mt-3 mx-auto lg:mx-0 font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.1] font-normal max-w-md">
              Where your stories live forever.
            </h2>
            <p className="hidden sm:block mt-4 text-sm text-white/75 font-light max-w-sm leading-relaxed">
              Relive every ritual, glance and celebration — your private gallery, ready to view, download and share.
            </p>

            {/* Slide indicators */}
            <div className="mt-5 lg:mt-6 flex items-center justify-center lg:justify-start gap-2" aria-hidden="true">
              {SHOWCASE.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setSlide(i)}
                  className={`h-1 rounded-full transition-all duration-500 ${i === slide ? 'w-8 bg-white' : 'w-3 bg-white/40'}`}
                />
              ))}
              <span className="hidden lg:inline ml-3 text-[11px] text-white/60 tracking-wide">{SHOWCASE[slide].caption}</span>
            </div>
          </div>
        </aside>

        {/* Form panel */}
        <section className="relative flex flex-col items-center justify-center px-4 sm:px-8 pt-16 pb-8 lg:pt-12 lg:pb-4 lg:h-full lg:overflow-y-auto bg-[radial-gradient(#e6dfd5_1px,transparent_1px)] [background-size:18px_18px]">
          <Link
            href="/"
            className="group absolute top-5 right-4 sm:right-8 inline-flex items-center gap-2 py-2 text-[11px] uppercase tracking-[0.22em] text-[#8A847E] hover:text-[#171717] transition-colors"
          >
            Return Home
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          {/* Logo, card and help grouped as one compact block */}
          <div className="w-full max-w-[440px]">
            <div className="w-full bg-white rounded-3xl border border-[#EAE4DC] shadow-[0_20px_60px_-20px_rgba(60,40,20,0.18)] px-6 py-6 sm:px-8 sm:py-7">
              <div className="text-center">
                {/* Studio logo in place of the "Client Portal" label */}
                <Link href="/" className="relative mx-auto block h-11 w-[190px]" aria-label="Stories by TJ home">
                  <Image src="/images/logo-transparent.png" alt="Stories by TJ" fill unoptimized className="object-contain" />
                </Link>
                <h1 className="mt-3 font-serif text-3xl sm:text-[2rem] text-[#171717] font-normal">Welcome Back</h1>
                <div className="mx-auto mt-3 h-px w-12 bg-[#A5282C]" />
                <p className="mt-3 text-sm text-[#5A5652] font-light leading-relaxed login-short-hide">
                  {method === 'email'
                    ? 'Enter your credentials to access your personal gallery and bookings.'
                    : 'Enter the couple access code from your delivery message.'}
                </p>
              </div>

              {formError && (
                <div role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                {method === 'email' ? (
                  <>
                    <div>
                      <label htmlFor="email" className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#4A4744] mb-2">
                        Email Address
                      </label>
                      <input
                        ref={emailRef}
                        id="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={fields.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        onBlur={() => blurField('email')}
                        placeholder="name@example.com"
                        aria-invalid={!!(errors.email && touched.email)}
                        aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                        className={`${inputBase} ${inputState('email')}`}
                      />
                      {fieldError('email')}
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#4A4744] mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          ref={passwordRef}
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={fields.password}
                          onChange={(e) => updateField('password', e.target.value)}
                          onBlur={() => { blurField('password'); setCapsLock(false); }}
                          onKeyUp={(e) => setCapsLock(e.getModifierState('CapsLock'))}
                          placeholder="••••••••"
                          aria-invalid={!!(errors.password && touched.password)}
                          aria-describedby={errors.password && touched.password ? 'password-error' : undefined}
                          className={`${inputBase} pr-12 ${inputState('password')}`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          className="absolute inset-y-0 right-0 px-4 flex items-center text-neutral-400 hover:text-[#171717]"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {capsLock && <p className="mt-2 text-xs text-amber-700">Caps Lock is on.</p>}
                      {fieldError('password')}
                    </div>

                    <div className="flex justify-end -mt-2 -mb-1">
                      <a
                        href={`https://wa.me/917667279175?text=${encodeURIComponent('Hello TJ, I forgot my client portal password.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-2 text-xs text-[#8A847E] hover:text-[#A5282C] transition-colors"
                      >
                        Forgot Password?
                      </a>
                    </div>
                  </>
                ) : (
                  <div>
                    <label htmlFor="code" className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#4A4744] mb-2">
                      Couple Access Code
                    </label>
                    <input
                      ref={codeRef}
                      id="code"
                      type="text"
                      autoComplete="one-time-code"
                      autoCapitalize="characters"
                      spellCheck={false}
                      value={fields.code}
                      onChange={(e) => updateField('code', e.target.value.toUpperCase())}
                      onBlur={() => blurField('code')}
                      placeholder="TJ-2026-AK"
                      maxLength={12}
                      aria-invalid={!!(errors.code && touched.code)}
                      aria-describedby={errors.code && touched.code ? 'code-error' : 'code-hint'}
                      className={`${inputBase} font-mono tracking-[0.2em] uppercase ${inputState('code')}`}
                    />
                    {!(errors.code && touched.code) && (
                      <p id="code-hint" className="mt-2 text-xs text-[#8A847E]">
                        Sent with your gallery delivery on WhatsApp or email.
                      </p>
                    )}
                    {fieldError('code')}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || isLocked}
                  className="w-full h-12 rounded-xl bg-[#111] hover:bg-[#A5282C] disabled:bg-neutral-400 disabled:cursor-not-allowed text-white text-xs uppercase tracking-[0.25em] font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying…</span>
                    </>
                  ) : isLocked ? (
                    <span>Try again in {secondsLeft}s</span>
                  ) : (
                    <>
                      <span>{method === 'email' ? 'Sign In' : 'Open Gallery'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="my-4 flex items-center gap-4">
                <span className="h-px flex-1 bg-[#EAE4DC]" />
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#8A847E]">Or continue with</span>
                <span className="h-px flex-1 bg-[#EAE4DC]" />
              </div>

              <button
                type="button"
                onClick={() => switchMethod(method === 'email' ? 'code' : 'email')}
                className="w-full h-12 rounded-xl border border-[#DCD5CC] bg-white hover:border-[#171717] text-sm text-[#171717] transition-colors flex items-center justify-center gap-2.5"
              >
                {method === 'email' ? (
                  <>
                    <KeyRound className="w-4 h-4 text-[#A5282C]" />
                    <span>Couple Access Code</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-[#A5282C]" />
                    <span>Email & Password</span>
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-[#8A847E]">
                Preview the portal?{' '}
                <button type="button" onClick={fillDemo} className="py-2 font-semibold text-[#A5282C] hover:underline">
                  Fill demo credentials
                </button>
              </p>
            </div>

            <p className="mt-3 text-center text-[11px] text-[#8A847E]">
              Need help?{' '}
              <a
                href={`https://wa.me/917667279175?text=${encodeURIComponent('Hello TJ, I need assistance logging into my couple gallery.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 text-[#A5282C] font-medium hover:underline"
              >
                Chat with the studio on WhatsApp
              </a>
            </p>
          </div>
        </section>
      </div>
    );
  }

  /* ============================== CLIENT VAULT ============================== */
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#171717] pb-20">
      {/* Vault header (site navbar is hidden on this route) */}
      <header className="border-b border-[#EAE4DC] bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="relative h-8 w-[140px] sm:w-[160px] shrink-0" aria-label="Stories by TJ home">
            <Image src="/images/logo-transparent.png" alt="Stories by TJ" fill unoptimized className="object-contain object-left" />
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#5A5652] hover:text-[#A5282C]">
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Website</span>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#EAE4DC] gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#A5282C] block">Private Heirlooms Vault</span>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#171717]">{session.coupleName}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="px-5 py-2.5 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.18em] font-semibold flex items-center gap-2 transition-all shadow-sm"
            >
              <FolderDown className="w-4 h-4" />
              <span>Download Master ZIP</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2.5 bg-white border border-[#D5CFC7] hover:bg-neutral-50 text-[#5A5652] hover:text-[#171717] text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {downloadSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <span className="font-semibold block">Preparing High-Resolution Archive</span>
              <span>Generating your uncompressed ZIP package. Your download will start automatically.</span>
            </div>
          </div>
        )}

        {/* Couple Cover Hero */}
        <div className="relative h-[380px] sm:h-[420px] w-full overflow-hidden bg-neutral-900 border border-[#EAE4DC] shadow-lg">
          <Image src={DEMO_CLIENT.coverImage} alt={session.coupleName} fill priority className="object-cover object-[center_30%] brightness-[0.85]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-8 right-5 sm:right-8 text-white flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-mono uppercase tracking-widest text-white mb-2">
                <Sparkles className="w-3 h-3 text-[#FFD6D8]" />
                <span>{DEMO_CLIENT.package}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif tracking-tight text-white mb-2">{session.coupleName}</h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-200 font-light">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#FFD6D8]" />
                  <span>{DEMO_CLIENT.eventDate}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FFD6D8]" />
                  <span>{DEMO_CLIENT.location}</span>
                </span>
              </div>
            </div>

            <div className="bg-black/60 backdrop-blur-md p-3 sm:p-4 border border-white/20 md:text-right">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-300 block">Collection Status</span>
              <span className="text-xs font-semibold text-emerald-400 block mt-0.5">● {DEMO_CLIENT.status}</span>
              <span className="text-[11px] text-neutral-300 block mt-1">{DEMO_CLIENT.totalPhotos} colour-graded photographs</span>
            </div>
          </div>
        </div>

        {/* Gallery Collections */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-[#EAE4DC] gap-4 mb-8">
            <div>
              <h3 className="text-xl font-serif text-[#171717]">Wedding Stories & Chapter Albums</h3>
              <p className="text-xs text-[#7A746E] font-light">Open any collection to view proofs or download individual frames.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEMO_CLIENT.highlights
              .filter((item) => selectedCategory === 'All' || item.category === selectedCategory)
              .map((item) => (
                <div key={item.id} className="group bg-white border border-[#EAE4DC] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="relative h-64 w-full overflow-hidden bg-neutral-900">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-[center_25%] group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 backdrop-blur-md text-white text-[10px] font-mono">
                      {item.count} Photos
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#A5282C] block mb-1">{item.category}</span>
                      <h4 className="text-sm font-serif font-medium text-[#171717] group-hover:text-[#A5282C] transition-colors">{item.title}</h4>
                    </div>
                    <div className="pt-4 mt-3 border-t border-[#F0EBE3] flex items-center justify-between text-xs text-[#5A5652]">
                      <span className="font-mono text-[11px]">Full resolution</span>
                      <button type="button" onClick={handleDownload} className="text-[#A5282C] hover:underline font-medium flex items-center gap-1">
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Album ordering banner */}
        <div className="bg-[#171717] text-white p-6 sm:p-10 border border-neutral-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FFD6D8]">Handcrafted in Coimbatore</span>
            <h3 className="text-2xl font-serif text-white">Commission Your Heirloom Album</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Choose your favourite 120 frames, printed on archival paper with a linen or leather binding.
            </p>
          </div>
          <a
            href={`https://wa.me/917667279175?text=${encodeURIComponent('Hello TJ, we are reviewing our wedding gallery and would like to order our heirloom album.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#A5282C] hover:bg-[#851D20] text-white text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap transition-all shadow-md flex items-center gap-2 shrink-0"
          >
            <span>Curate Album With TJ</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 text-xs text-[#8A847E] hover:text-[#A5282C]">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to sign in
        </button>
      </div>
    </div>
  );
}
