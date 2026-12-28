import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About",
  "Learn about Finfluence Network, a finance-focused influencer marketing and creator partnership network connecting brands with creators in India.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">ABOUT FINFLUENCE</span><h1>Meaningful connections, built on relevance.</h1><p>We bring finance brands and digital creators together through thoughtful, well-coordinated influencer marketing.</p></div></section>
      <section className="section"><div className="container content-grid"><div><span className="eyebrow">OUR APPROACH</span><h2>Specialized by focus.<br />Driven by collaboration.</h2></div><div><p>Finfluence Network is a finance-focused creator and influencer marketing network. We help make creator partnerships easier to navigate for brands operating across investing, fintech, crypto, trading and financial education.</p><p>Our work begins by understanding campaign objectives and the audience a brand wants to reach. From there, we support relevant creator discovery and thoughtful coordination, with clear communication at every step.</p></div></div></section>
      <section className="section" style={{ background: "var(--white)" }}><div className="container content-grid"><div><span className="eyebrow">OUR MISSION</span><h2>Make relevant influence more accessible.</h2><p>We want to make it easier for finance brands and digital creators to find the right starting point for a partnership.</p></div><div><span className="eyebrow">OUR PRINCIPLES</span><div className="value-list"><div className="value-row"><div>Relevance<p>Put the campaign brief, creator and audience in the same conversation.</p></div><span>01</span></div><div className="value-row"><div>Clarity<p>Make expectations and communication easy to understand.</p></div><span>02</span></div><div className="value-row"><div>Care<p>Approach financial topics and creator partnerships thoughtfully.</p></div><span>03</span></div></div></div></div></section>
      <section className="section"><div className="container simple-cta"><div><h2>A partnership starts with a good brief.</h2><p>Tell us what you are working on and we’ll take it from there.</p></div><a className="button" href="/contact">Get in touch</a></div></section>
    </>
  );
}
