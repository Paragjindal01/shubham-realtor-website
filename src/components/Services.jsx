import { useInView } from '../hooks/useScrollAnimation';
import { SERVICES } from '../data/siteData';

export default function Services() {
  const ref = useInView();

  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden bg-navy-900/30">
      {/* Background decorations */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(ellipse at center, rgba(14,37,102,0.25) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div ref={ref} className="fade-section relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-gold-gradient" />
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-400">
              What I Offer
            </span>
            <div className="w-8 h-0.5 bg-gold-gradient" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Comprehensive <span className="gold-text">Real Estate</span> Services
          </h2>
          <p className="text-white/55 text-lg max-w-2xl mx-auto leading-relaxed">
            From your first home to your dream investment, I provide end-to-end support
            tailored to your unique needs and goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              id={`service-${service.id}`}
              className="service-card glass-card-dark p-7 border border-white/6 gold-border-glow group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-2xl mb-5 group-hover:bg-gold-500/15 group-hover:border-gold-500/35 transition-all duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-semibold text-white mb-3 group-hover:text-gold-300 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-white/55 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Hover arrow */}
              <div className="mt-5 flex items-center gap-2 text-gold-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Learn More</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="text-white/45 text-sm mb-4">Not sure where to start? Let's chat for free.</p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-gold inline-flex items-center gap-2"
          >
            Book a Free Consultation
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
