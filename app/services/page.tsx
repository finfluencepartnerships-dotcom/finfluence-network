import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Services",
  "Explore finance influencer marketing, creator discovery, brand partnerships and campaign coordination services from Finfluence Network.",
  "/services",
);

const items = [
  ["Influencer marketing", "Creator discovery and campaign planning shaped around brand objectives, audience relevance and platform fit."],
  ["Creator campaign management", "Structured coordination of creator communication, deliverables, timelines and campaign requirements."],
  ["Brand partnerships", "A thoughtful connection point for finance brands and creators seeking relevant collaboration opportunities."],
  ["Campaign strategy & execution", "Support with campaign briefs, creator shortlists, coordination and post-campaign follow-up."],
];

export default function Services() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">OUR SERVICES</span><h1>Creator marketing, with a clearer point of view.</h1><p>Focused services for brands building relationships with financial audiences through digital creators.</p></div></section>
      <section className="section"><div className="container">
        {items.map(([title, description], index) => <article className="service-detail" key={title}><span>0{index + 1} /</span><div><h2>{title}</h2><p>{description}</p></div></article>)}
      </div></section>
      <section className="section" style={{ background: "var(--white)" }}><div className="container simple-cta"><div><h2>Let’s find your starting point.</h2><p>Share your objectives and we can discuss which support may suit your brief.</p></div><a className="button" href="/brands">Tell us about your campaign</a></div></section>
    </>
  );
}
