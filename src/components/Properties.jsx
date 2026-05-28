import { useInView } from '../hooks/useScrollAnimation';
import { FEATURED_PROPERTIES } from '../data/siteData';

// Property status badge color
const statusColors = {
  'For Sale': 'bg-green-500/20 text-green-400 border-green-500/30',
  'Sold': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Pending': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

function PropertyCard({ property, index }) {
  return (
    <div
      id={`property-${property.id}`}
      className="property-card glass-card-dark overflow-hidden border border-white/6 gold-border-glow"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      {/* Property Image */}
      <div className="relative h-56 overflow-hidden bg-navy-800">
        {property.image ? (
          <img
            src={property.image}
            alt={property.imageAlt}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 relative">
            <div className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(230,184,0,0.5) 10px, rgba(230,184,0,0.5) 11px)',
              }}
            />
            <svg className="w-10 h-10 text-gold-500/20 relative z-10 mb-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5-7l-3 3.72L9 13l-3 4h14l-4-5z"/>
            </svg>
            <p className="text-white/40 font-medium text-xs relative z-10 uppercase tracking-widest">Property Photo</p>
            <p className="text-gold-500/60 font-serif text-sm relative z-10">Coming Soon</p>
          </div>
        )}

        {/* Status badge */}
        <div className="absolute top-4 left-4">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusColors[property.status]}`}>
            {property.status}
          </span>
        </div>

        {/* Type badge */}
        <div className="absolute top-4 right-4">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white/70 border border-white/10">
            {property.type}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-950/90 to-transparent p-4">
          <p className="font-serif text-2xl font-bold gold-text">{property.price}</p>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-6">
        <h3 className="text-white font-semibold text-base mb-1 truncate">{property.address}</h3>
        <p className="text-white/45 text-sm mb-4 flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.city}
        </p>

        {/* Stats row */}
        <div className="flex items-center gap-4 py-4 border-y border-white/8">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gold-500/60" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/>
            </svg>
            <span className="text-sm text-white/65">{property.beds} Beds</span>
          </div>
          <div className="w-px h-4 bg-white/15" />
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gold-500/60" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 10H7V7c0-.55-.45-1-1-1s-1 .45-1 1v3H3c-1.1 0-2 .9-2 2v6h22v-6c0-1.1-.9-2-2-2zm0 6H3v-4h18v4zM5 20h2v1c0 .55.45 1 1 1s1-.45 1-1v-1h6v1c0 .55.45 1 1 1s1-.45 1-1v-1h2"/>
            </svg>
            <span className="text-sm text-white/65">{property.baths} Baths</span>
          </div>
          <div className="w-px h-4 bg-white/15" />
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gold-500/60" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 5v14H5V5h14m2-2H3v18h18V3z"/>
            </svg>
            <span className="text-sm text-white/65">{property.sqft} sqft</span>
          </div>
        </div>

        {/* View details button */}
        <button
          className="mt-5 w-full btn-outline text-sm group flex items-center justify-center gap-2"
          onClick={() => {
            // TODO: Link to full property listing page or MLS
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          View Details
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Properties() {
  const ref = useInView();

  return (
    <section id="properties" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-navy-800/20 rounded-full blur-3xl" />

      <div ref={ref} className="fade-section relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-gold-gradient" />
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-400">
              Listings
            </span>
            <div className="w-8 h-0.5 bg-gold-gradient" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Featured <span className="gold-text">Properties</span>
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed">
            Hand-picked properties across Ontario. Contact me to explore current listings or
            let me find the perfect home for you.
          </p>

        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_PROPERTIES.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-gold inline-flex items-center gap-2"
          >
            View All Listings
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
