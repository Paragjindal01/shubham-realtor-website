import { useEffect, useRef } from "react";

import { listingCheckedDate, listingCheckedOn, listingSourceUrl, money, properties } from "@/data/properties";
import { REVIEW_STATS, SITE_CONFIG } from "@/data/siteData";

import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import {
  ContactLines,
  MobileBar,
  Plate,
  SiteFooter,
  SiteHeader,
  ViewingForm,
} from "@/components/site-kit";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";
import "@/site.css";

const featuredProperties = properties.slice(0, 3);
const listingPreview = properties.slice(3, 15);
const saleCount = properties.filter((property) => property.status === "For Sale").length;

const steps = [
  {
    n: "01",
    title: "The first call",
    body: "Forty minutes, no listing slides. We agree on budget, timing, and the things you will not compromise on.",
  },
  {
    n: "02",
    title: "The search",
    body: "Three properties a week, not thirty. Each one argued for in a sentence, with the flaws named before the price.",
  },
  {
    n: "03",
    title: "The close",
    body: "Offer strategy, conditions, inspection, dates. I hold the timeline and answer the lender so you do not have to.",
  },
];

const record = [
  "Licensed salesperson with EXP REALTY, Brokerage, Ottawa.",
  "Listings and market data through the Ottawa Real Estate Board.",
  "Replies within one business day, from me and not a team inbox.",
];

export default function Index() {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canParallax = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
    );
    const bands = document.querySelectorAll<HTMLElement>("[data-parallax]");
    let frame = 0;

    const paint = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.setProperty("--p", String(ratio));
      }
      if (canParallax.matches) {
        for (const band of bands) {
          const rect = band.getBoundingClientRect();
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) continue;
          const offset =
            (rect.top + rect.height / 2 - window.innerHeight / 2) /
            window.innerHeight;
          const shift = Math.max(-1, Math.min(1, offset)) * 26;
          band.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function moveCue(event: React.PointerEvent<HTMLElement>) {
    const cue = cueRef.current;
    if (!cue) return;
    cue.style.left = `${event.clientX}px`;
    cue.style.top = `${event.clientY}px`;
  }

  function toggleCue(on: boolean) {
    const cue = cueRef.current;
    if (!cue) return;
    cue.dataset.on = on ? "true" : "false";
  }

  return (
    <div className="ss-page">
      <div className="progress" ref={progressRef} />

      <SiteHeader />


      <main id="home">
        <div className="ss-reel">
          <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />
        </div>

        <section aria-label="Credentials" className="ledger">
          <div className="shell ledger__inner">
            <div className="ledger__marks">
              <span>EXP REALTY, Brokerage</span>
              <span>Team Vishal</span>
              <span>Ottawa Real Estate Board</span>
              <span>Rate-My-Agent {REVIEW_STATS.overall}</span>
            </div>
            <div className="ledger__figures">
              <div className="ledger__figure">
                <span className="ledger__num">{properties.length}</span>
                <span className="ledger__cap">Ottawa listings</span>
              </div>
              <div className="ledger__figure">
                <span className="ledger__num">{saleCount}</span>
                <span className="ledger__cap">Homes for sale</span>
              </div>
              <div className="ledger__figure">
                <span className="ledger__num">{properties.length - saleCount}</span>
                <span className="ledger__cap">Homes for rent</span>
              </div>
              <div className="ledger__figure">
                <span className="ledger__num">{REVIEW_STATS.overall}</span>
                <span className="ledger__cap">Rate-My-Agent rating</span>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="listings">
          <div className="shell">
            <div className="listings__head">
              <h2 className="d-l rise">Explore properties</h2>
              <p className="lede rise rise-2">
                I’m Shubham Saini, an Ottawa real estate agent with eXp Realty, Brokerage.
                Explore homes for sale under $1 million and homes for rent from Team Vishal.
              </p>
            </div>

            <div className="listings__grid">
              {featuredProperties.slice(0, 1).map((item) => (
                <FeaturedProperty
                  className="plate--tall rise"
                  key={item.mls}
                  property={item}
                  onPointerEnter={() => toggleCue(true)}
                  onPointerLeave={() => toggleCue(false)}
                  onPointerMove={moveCue}
                />
              ))}
              <div className="listings__col">
                {featuredProperties.slice(1).map((item, index) => (
                  <FeaturedProperty
                    className={`plate--wide rise rise-${index + 2}`}
                    key={item.mls}
                    property={item}
                    onPointerEnter={() => toggleCue(true)}
                    onPointerLeave={() => toggleCue(false)}
                    onPointerMove={moveCue}
                  />
                ))}
              </div>
            </div>

            <div className="register">
              <div className="reg-head">
                <p className="micro">Ottawa residential · {properties.length} listings</p>
                <a
                  className="cta-reviews"
                  href="/listings"
                >
                  Browse all Ottawa listings <span aria-hidden="true">→</span>
                </a>
              </div>
              {listingPreview.map((item, index) => (
                  <a className="reg" href={`/property/${item.slug}`} key={item.slug}>
                    <span className="reg__idx">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="reg__thumb">
                      {item.photo ? (
                        <img alt="" height={120} loading="lazy" src={item.photo} width={120} />
                      ) : (
                        <em>{item.city.slice(0, 2)}</em>
                      )}
                    </span>
                    <span className="reg__addr">{item.address}</span>
                    <span className="reg__spec">
                      {item.beds && `${item.beds} bd `}{item.baths && `${item.baths} ba`}
                      {item.status === "For Lease" ? " · lease" : ""}
                    </span>
                    <span className="reg__price">{money(item)}</span>
                  </a>
                ))}
              <p className="attrib">
                Sourced from <a href={listingSourceUrl} target="_blank" rel="noopener noreferrer">Team Vishal</a>.
                {" "}Listings checked <time dateTime={listingCheckedOn}>{listingCheckedDate}</time>.
                See each original listing for current prices and availability.
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Light" className="band-media">
          <img
            alt="Dusk entry hall with warm lamplight and a lit doorway"
            className="band-media__img"
            data-parallax=""
            height={1080}
            loading="lazy"
            src="/assets/scenes/hall.jpg"
            width={1920}
          />
          <div className="band-media__scrim" />
          <div className="shell">
            <div className="band-media__copy">
              <p className="micro">What the room is worth</p>
              <h2 className="d-xl">
                Light is the first thing a buyer reads.
              </h2>
              <p>
                North facing, west facing, or waiting on a permit next door. I
                tell you what it does to the number before you fall for the
                kitchen.
              </p>
            </div>
          </div>
        </section>

        <section className="band" id="approach">
          <div className="shell story">
            <figure className="portrait-frame rise">
              <img
                alt="Shubham Saini, salesperson with EXP REALTY, Brokerage"
                height={1500}
                loading="lazy"
                src="/assets/portrait-2027.jpg"
                width={1200}
              />
              <figcaption>
                Shubham Saini
                <span>Salesperson, EXP REALTY, Brokerage</span>
              </figcaption>
            </figure>
            <div className="story__text">
              <h2 className="d-xl rise">Local knowledge, straight answers.</h2>
              <div className="story__body rise rise-2">
                <p>
                  I am a licensed salesperson with EXP REALTY, Brokerage, working
                  out of the Ottawa office on Preston Street, inside Vishal
                  Saxena&apos;s team. Most of my own files sit in Ottawa and the
                  towns east of it: Limoges, The Nation, North Stormont.
                </p>
                <p>
                  That means I can tell you what a lot is worth before the build
                  goes up, and what a resale is worth once it has. Both numbers
                  come from the same board data, not from the asking price.
                </p>
              </div>
              <p className="story__sign rise rise-3">
                Shubham Saini · Salesperson, EXP REALTY, Brokerage
              </p>
            </div>
          </div>
        </section>


        <section className="band rule-top" id="help">
          <div className="shell">
            <div className="section-head">
              <h2 className="d-l rise">Two ways I can help</h2>
              <p className="rise rise-2">
                Buying and selling are different jobs with different timelines.
                Take the one you are actually in.
              </p>
            </div>
            <div className="duo">
              <a className="helpcard" href="/buying">
                <p className="micro">Buying</p>
                <h3 className="d-l">Buy the number, not the feeling.</h3>
                <p>
                  Six stages from first call to keys, with a written range before
                  the first showing.
                </p>
                <span className="helpcard__cta">How buying works →</span>
              </a>
              <a className="helpcard" href="/selling">
                <p className="micro">Selling</p>
                <h3 className="d-l">Sell for the right number.</h3>
                <p>
                  Five stages, thirty days, and an honest price before you sign
                  anything.
                </p>
                <span className="helpcard__cta">How selling works →</span>
              </a>
            </div>
          </div>
        </section>
        <section className="band rule-top" id="process">
          <div className="shell process">
            <div className="process__aside">
              <h2 className="d-l rise">How the work runs</h2>
              <p className="lede rise rise-2">
                Three stages, no surprises. You always know which one you are
                standing in.
              </p>
            </div>
            <div>
              {steps.map((step) => (
                <div className="step" key={step.n}>
                  <span className="step__num">{step.n}</span>
                  <div>
                    <h3 className="step__title">{step.title}</h3>
                    <p className="step__body">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <figure className="process__figure">
              <img
                alt="Kitchen in white oak and honed limestone at dusk"
                height={1080}
                loading="lazy"
                src="/assets/scenes/kitchen.jpg"
                width={1920}
              />
              <figcaption>Materials, not adjectives</figcaption>
            </figure>
          </div>
        </section>

        <section className="band rule-top" id="track">
          <div className="shell record">
            <div>
              <p className="micro">Track record</p>
              <span className="rating rise">{REVIEW_STATS.overall}</span>
              <p className="lede rise rise-2">
                Client reviews and ratings on Rate-My-Agent.
              </p>
              <a
                className="cta-reviews"
                href={SITE_CONFIG.rateMyAgent}
                rel="noreferrer noopener"
                target="_blank"
              >
                See the rating <span aria-hidden="true">→</span>
              </a>
            </div>
            <div>
              {record.map((line) => (
                <div className="record__row" key={line}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact band" id="contact">
          <img
            alt=""
            aria-hidden="true"
            className="contact__bg"
            height={1080}
            loading="lazy"
            src="/assets/scenes/key.jpg"
            width={1920}
          />
          <div className="contact__veil" />
          <div className="shell contact__grid">
            <div>
              <p className="micro">Get in touch</p>
              <h2 className="d-xl contact__head rise">Book a Private Viewing</h2>
              <p className="contact__lede">
                Send the neighbourhood and the timing. You get a reply within one
                business day, from me and not a team inbox.
              </p>
              <ContactLines />
            </div>
            <ViewingForm variant="home" />
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileBar />

      <div className="plate__cue" ref={cueRef}>
        View
      </div>

    </div>
  );
}

function FeaturedProperty({
  property,
  className,
  ...pointerEvents
}: {
  property: (typeof properties)[number];
  className: string;
  onPointerEnter: React.PointerEventHandler<HTMLAnchorElement>;
  onPointerLeave: React.PointerEventHandler<HTMLAnchorElement>;
  onPointerMove: React.PointerEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a className={`plate ${className}`} href={`/property/${property.slug}`} {...pointerEvents}>
      <div className="plate__frame">
        <Plate property={property} className="plate__image-wrap" />
      </div>
      <div className="plate__body">
        <div>
          <div className="plate__price">{money(property)}</div>
          <div className="plate__addr">{property.address}, Ottawa</div>
          <div className="plate__credit">MLS® {property.mls} · {property.brokerage}</div>
        </div>
        <div className="plate__specs">
          <div>{property.status}</div>
          {property.beds && <div>{property.beds} bd</div>}
          {property.baths && <div>{property.baths} ba</div>}
          {property.sqft && <div>{property.sqft} sq ft</div>}
        </div>
      </div>
    </a>
  );
}
