import { useRef, useState } from "react";

import {
  EmptyState,
  MobileBar,
  PageHero,
  PropertyCard,
  SiteFooter,
  SiteHeader,
} from "@/components/site-kit";
import {
  listingCheckedDate,
  listingCheckedOn,
  listingSourceUrl,
  properties,
  type ListingStatus,
} from "@/data/properties";

const PAGE_SIZE = 12;
const SALE_COUNT = properties.filter((property) => property.status === "For Sale").length;
const LEASE_COUNT = properties.length - SALE_COUNT;

type Filters = {
  query: string;
  status: "" | ListingStatus;
  beds: string;
  max: string;
  sort: string;
};

const DEFAULT_FILTERS: Filters = {
  query: "",
  status: "",
  beds: "0",
  max: "",
  sort: "source",
};

export default function ListingsPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLElement>(null);

  const query = filters.query.trim().toLowerCase();
  const priceInput = filters.max.replace(/[$,\s]/g, "");
  const maxPrice = Number(priceInput);
  const hasPriceLimit = priceInput !== "" && Number.isFinite(maxPrice);
  const minBeds = Number(filters.beds);
  const results = properties.filter((property) => {
    const searchText = `${property.address} ${property.city} ${property.mls}`.toLowerCase();
    const beds = property.beds?.split("+").reduce((sum, value) => sum + Number(value), 0) ?? 0;

    return (
      (!filters.status || property.status === filters.status) &&
      searchText.includes(query) &&
      beds >= minBeds &&
      (!hasPriceLimit || property.price <= maxPrice)
    );
  });

  if (filters.sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") results.sort((a, b) => b.price - a.price);

  const pageCount = Math.ceil(results.length / PAGE_SIZE);
  const offset = (page - 1) * PAGE_SIZE;
  const visible = results.slice(offset, offset + PAGE_SIZE);

  function update<Key extends keyof Filters>(key: Key, value: Filters[Key]) {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setPage(1);
  }

  function reset() {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }

  function changePage(nextPage: number) {
    setPage(nextPage);
    resultsRef.current?.focus({ preventScroll: true });
    resultsRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="page">
      <SiteHeader active="listings" />

      <main>
        <PageHero
          aside={<span className="micro">{SALE_COUNT} for sale · {LEASE_COUNT} for lease</span>}
          eyebrow="Explore properties"
          lede="Browse residential listings in Ottawa, including homes for sale under $1 million and homes for rent."
          title="Every listing in the book."
        />

        <div className="filters">
          <div className="shell">
            <div className="filters__row">
              <div className="filters__field filters__grow">
                <label htmlFor="q">Search</label>
                <input
                  id="q"
                  onChange={(event) => update("query", event.target.value)}
                  placeholder="Address or MLS number"
                  type="search"
                  value={filters.query}
                />
              </div>
              <div className="filters__field">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  onChange={(event) => update("status", event.target.value as Filters["status"])}
                  value={filters.status}
                >
                  <option value="">Buy or rent</option>
                  <option value="For Sale">Buy</option>
                  <option value="For Lease">Rent</option>
                </select>
              </div>
              <div className="filters__field">
                <label htmlFor="beds">Beds</label>
                <select
                  id="beds"
                  onChange={(event) => update("beds", event.target.value)}
                  value={filters.beds}
                >
                  <option value="0">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>
              <div className="filters__field">
                <label htmlFor="max">Max price (CAD)</label>
                <input
                  id="max"
                  inputMode="numeric"
                  onChange={(event) => update("max", event.target.value)}
                  placeholder="No limit"
                  value={filters.max}
                />
              </div>
              <div className="filters__field">
                <label htmlFor="sort">Sort</label>
                <select
                  id="sort"
                  onChange={(event) => update("sort", event.target.value)}
                  value={filters.sort}
                >
                  <option value="source">As listed</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="price-desc">Price, high to low</option>
                </select>
              </div>
              <div className="filters__count" role="status">
                {results.length} {results.length === 1 ? "listing" : "listings"}
              </div>
              <button className="filters__reset" onClick={reset} type="button">
                Clear
              </button>
            </div>
          </div>
        </div>

        <section
          aria-label="Property results"
          className="page-band"
          ref={resultsRef}
          style={{ scrollMarginTop: "calc(var(--header-h) + 4.5rem)" }}
          tabIndex={-1}
        >
          <div className="shell">
            {results.length === 0 ? (
              <EmptyState onReset={reset} />
            ) : (
              <div className="pgrid">
                {visible.map((property) => (
                  <PropertyCard key={property.slug} property={property} />
                ))}
              </div>
            )}

            {pageCount > 1 ? (
              <nav
                aria-label="Property results pages"
                className="cta-row"
                style={{ alignItems: "center", justifyContent: "center" }}
              >
                {page > 1 ? (
                  <button className="btn-ghost" onClick={() => changePage(page - 1)} type="button">
                    Previous
                  </button>
                ) : null}
                <span className="micro" role="status">Page {page} of {pageCount}</span>
                {page < pageCount ? (
                  <button className="btn-ghost" onClick={() => changePage(page + 1)} type="button">
                    Next
                  </button>
                ) : null}
              </nav>
            ) : null}

            <p className="attrib">
              Listings checked <time dateTime={listingCheckedOn}>{listingCheckedDate}</time>. Confirm prices
              and availability at the original source,{" "}
              <a href={listingSourceUrl} rel="noreferrer noopener" target="_blank">Team Vishal</a>.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
