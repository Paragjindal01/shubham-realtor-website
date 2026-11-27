import { MobileBar, PageHero, SiteFooter, SiteHeader } from "@/components/site-kit";

export default function AboutPage() {
  return (
    <div className="page">
      <SiteHeader active="about" />

      <PageHero
        aside={
          <a className="btn-ink" href="/book">
            Book a Private Viewing
          </a>
        }
        eyebrow="About"
        lede="Licensed salesperson with EXP REALTY, Brokerage, working out of the Ottawa office on Preston Street inside Vishal Saxena's team."
        title="Local knowledge, straight answers."
      />

      <section className="page-band">
        <div className="shell duo">
          <figure className="portrait-frame portrait-frame--full">
            <img
              alt="Shubham Saini, salesperson with EXP REALTY, Brokerage"
              height={1500}
              loading="eager"
              src="/assets/portrait-2027.jpg"
              width={1200}
            />
            <figcaption>
              Shubham Saini
              <span>Salesperson, EXP REALTY, Brokerage</span>
            </figcaption>
          </figure>
          <div>
            <div className="prose">
              <p>
                I came to real estate from a family that moved a lot, which is a
                polite way of saying I have been on both sides of a closing date
                that went sideways. Most of what I do now is make sure that does
                not happen to you.
              </p>
              <p>
                My own files sit in Ottawa and the towns east of it: Limoges, The
                Nation, North Stormont, Perth. The team book runs from Brampton
                and Toronto to Muskoka. On this site, the collection focuses on
                Ottawa homes for sale and for rent.
              </p>
              <p>
                I can tell you what a vacant lot is worth before the build goes
                up, and what the same house is worth once it has. Both numbers
                come from board data, not from the asking price on the sign.
              </p>
            </div>

            <dl className="facts">
              <div className="facts__item">
                <dt>Brokerage</dt>
                <dd>EXP REALTY, Brokerage</dd>
              </div>
              <div className="facts__item">
                <dt>Office</dt>
                <dd>343 Preston Street, 11th Floor, Ottawa</dd>
              </div>
              <div className="facts__item">
                <dt>Team</dt>
                <dd>Team Vishal</dd>
              </div>
              <div className="facts__item">
                <dt>Boards</dt>
                <dd>Ottawa Real Estate Board, TRREB</dd>
              </div>
              <div className="facts__item">
                <dt>Clients represented</dt>
                <dd>200+</dd>
              </div>
              <div className="facts__item">
                <dt>Sales volume</dt>
                <dd>$150M+</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="page-band page-band--ink">
        <div className="shell duo">
          <div>
            <p className="micro">How I work</p>
            <h2 className="d-xl" style={{ marginTop: "1rem" }}>
              Three properties a week, not thirty.
            </h2>
            <p className="lede" style={{ marginTop: "1.2rem" }}>
              A short list with the flaws named first beats a long list you have
              to filter yourself. That is the whole method.
            </p>
          </div>
          <div className="quote-block" style={{ color: "inherit" }}>
            Treat every client like family, then act like it: tell them the thing
            the last agent did not.
            <cite>Shubham Saini</cite>
          </div>
        </div>
      </section>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
