import {
  ContactLines,
  MobileBar,
  PageHero,
  SiteFooter,
  SiteHeader,
  ViewingForm,
} from "@/components/site-kit";

export default function ContactPage() {
  return (
    <div className="page">
      <SiteHeader active="contact" />

      <PageHero
        eyebrow="Contact"
        lede="Send the neighbourhood and the timing. You get a reply within one business day, from me and not a team inbox."
        title="Start the conversation."
      />

      <section className="page-band">
        <div className="shell duo">
          <div>
            <ContactLines light />

            <div className="detail__aside-card" style={{ marginTop: "2rem" }}>
              <p className="micro">Brokerage</p>
              <p style={{ fontFamily: "var(--display)", fontSize: "1.25rem" }}>
                EXP REALTY, Brokerage
              </p>
              <p style={{ color: "var(--sage)", fontSize: "0.88rem" }}>
                343 Preston Street, 11th Floor
                <br />
                Ottawa, Ontario K1S 1N4
              </p>
              <p style={{ fontSize: "0.88rem", marginTop: "0.7rem" }}>
                Office 866-530-7737
              </p>
              <p style={{ color: "var(--sage)", fontSize: "0.76rem" }}>
                Shubham Saini, Salesperson. Team Vishal.
              </p>
            </div>
          </div>

          <ViewingForm variant="contact" />
        </div>
      </section>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
