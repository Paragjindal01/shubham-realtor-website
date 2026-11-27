import { useRef, useState } from 'react';
import { useInView } from '../hooks/useScrollAnimation';
import ottawaListings from '../data/ottawaListings.json';

const LISTINGS_PER_PAGE = 12;
const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'sale', label: 'Buy' },
  { value: 'lease', label: 'Rent' },
];

const priceFormat = new Intl.NumberFormat('en-CA', {
  style: 'currency',
  currency: 'CAD',
  maximumFractionDigits: 0,
});

const checkedDate = new Intl.DateTimeFormat('en-CA', {
  dateStyle: 'long',
  timeZone: 'UTC',
}).format(new Date(ottawaListings.checkedOn));

function PropertyCard({ property }) {
  const isLease = property.transaction === 'lease';
  const stats = [
    property.beds && `${property.beds} ${property.beds === '1' ? 'bed' : 'beds'}`,
    property.baths && `${property.baths} ${property.baths === '1' ? 'bath' : 'baths'}`,
    property.sqft && `${property.sqft} sq ft`,
  ].filter(Boolean);

  return (
    <li className="property-card glass-card-dark gold-border-glow flex flex-col p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
        {isLease ? 'For Lease' : 'For Sale'}
      </p>
      <h3 className="mt-2 text-base font-semibold text-white">{property.address}</h3>
      <p className="mt-2 font-serif text-2xl font-bold text-gold-300">
        {priceFormat.format(property.price)}{' '}
        <span className="font-sans text-sm font-medium text-white/65">CAD</span>
      </p>

      {stats.length > 0 && (
        <ul aria-label="Property features" className="flex flex-wrap gap-x-4 gap-y-1 pt-4 text-sm text-white/70">
          {stats.map((stat) => <li key={stat}>{stat}</li>)}
        </ul>
      )}

      <div className="mt-auto pt-4">
        <p className="border-t border-white/10 pt-3 text-xs leading-relaxed text-white/60">
          MLS® {property.id}
          <br />
          Listed by {property.brokerage}
        </p>
        <a
          href={property.detailUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline mt-4 w-full justify-center text-sm"
          aria-label={`View listing for ${property.address}, ${isLease ? 'for lease' : 'for sale'} (opens in a new tab)`}
        >
          View Listing
        </a>
      </div>
    </li>
  );
}

export default function Properties() {
  const ref = useInView();
  const resultsRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);

  const matches = filter === 'all'
    ? ottawaListings.listings
    : ottawaListings.listings.filter((listing) => listing.transaction === filter);
  const pageCount = Math.ceil(matches.length / LISTINGS_PER_PAGE);
  const offset = (page - 1) * LISTINGS_PER_PAGE;
  const visibleListings = matches.slice(offset, offset + LISTINGS_PER_PAGE);

  function changePage(nextPage) {
    setPage(nextPage);
    resultsRef.current?.focus();
  }

  return (
    <section id="properties" aria-labelledby="properties-title" className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy-800/20 blur-3xl" />

      <div ref={ref} className="fade-section relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 id="properties-title" className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">
            Ottawa <span className="gold-text">Properties</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/70">
            Browse homes for sale under $1 million and homes for rent in Ottawa.
          </p>
          <p className="mt-3 text-sm text-white/60">
            Listings checked <time dateTime={ottawaListings.checkedOn}>{checkedDate}</time>.
            Check each original listing for its current price and availability.
          </p>
        </div>

        <div role="group" aria-label="Filter by transaction" className="flex flex-wrap justify-center gap-3">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              aria-controls="ottawa-properties-results"
              className={`min-w-20 justify-center text-sm ${filter === value ? 'btn-gold' : 'btn-outline'}`}
              onClick={() => {
                setFilter(value);
                setPage(1);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <p
          ref={resultsRef}
          tabIndex={-1}
          role="status"
          className="my-5 scroll-mt-24 text-center text-sm text-white/65 focus-visible:outline-gold-400"
        >
          {visibleListings.length
            ? `Showing ${offset + 1}–${offset + visibleListings.length} of ${matches.length} listings`
            : 'No listings match this filter.'}
        </p>

        <ul id="ottawa-properties-results" role="list" aria-label="Ottawa property listings" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleListings.map((property) => <PropertyCard key={property.id} property={property} />)}
        </ul>

        {pageCount > 1 && (
          <nav aria-label="Property listings pages" className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              className="btn-outline text-sm disabled:cursor-default disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:bg-transparent disabled:hover:shadow-none"
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
            >
              Previous
            </button>
            <span className="text-sm text-white/70">Page {page} of {pageCount}</span>
            <button
              type="button"
              className="btn-outline text-sm disabled:cursor-default disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:bg-transparent disabled:hover:shadow-none"
              disabled={page === pageCount}
              onClick={() => changePage(page + 1)}
            >
              Next
            </button>
          </nav>
        )}

        <div className="mt-8 text-center text-sm">
          <a
            href={ottawaListings.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-400 underline underline-offset-4 hover:text-gold-300"
          >
            Browse listings on Team Vishal
          </a>
        </div>
      </div>
    </section>
  );
}
