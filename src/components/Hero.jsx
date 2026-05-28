import { useState, useEffect, useRef } from 'react';
import { FaPhone, FaEnvelope, FaWhatsapp, FaStar } from 'react-icons/fa';
import { SITE_CONFIG, STATS } from '../data/siteData';

// ─────────────────────────────────────────────────────────
// Photo path — update this when the real photo is added
// Place the file at: /public/images/shubham-photo.jpg
// ─────────────────────────────────────────────────────────
const PHOTO_SRC = '/images/shubham-photo.jpg';

function PhotoCard() {
  const [imgError, setImgError] = useState(false);

  return (
    /*
     * Photo card heights:
     *   mobile  : h-[320px]
     *   tablet  : h-[400px]
     *   desktop : h-[460px]   ← slightly smaller than before
     *
     * object-position: top ensures Shubham's face / head is always visible
     */
    <div className="relative w-full h-[320px] md:h-[400px] lg:h-[460px] rounded-2xl overflow-hidden gold-border-glow shadow-gold-lg">

      {/* ── Real photo ── */}
      {!imgError && (
        <img
          src={PHOTO_SRC}
          alt="Shubham Saini Realtor"
          className="absolute inset-0 w-full h-full object-cover object-top rounded-2xl"
          onError={() => setImgError(true)}
        />
      )}

      {/* ── Placeholder (shown only when photo file is missing) ── */}
      {imgError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 14px, rgba(230,184,0,0.6) 14px, rgba(230,184,0,0.6) 15px)',
            }}
          />
          <div className="absolute top-0 right-0 w-28 h-28 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full bg-navy-700/80 border-2 border-gold-500/25 flex items-center justify-center">
              <svg className="w-14 h-14 text-gold-500/30" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <p className="text-white/25 text-sm text-center px-4 leading-snug">
              📸 Place photo at<br />
              <span className="text-gold-500/40 text-xs font-mono">public/images/shubham-photo.jpg</span>
            </p>
          </div>
        </div>
      )}

      {/* Subtle bottom gradient — depth / blends with name card below */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-navy-950/60 to-transparent pointer-events-none rounded-b-2xl" />
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      heroRef.current.querySelectorAll('.hero-particle').forEach((p, i) => {
        p.style.transform = `translateY(${scrollY * (0.07 + i * 0.03)}px)`;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden"
    >
      {/* ── Backgrounds ── */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Ambient particles */}
      <div className="hero-particle particle w-[480px] h-[480px] top-[-160px] left-[-160px] opacity-25 pointer-events-none" />
      <div className="hero-particle particle w-64 h-64 bottom-1/4 right-[-40px] opacity-15 pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="hero-particle particle w-44 h-44 top-2/3 left-1/4 opacity-10 pointer-events-none" style={{ animationDelay: '4s' }} />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient opacity-60" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/*
         * Layout strategy:
         *  mobile  (<lg): single column, centered, photo below text
         *  desktop (lg+): 2 columns [text | photo], vertically centered
         *
         * Vertical padding:
         *  mobile:  top pt-28 (clears navbar), bottom pb-16
         *  desktop: symmetric py-20 (section feels natural, not stretched)
         */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-14 items-center pt-28 pb-10 lg:pt-16 lg:pb-16">

          {/* ══════════════════════════════
              LEFT COLUMN — Text content
          ══════════════════════════════ */}
          <div className="flex flex-col gap-5 text-center lg:text-left items-center lg:items-start">

            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/8">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse flex-shrink-0" />
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-300 whitespace-nowrap">
                Available · Ontario, Canada
              </span>
            </div>

            {/* Name heading */}
            <div className="w-full">
              <h1 className="font-serif font-bold leading-[1.05] tracking-tight">
                <span className="gold-shimmer block text-[2.75rem] sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-6xl 2xl:text-7xl">
                  Shubham
                </span>
                <span className="text-white block text-[2.75rem] sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-6xl 2xl:text-7xl">
                  Saini
                </span>
              </h1>
              <div className="w-14 h-[3px] bg-gold-gradient rounded-full mt-3 mx-auto lg:mx-0" />
            </div>

            {/* Sub-headline */}
            <p className="text-base sm:text-[1.05rem] text-white/65 font-light leading-relaxed max-w-md">
              <span className="text-white font-semibold">Realtor / Partner</span> — Helping
              clients buy, sell, and invest with confidence. Professional service backed by
              local expertise and honest guidance.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {[
                { label: 'eXp Realty', icon: '🏢' },
                { label: 'Team Vishal', icon: '🤝' },
                { label: 'Rate-My-Agent ★★★★★', icon: '⭐' },
              ].map((badge) => (
                <span
                  key={badge.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-white/72 whitespace-nowrap"
                >
                  <span>{badge.icon}</span>
                  {badge.label}
                </span>
              ))}
            </div>

            {/* ── CTA Button row ──
                desktop: single row (Call | WhatsApp | Email)
                mobile:  full-width stacked
            */}
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center lg:justify-start">
              <a
                id="hero-call-btn"
                href="tel:+15193819591"
                className="btn-gold justify-center gap-2 w-full sm:w-auto"
              >
                <FaPhone className="w-3.5 h-3.5 flex-shrink-0" />
                Call Now
              </a>

              <a
                id="hero-whatsapp-btn"
                href="https://wa.me/15193819591"
                target="_blank"
                rel="noopener noreferrer"
                className="justify-center gap-2 w-full sm:w-auto inline-flex items-center font-semibold text-sm py-[0.7rem] px-5 rounded-lg whitespace-nowrap
                           bg-green-500/12 border border-green-500/35 text-green-400
                           hover:bg-green-500/22 hover:border-green-400/60 transition-all duration-300"
              >
                <FaWhatsapp className="w-4 h-4 flex-shrink-0" />
                WhatsApp
              </a>

              <a
                id="hero-email-btn"
                href="mailto:shubhsainirealestate@gmail.com"
                className="btn-outline justify-center gap-2 w-full sm:w-auto"
              >
                <FaEnvelope className="w-3.5 h-3.5 flex-shrink-0" />
                Email Me
              </a>
            </div>

            {/* Reviews link */}
            <a
              id="hero-reviews-btn"
              href={SITE_CONFIG.rateMyAgent}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-white/45 hover:text-gold-400 transition-colors self-center lg:self-start"
            >
              <FaStar className="w-3 h-3 text-gold-500/80" />
              View Reviews on Rate-My-Agent
            </a>

            {/* Stats grid */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-serif text-xl sm:text-2xl font-bold gold-text">{stat.value}</p>
                  <p className="text-xs text-white/40 mt-0.5 font-medium leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ══════════════════════════════
              RIGHT COLUMN — Photo card
          ══════════════════════════════ */}
          <div className="flex justify-center lg:justify-end items-center relative">

            {/* Ambient glow behind the card */}
            <div className="absolute w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gold-500/8 blur-3xl animate-float pointer-events-none" />
            <div
              className="absolute w-52 h-52 lg:w-64 lg:h-64 rounded-full border border-gold-500/12 animate-float pointer-events-none"
              style={{ animationDelay: '1.5s' }}
            />

            {/*
             * Card container max-widths:
             *   mobile  : max-w-[240px]
             *   sm      : max-w-[280px]
             *   md      : max-w-[310px]
             *   lg      : max-w-[360px]
             *   xl      : max-w-[420px]  ← ~420px on large desktop
             */}
            <div className="relative z-10 w-full max-w-[240px] sm:max-w-[280px] md:max-w-[310px] lg:max-w-[360px] xl:max-w-[420px]">
              <PhotoCard />

              {/*
               * ── Below-card info row ──
               * Sits OUTSIDE the photo so neither badge nor name card
               * ever covers the face. Two items side by side:
               *   Left : "Available for Consultation" pill
               *   Right: "SS" floating name card
               */}
              <div className="flex items-center justify-between gap-3 mt-3 px-1">
                {/* Available badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800/80 border border-white/10 backdrop-blur-sm flex-shrink-0">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
                  <span className="text-[11px] font-medium text-white/70 whitespace-nowrap">Available</span>
                </div>

                {/* Name card */}
                <div className="glass-card px-3 py-2 shadow-card flex-shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gold-gradient flex items-center justify-center text-navy-950 font-bold text-[10px] flex-shrink-0">
                      SS
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white leading-tight">Shubham Saini</p>
                      <p className="text-[9px] text-white/45 leading-tight">eXp Realty · Team Vishal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce opacity-35 pointer-events-none">
        <span className="text-[10px] text-white/40 tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 text-gold-500/70" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
