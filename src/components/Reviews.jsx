import { FaStar, FaExternalLinkAlt, FaQuoteLeft } from 'react-icons/fa';
import { useInView } from '../hooks/useScrollAnimation';
import { REVIEWS, REVIEW_STATS, SITE_CONFIG } from '../data/siteData';

// ─── Solid 5-star row ──────────────────────────────────────
function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <FaStar key={i} className="w-3.5 h-3.5 text-gold-400" />
      ))}
    </div>
  );
}

// ─── Individual review card ────────────────────────────────
function ReviewCard({ review, index }) {
  // Build initials from full name (max 2 chars)
  const initials = review.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      id={`review-${review.id}`}
      className="
        flex flex-col gap-4 p-6 rounded-2xl h-full
        bg-navy-800/30 border border-white/6
        hover:border-gold-500/25 hover:bg-navy-800/50
        transition-all duration-300 relative overflow-hidden
      "
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Large decorative quote mark */}
      <FaQuoteLeft className="absolute top-4 right-5 w-8 h-8 text-gold-500/8 select-none pointer-events-none" />

      {/* Stars + source */}
      <div className="flex items-center justify-between">
        <Stars />
        <span className="text-[10px] font-semibold tracking-widest uppercase text-gold-500/60 bg-gold-500/8 px-2 py-0.5 rounded-full border border-gold-500/15">
          {review.source}
        </span>
      </div>

      {/* Transaction type + date */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[11px] font-semibold text-white/50 bg-white/5 px-2.5 py-1 rounded-full border border-white/8">
          {review.transaction}
        </span>
        <span className="text-[11px] text-white/35">{review.location}</span>
        <span className="text-[11px] text-white/25">· {review.date}</span>
      </div>

      {/* Review text — clean, readable, not truncated */}
      <p className="text-white/65 text-sm leading-relaxed flex-1">
        "{review.text}"
      </p>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-3 border-t border-white/8 mt-auto">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-600 to-navy-700 border border-gold-500/25 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-gold-400">{initials}</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-white leading-tight">{review.name}</p>
          <p className="text-[11px] text-white/40 leading-tight mt-0.5">Verified Client</p>
        </div>
        {/* Verified check */}
        <div className="ml-auto flex-shrink-0">
          <div className="w-5 h-5 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center">
            <svg className="w-2.5 h-2.5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main section ──────────────────────────────────────────
export default function Reviews() {
  const ref = useInView();

  return (
    <section id="reviews" className="py-20 lg:py-28 relative overflow-hidden bg-navy-900/20">
      {/* Decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-navy-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-gold-500/4 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="fade-section relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-0.5 bg-gold-gradient" />
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-400">
              Client Reviews
            </span>
            <div className="w-8 h-0.5 bg-gold-gradient" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            What Clients <span className="gold-text">Say About Me</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Real experiences from verified clients across Ottawa, Orleans, and Gloucester.
            Verified on Rate-My-Agent.
          </p>
        </div>

        {/* ── Summary banner ── */}
        <a
          href={SITE_CONFIG.rateMyAgent}
          target="_blank"
          rel="noopener noreferrer"
          className="block mb-10 group"
          aria-label="View Shubham Saini on Rate-My-Agent"
        >
          <div className="
            rounded-2xl border border-gold-500/20 bg-gradient-to-r from-navy-900/80 via-navy-800/60 to-navy-900/80
            hover:border-gold-500/40 transition-all duration-300
            p-6 sm:p-7
          ">
            {/* Top row: rating + badge */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

              {/* Left: big score */}
              <div className="flex items-center gap-5">
                <div className="text-center">
                  <p className="font-serif text-5xl font-bold gold-text leading-none">
                    {REVIEW_STATS.overall}
                  </p>
                  <p className="text-xs text-white/40 mt-1 font-medium">out of 5.00</p>
                </div>
                <div className="w-px h-14 bg-white/10 hidden sm:block" />
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} className="w-5 h-5 text-gold-400" />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {REVIEW_STATS.totalReviews} Verified Reviews
                  </p>
                  <p className="text-xs text-gold-400/80 font-medium">{REVIEW_STATS.badge}</p>
                </div>
              </div>

              {/* Right: stat pills */}
              <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3">
                {[
                  { label: 'Recommend', value: REVIEW_STATS.recommendRatio },
                  { label: 'Success', value: REVIEW_STATS.successRatio },
                  { label: 'Knowledge', value: REVIEW_STATS.knowledgeable },
                  { label: 'Professionalism', value: REVIEW_STATS.professionalism },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center px-3.5 py-2 rounded-xl bg-gold-500/8 border border-gold-500/15"
                  >
                    <p className="font-serif text-lg font-bold gold-text leading-tight">{stat.value}</p>
                    <p className="text-[10px] text-white/40 font-medium mt-0.5 whitespace-nowrap">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom: verified label + link cue */}
            <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/8">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                  <svg className="w-2 h-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-xs text-white/40">
                  Verified on{' '}
                  <span className="text-gold-400 font-semibold">Rate-My-Agent</span>
                  {' '}· Ottawa, Ontario
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gold-400/70 group-hover:text-gold-400 transition-colors">
                <span>View profile</span>
                <FaExternalLinkAlt className="w-2.5 h-2.5" />
              </div>
            </div>
          </div>
        </a>

        {/* ── Reviews grid ──
              Mobile  : 1 column
              Tablet  : 2 columns
              Desktop : 3 columns
        ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>

        {/* ── CTA button ── */}
        <div className="text-center mt-10">
          <a
            id="reviews-cta-btn"
            href={SITE_CONFIG.rateMyAgent}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2"
          >
            <FaStar className="w-4 h-4" />
            View All Reviews on Rate-My-Agent
            <FaExternalLinkAlt className="w-3 h-3 opacity-70" />
          </a>
          <p className="text-white/30 text-xs mt-3">
            9 reviews · 4.97 overall · 100% recommend ratio
          </p>
        </div>
      </div>
    </section>
  );
}
