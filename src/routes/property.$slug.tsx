import {
  MobileBar,
  Plate,
  PropertyCard,
  SiteFooter,
  SiteHeader,
  ViewingForm,
} from "@/components/site-kit";
import {
  findProperty,
  listingCheckedDate,
  listingCheckedOn,
  money,
  similarTo,
} from "@/data/properties";

export default function PropertyPage({ slug }: { slug: string }) {
  const property = findProperty(slug);

  if (!property) {
    return (
      <div className="page">
        <SiteHeader active="listings" />
        <main className="page-band">
          <div className="shell">
            <p className="micro">Listing unavailable</p>
            <h1 className="d-xl">Explore Ottawa properties.</h1>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Browse homes for sale and for rent in Ottawa.
            </p>
            <div className="cta-row">
              <a className="btn-ink" href="/listings">
                Explore properties
              </a>
            </div>
          </div>
        </main>
        <SiteFooter />
        <MobileBar />
      </div>
    );
  }

  const specs = [
    ["MLS®", property.mls],
    ["Listed as", property.status],
    ["Type", property.type],
    ["Bedrooms", property.beds],
    ["Bathrooms", property.baths],
    ["Square footage", property.sqft ? `${property.sqft} sq ft` : null],
    ["Listing brokerage", property.brokerage],
  ];

  return (
    <div className="page">
      <SiteHeader active="listings" />

      <main>
        <div className="shell">
          <p className="micro" style={{ paddingTop: "2.2rem" }}>
            <a href="/listings" style={{ color: "inherit", textDecoration: "none" }}>
              Explore properties
            </a>{" "}
            / {property.city}
          </p>
        </div>

        <div className="shell detail__top">
          <div>
            <div className="gallery__main">
              <Plate property={property} ratio="16 / 10" />
            </div>
            <p className="attrib">
              Photo from Team Vishal. See the original listing for the full gallery and property details.
            </p>
          </div>

          <div>
            <span className="pcard__status" style={{ position: "static" }}>{property.status}</span>
            <p className="detail__price" style={{ marginTop: "0.9rem" }}>
              {money(property)} <span className="detail__city">CAD</span>
            </p>
            <h1 className="detail__addr">{property.address}</h1>
            <p className="detail__city">
              {property.city} · {property.region}
            </p>

            <dl className="specs">
              {specs.map(([label, value]) => (
                <div className="spec" key={label}>
                  <dt>{label}</dt>
                  <dd>{value ?? "Not listed"}</dd>
                </div>
              ))}
            </dl>

            <div className="detail__actions">
              <a className="btn-ink" href={`/book?property=${property.slug}`}>
                Book a Private Viewing
              </a>
              <a
                className="btn-ghost"
                href={property.href}
                rel="noreferrer noopener"
                target="_blank"
              >
                View original on Team Vishal
              </a>
            </div>
          </div>
        </div>

        <div className="shell detail__body">
          <div>
            <p className="micro">The listing</p>
            <div className="prose" style={{ marginTop: "1rem" }}>
              <p>
                Listing details checked <time dateTime={listingCheckedOn}>{listingCheckedDate}</time>.
                Confirm current pricing and availability at the original listing.
              </p>
              <p>Contact Shubham to ask about the property or arrange a viewing.</p>
            </div>
          </div>
          <div className="detail__aside-card">
            <p className="micro">Your agent</p>
            <p style={{ fontFamily: "var(--display)", fontSize: "1.3rem" }}>
              Shubham Saini
            </p>
            <p style={{ color: "var(--sage)", fontSize: "0.86rem" }}>
              Salesperson, EXP REALTY, Brokerage
            </p>
            <p style={{ marginTop: "0.9rem", fontSize: "0.9rem" }}>
              <a href="tel:+15193819591">519-381-9591</a>
              <br />
              <a href="mailto:shubhsainirealestate@gmail.com">shubhsainirealestate@gmail.com</a>
            </p>
          </div>
        </div>

        <section className="page-band rule-top">
          <div className="shell">
            <div className="section-head">
              <h2 className="d-l">Similar Ottawa listings</h2>
              <p>Other {property.status === "For Lease" ? "rentals" : "homes for sale"} near this asking price.</p>
            </div>
            <div className="pgrid">
              {similarTo(property).map((item) => (
                <PropertyCard key={item.slug} property={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="page-band page-band--ink">
          <div className="shell duo">
            <div>
              <p className="micro">Private viewing</p>
              <h2 className="d-xl" style={{ marginTop: "1rem" }}>
                See it in person.
              </h2>
              <p className="lede" style={{ marginTop: "1.2rem" }}>
                Suggest a date and time to view this property.
              </p>
            </div>
            <ViewingForm property={property} />
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
