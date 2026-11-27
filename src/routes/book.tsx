import {
  MobileBar,
  PageHero,
  Plate,
  SiteFooter,
  SiteHeader,
  ViewingForm,
} from "@/components/site-kit";
import { findProperty, money } from "@/data/properties";

export default function BookPage() {
  const slug = typeof window === "undefined" ? null :
    new URLSearchParams(window.location.search).get("property");
  const property = slug ? findProperty(slug) : undefined;

  return (
    <div className="page">
      <SiteHeader active="contact" />

      <PageHero
        eyebrow="Private viewing"
        lede="Pick a date and a window. Send your request by email and I’ll follow up within one business day to confirm."
        title="Book a Private Viewing."
      />

      <section className="page-band">
        <div className="shell duo">
          <div>
            <ViewingForm property={property} />
          </div>

          <div>
            {property ? (
              <div style={{ marginBottom: "1.6rem" }}>
                <div style={{ border: "1px solid var(--rule)" }}>
                  <Plate property={property} ratio="16 / 10" />
                </div>
                <p className="detail__price" style={{ marginTop: "0.8rem" }}>
                  {money(property)}
                </p>
                <p className="detail__addr">{property.address}</p>
                <p className="detail__city">
                  {property.city} · MLS {property.mls}
                </p>
              </div>
            ) : null}

            <p className="micro">What happens next</p>
            <div className="timeline" style={{ marginTop: "1rem" }}>
              <div className="tlrow">
                <span className="tlrow__n">01</span>
                <div>
                  <h3>I get back to you</h3>
                  <p>
                    We confirm the slot and anything you want opened while we
                    are inside.
                  </p>
                </div>
              </div>
              <div className="tlrow">
                <span className="tlrow__n">02</span>
                <div>
                  <h3>Documents first</h3>
                  <p>
                    Survey, status certificate or feature sheet sent ahead, so
                    the viewing is about the house and not the paperwork.
                  </p>
                </div>
              </div>
              <div className="tlrow">
                <span className="tlrow__n">03</span>
                <div>
                  <h3>The walk</h3>
                  <p>
                    Forty five minutes, no rush, and a straight answer on what I
                    would offer if it were mine.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
