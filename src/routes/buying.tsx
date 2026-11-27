import { MobileBar, PageHero, SiteFooter, SiteHeader } from "@/components/site-kit";

const steps = [
  {
    n: "01",
    title: "The call",
    body: "Forty minutes, no listing slides. Budget, timing, financing status, and the three things you will not compromise on. If buying is a year away, this call ends with a plan rather than a tour.",
  },
  {
    n: "02",
    title: "The number",
    body: "You get a written range before we shop: what you can borrow, what the closing costs add, and what a realistic monthly carry looks like at today's rate.",
  },
  {
    n: "03",
    title: "The shortlist",
    body: "Three properties a week, not thirty. Each one argued for in a sentence, with the flaw named first, so every showing is a decision rather than an outing.",
  },
  {
    n: "04",
    title: "The offer",
    body: "Comparable sales, days on market and the seller's position, priced into one recommendation. We decide the strategy together, then I write it.",
  },
  {
    n: "05",
    title: "The conditions",
    body: "Inspection, financing and status certificate, tracked in a single timeline you can read at any hour. Nothing is left to a reminder text.",
  },
  {
    n: "06",
    title: "The keys",
    body: "Final walk through, adjustments, closing. I sit in the appointment with the lawyer if that is what it takes to get you the keys on the right day.",
  },
];

export default function BuyingPage() {
  return (
    <div className="page">
      <SiteHeader active="buying" />

      <PageHero
        aside={<a className="btn-ink" href="/listings">Explore properties</a>}
        eyebrow="Buying"
        lede="A first purchase, an upgrade, or a rental for a term. The process is the same six steps, run at whatever pace your life allows."
        title="Buy the number, not the feeling."
      />

      <section className="page-band">
        <div className="shell">
          <div className="section-head">
            <h2 className="d-l">What buying actually takes</h2>
            <p>
              Six stages. You always know which one you are standing in and what
              happens next.
            </p>
          </div>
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
        <div className="shell duo">
          <div>
            <p className="micro">First time buyers</p>
            <h2 className="d-xl" style={{ marginTop: "1rem" }}>
              Nothing here should surprise you later.
            </h2>
            <p className="lede" style={{ marginTop: "1.2rem" }}>
              Land transfer tax, closing costs, the difference between a status
              certificate and a survey. We go through all of it before you commit
              to a down payment.
            </p>
            <div className="cta-row">
              <a className="btn-ink" href="/book">
                Book a Private Viewing
              </a>
            </div>
          </div>
          <div>
            <p className="micro">What you get</p>
            <dl className="facts">
              <div className="facts__item">
                <dt>Written range</dt>
                <dd>Before the first showing</dd>
              </div>
              <div className="facts__item">
                <dt>Weekly shortlist</dt>
                <dd>Three listings, argued for</dd>
              </div>
              <div className="facts__item">
                <dt>Offer strategy</dt>
                <dd>Comps and seller position</dd>
              </div>
              <div className="facts__item">
                <dt>Timeline</dt>
                <dd>Conditions to closing, one page</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
