import { useInView } from '../hooks/useScrollAnimation';
import { SITE_CONFIG } from '../data/siteData';

export default function About() {
  const ref = useInView();

  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-navy-800/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div ref={ref} className="fade-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — image & info cards */}
          <div className="relative flex justify-center">
            {/* Main image placeholder */}
            <div className="relative z-10 w-full max-w-sm">
              <img
                src="/images/shubham-photo.jpg"
                alt="Shubham Saini - Professional Realtor"
                className="w-full aspect-[4/5] rounded-2xl object-cover object-top border border-gold-500/15"
              />

              {/* Gold accent border line */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-gold-500/20 -z-10" />
            </div>

            {/* Floating stat cards */}
            <div className="absolute -top-6 -right-6 glass-card px-5 py-4 text-center shadow-card z-20 hidden lg:block">
              <p className="font-serif text-3xl font-bold gold-text">200+</p>
              <p className="text-xs text-white/50 mt-1">Happy Clients</p>
            </div>

            <div className="absolute -bottom-6 -left-6 glass-card px-5 py-4 shadow-card z-20 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center">
                  <svg className="w-4 h-4 text-navy-950" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">eXp Realty</p>
                  <p className="text-xs text-white/40">Team Vishal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Text content */}
          <div className="flex flex-col gap-6">
            {/* Section label */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-0.5 bg-gold-gradient" />
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-400">About Me</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-bold leading-tight text-white">
              Your Trusted <span className="gold-text">Real Estate</span> Partner
            </h2>

            <div className="space-y-4 text-white/65 text-base leading-relaxed">
              <p>
                Hi, I'm <strong className="text-white">Shubham Saini</strong> — a licensed
                Realtor and Partner at <strong className="text-gold-400">eXp Realty</strong> and{' '}
                <strong className="text-gold-400">Team Vishal</strong>. I'm passionate about
                helping people find their perfect home and making every real estate transaction
                as smooth and stress-free as possible.
              </p>
              <p>
                Whether you're a <strong className="text-white/90">first-time buyer</strong> navigating the market
                for the first time, a <strong className="text-white/90">seasoned seller</strong> looking to maximize
                your return, or an <strong className="text-white/90">investor</strong> building long-term
                wealth — I bring the expertise, honesty, and dedication to help you succeed.
              </p>
              <p>
                My approach is built on <strong className="text-white/90">transparent communication</strong>,
                deep local market knowledge across Ontario, and a genuine commitment to your goals.
                I treat every client like family — because your trust means everything to me.
              </p>
            </div>

            {/* Key highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {[
                { icon: '🏡', title: 'Buyers', desc: 'Expert guidance through every step of the buying journey' },
                { icon: '💰', title: 'Sellers', desc: 'Strategic pricing and marketing to maximize your sale' },
                { icon: '🗝️', title: 'First-Time Buyers', desc: 'Patient, educational approach for new homeowners' },
                { icon: '📈', title: 'Investors', desc: 'High-ROI opportunities and investment strategies' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl bg-navy-800/30 border border-white/5 hover:border-gold-500/20 transition-colors">
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={`tel:${SITE_CONFIG.phone}`} className="btn-gold">
                Book a Free Consultation
              </a>
              <a href={SITE_CONFIG.website} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Visit {SITE_CONFIG.websiteDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
