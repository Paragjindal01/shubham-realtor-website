import { useEffect, useId, useRef, useState } from "react";

import type { Property } from "@/data/properties";
import { money } from "@/data/properties";
import "@/site-pages.css";
import "@/site.css";
import "@/site-contact.css";
import "@/site-navigation.css";

const NAV = [
  { href: "/listings", label: "Listings" },
  { href: "/buying", label: "Buying" },
  { href: "/selling", label: "Selling" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const contactLinks = {
  phone: "+15193819591",
  phoneLabel: "519-381-9591",
  email: "shubhsainirealestate@gmail.com",
  whatsapp: "https://wa.me/15193819591",
  instagram: "https://www.instagram.com/shubhamsaini4771/",
  facebook: "https://www.facebook.com/shubham.saini.112180",
};

const socialLinks = [
  { label: "WhatsApp", href: contactLinks.whatsapp, action: "Message me" },
  { label: "Instagram", href: contactLinks.instagram, action: "Follow me" },
  { label: "Facebook", href: contactLinks.facebook, action: "Connect with me" },
];

export function SiteHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuDialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 900px)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (!event.matches) menuDialog.current?.close();
    }
    mobile.addEventListener("change", closeOnDesktop);
    return () => mobile.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    const dialog = menuDialog.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    closeButton.current?.focus({ preventScroll: true });
  }

  function restoreMenuFocus() {
    setOpen(false);
    menuButton.current?.focus({ preventScroll: true });
  }

  return (
    <header className="hdr">
      <div className="shell hdr__inner">
        <a className="hdr__brand" href="/">
          <span className="hdr__name">Shubham Saini</span>
          <span className="hdr__role">Salesperson · EXP REALTY, Brokerage</span>
        </a>
        <nav className="hdr__nav" aria-label="Primary">
          {NAV.map((item) => (
            <a
              aria-current={active === item.label.toLowerCase() ? "page" : undefined}
              className="hdr__link"
              data-active={active === item.label.toLowerCase()}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
          <a className="cta-walk" href="/book">
            Book a Private Viewing
          </a>
        </nav>
        <button
          aria-controls="site-menu"
          aria-expanded={open}
          aria-label="Open menu"
          className="menu-btn"
          onClick={openMenu}
          ref={menuButton}
          type="button"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <dialog
        aria-label="Site navigation"
        className="menu"
        id="site-menu"
        onClose={restoreMenuFocus}
        ref={menuDialog}
      >
        <div className="shell menu__header">
          <a className="hdr__brand" href="/">
            <span className="hdr__name">Shubham Saini</span>
          </a>
          <button
            aria-label="Close menu"
            className="menu-btn"
            onClick={() => menuDialog.current?.close()}
            ref={closeButton}
            type="button"
          >
            <span aria-hidden="true" data-open="true" />
            <span aria-hidden="true" data-open="true" />
          </button>
        </div>
        <div className="menu__scroll">
          <nav aria-label="Mobile" className="menu__nav">
            {NAV.map((item) => (
              <a
                aria-current={active === item.label.toLowerCase() ? "page" : undefined}
                className="menu__link"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="menu__foot">
            <a className="menu__cta" href="/book">
              Book a Private Viewing
            </a>
            <a className="menu__phone" href={`tel:${contactLinks.phone}`}>
              {contactLinks.phoneLabel}
            </a>
            <p className="menu__note">
              Salesperson, EXP REALTY, Brokerage. Ottawa and eastern Ontario.
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="shell">
        <div className="ftr__grid">
          <div className="ftr__col">
            <div className="ftr__name">Shubham Saini</div>
            <p>Salesperson, EXP REALTY, Brokerage</p>
            <p>343 Preston Street, 11th Floor, Ottawa, Ontario K1S 1N4</p>
            <p>Office 866-530-7737</p>
          </div>
          <div className="ftr__col">
            <p>
              <a className="ftr__contact-link" href={`tel:${contactLinks.phone}`}>
                {contactLinks.phoneLabel}
              </a>
            </p>
            <p>
              <a className="ftr__contact-link" href={`mailto:${contactLinks.email}`}>
                {contactLinks.email}
              </a>
            </p>
            <div className="ftr__social">
              {socialLinks.map(({ label, href }) => (
                <a className="ftr__contact-link" href={href} key={label} rel="noopener noreferrer" target="_blank">
                  {label}
                </a>
              ))}
            </div>
            <a
              className="cta-frame"
              href={`${contactLinks.whatsapp}?text=${encodeURIComponent(
                "I would like a free home evaluation.",
              )}`}
              rel="noreferrer noopener"
              target="_blank"
            >
              Free home evaluation
            </a>
          </div>
          <div className="ftr__col">
            {NAV.map((item) => (
              <p key={item.href}>
                <a className="hdr__link" href={item.href}>
                  {item.label}
                </a>
              </p>
            ))}
          </div>
        </div>
        <div className="ftr__legal">
          <span>
            Listings sourced from Team Vishal. Each listing identifies its listing
            brokerage. Prices and availability may change.
          </span>
          <span>© 2026 Shubham Saini</span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <nav aria-label="Quick contact" className="mobilebar">
      <a href={`tel:${contactLinks.phone}`}>Call</a>
      <a href="/book">Private Viewing</a>
    </nav>
  );
}

export function ContactLines({ light = false }: { light?: boolean }) {
  return (
    <div className={`contact__lines${light ? " contact__lines--light" : ""}`}>
      <a className="contact__line" href={`tel:${contactLinks.phone}`}>
        <small>Phone</small>
        <span>{contactLinks.phoneLabel}</span>
      </a>
      <a className="contact__line" href={`mailto:${contactLinks.email}`}>
        <small>Email</small>
        <span>{contactLinks.email}</span>
      </a>
      {socialLinks.map(({ label, href, action }) => (
        <a className="contact__line" href={href} key={label} rel="noopener noreferrer" target="_blank">
          <small>{label}</small>
          <span>{action}</span>
        </a>
      ))}
    </div>
  );
}

export function Plate({
  property,
  ratio = "4 / 3",
  className = "",
}: {
  property: Property;
  ratio?: string;
  className?: string;
}) {
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null);

  if (property.photo && property.photo !== failedPhoto) {
    return (
      <div className={`plt ${className}`} style={{ aspectRatio: ratio }}>
        <img
          alt={`${property.address}, ${property.city}`}
          decoding="async"
          height={900}
          loading="lazy"
          onError={() => setFailedPhoto(property.photo)}
          src={property.photo}
          width={1600}
        />
      </div>
    );
  }
  return (
    <div className={`plt plt--void ${className}`} style={{ aspectRatio: ratio }}>
      <span className="plt__mls">{property.mls}</span>
      <span className="plt__type">{property.type}</span>
    </div>
  );
}

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="pcard">
      <a className="pcard__link" href={`/property/${property.slug}`}>
        <div className="pcard__media">
          <Plate property={property} ratio="4 / 3" />
          <span className="pcard__status">{property.status}</span>
        </div>
        <div className="pcard__body">
          <div className="pcard__price">{money(property)}</div>
          <div className="pcard__addr">{property.address}</div>
          <div className="pcard__city">
            {property.city} · {property.region}
          </div>
          <div className="pcard__specs">
            <span>MLS® {property.mls}</span>
            {property.beds && <span>{property.beds} bd</span>}
            {property.baths && <span>{property.baths} ba</span>}
            {property.sqft && <span>{property.sqft} sq ft</span>}
          </div>
          <p className="plate__credit">Listed by {property.brokerage}</p>
        </div>
      </a>
    </article>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  aside,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  aside?: React.ReactNode;
}) {
  return (
    <section className="phero">
      <div className="shell">
        <p className="micro">{eyebrow}</p>
        <h1 className="d-xl">{title}</h1>
        <div className="phero__foot">
          <p className="lede">{lede}</p>
          {aside ? <div className="phero__aside">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty">
      <p className="micro">No matches</p>
      <h2 className="d-l">Nothing in the book fits those filters.</h2>
      <p className="lede">
        Widen the price band or clear the search. If you are looking for
        something specific, a call is faster than a filter.
      </p>
      <div className="empty__actions">
        <button className="btn-ink" onClick={onReset} type="button">
          Clear filters
        </button>
        <a className="cta-reviews" href="/contact">
          Ask about off market <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

export function ViewingForm({
  property,
  variant = "viewing",
}: {
  property?: Property;
  variant?: "viewing" | "contact" | "home";
}) {
  const id = useId();
  const [draftLink, setDraftLink] = useState("");
  const isHome = variant === "home";
  const isInquiry = variant === "contact";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const phone = String(data.get("phone") ?? "").trim();
    const date = String(data.get("date") ?? "");
    const time = String(data.get("time") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const subject = property ? `Private viewing request for MLS ${property.mls}` :
      isInquiry ? "Real estate inquiry" : "Private viewing request";
    const body = [
      "Hello Shubham,",
      "",
      ...(property ? [`Property: ${property.address}, ${property.city} (MLS® ${property.mls})`] : []),
      `Name: ${String(data.get("name") ?? "").trim()}`,
      `Email: ${String(data.get("email") ?? "").trim()}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      ...(date ? [`Preferred date: ${date}`] : []),
      ...(time ? [`Preferred time: ${time}`] : []),
      ...(message ? ["", message] : []),
    ].join("\r\n");
    const link = `mailto:${contactLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftLink(link);
    window.location.assign(link);
  }

  const emailAndPhone = (
    <>
      <div className="field">
        <label htmlFor={`${id}-email`}>Email</label>
        <input autoComplete="email" id={`${id}-email`} name="email" required type="email" />
      </div>
      <div className="field">
        <label htmlFor={`${id}-phone`}>Phone</label>
        <input autoComplete="tel" id={`${id}-phone`} name="phone" type="tel" />
        {isHome ? <span className="field__hint">Optional. Used only for this request.</span> : null}
      </div>
    </>
  );

  return (
    <form className={isHome ? "form" : "vform"} onInput={() => setDraftLink("")} onSubmit={handleSubmit}>
      {property ? (
        <div className="vform__subject">
          <span className="micro">Viewing</span>
          <strong>{property.address}</strong>
          <span>
            {property.city} · MLS {property.mls}
          </span>
        </div>
      ) : null}
      <div className="field">
        <label htmlFor={`${id}-name`}>Name</label>
        <input autoComplete="name" id={`${id}-name`} name="name" pattern={".*\\S.*"} required type="text" />
      </div>
      {isHome ? emailAndPhone : <div className="vform__split">{emailAndPhone}</div>}
      {!isHome ? (
        <div className="vform__split">
          <div className="field">
            <label htmlFor={`${id}-date`}>Preferred date</label>
            <input id={`${id}-date`} name="date" type="date" />
          </div>
          <div className="field">
            <label htmlFor={`${id}-time`}>Preferred time</label>
            <select defaultValue="" id={`${id}-time`} name="time">
              <option value="">Any time</option>
              <option value="Morning">Morning</option>
              <option value="Afternoon">Afternoon</option>
              <option value="Evening">Evening</option>
            </select>
          </div>
        </div>
      ) : null}
      <div className="field">
        <label htmlFor={`${id}-message`}>{isHome ? "What are you looking for" : "Anything I should know"}</label>
        <textarea id={`${id}-message`} name="message" required={isHome || isInquiry} rows={3} />
      </div>
      {isHome ? (
        <button className="cta-block" type="submit">
          <span>Book a Private Viewing</span>
          <span>Via email</span>
        </button>
      ) : (
        <button className="btn-ink btn-ink--wide" type="submit">
          {isInquiry ? "Open email draft" : "Prepare viewing email"}
        </button>
      )}
      <div aria-live="polite">
        {draftLink ? (
          <p className="form__sent">
            Send the draft from your email app. <a href={draftLink}>Open email draft again</a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
