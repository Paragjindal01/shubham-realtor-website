import { MobileBar, PageHero, SiteFooter, SiteHeader } from "@/components/site-kit";

const steps = [
  {
    n: "01",
    title: "Pricing it honestly",
    body: "Three comparable sets, adjusted for condition and micro location, then one number. Asking high to test the market usually costs more in weeks than it gains in dollars.",
  },
  {
    n: "02",
    title: "Getting it ready",
    body: "A short list of repairs that return more than they cost, a declutter plan, and a photographer booked for the hour the light is right. No staging theatre.",
  },
  {
    n: "03",
    title: "Taking it to market",
    body: "Professional photography, floor plans, a written feature sheet and paid placement where your buyer actually looks. Offers are set to a date when the market supports it.",
  },
  {
    n: "04",
    title: "Negotiating",
    body: "Every offer is read against financing strength, conditions and closing date, not just the top line. I present the whole picture and recommend one path.",
  },
  {
    n: "05",
    title: "Closing without drama",
    body: "Deposit, conditions, lawyer, adjustments. I hold the calendar and chase the other side so the last two weeks are quiet.",
  },
];

export default function SellingPage() {
  return (
    <div className="page">
      <SiteHeader active="selling" />

      <PageHero
        aside={
          <a className="btn-ink" href="/contact">
            Free home evaluation
          </a>
        }
        eyebrow="Selling"
        lede="What your home is worth, what it will cost to sell, and what the next thirty days look like. All three answered before you sign anything."
        title="Sell for the right number."
      />

      <section className="page-band">
        <div className="shell duo">
          <div>
            <h2 className="d-xl">Five stages, thirty days, no surprises.</h2>
            <div className="prose" style={{ marginTop: "1.4rem" }}>
              <p>
                Most sellers I meet have already been told a number by someone
                who had not seen the basement. The first thing I do is walk the
                house and then show you how that walk translates into a price.
              </p>
              <p>
                You keep the decisions. I keep the calendar, the paperwork and
                the follow up.
              </p>
            </div>
          </div>
          <div className="quote-block">
            He priced it where the market actually was, not where we hoped it
            was. Four offers by the Sunday.
            <cite>Seller, Waterloo Region</cite>
          </div>
        </div>
      </section>

      <section className="page-band rule-top">
        <div className="shell">
          <div className="timeline">
            {steps.map((step) => (
              <div className="tlrow" key={step.n}>
                <span className="tlrow__n">{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band page-band--ink">
        <div className="shell">
          <p className="micro">Evaluation</p>
          <h2 className="d-xl" style={{ marginTop: "1rem", maxWidth: "22ch" }}>
            Ask what it is worth before you decide anything.
          </h2>
          <p className="lede" style={{ marginTop: "1.2rem" }}>
            A written evaluation with the comparable sales behind it, usually
            within two business days. No listing agreement attached.
          </p>
          <div className="cta-row">
            <a className="btn-ink" href="/contact">
              Free home evaluation
            </a>
            <a className="cta-reviews" href="/listings" style={{ color: "inherit" }}>
              See what is selling <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
