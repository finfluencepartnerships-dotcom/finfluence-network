import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Finance Influencer Marketing & Creator Partnerships in India",
  "Finfluence Network connects finance, fintech and investing brands with relevant creators through thoughtful influencer marketing and campaign partnerships in India.",
  "",
);

const services = [
  {
    number: "01",
    title: "Creator discovery",
    description:
      "Find a considered match for your brief, audience, platform and campaign objectives.",
  },
  {
    number: "02",
    title: "Campaign strategy",
    description:
      "Shape a clear creator-led approach, from the first brief to content direction.",
  },
  {
    number: "03",
    title: "Brand partnerships",
    description:
      "Build relevant collaborations between finance brands and independent voices.",
  },
  {
    number: "04",
    title: "Campaign coordination",
    description:
      "Keep communication, creator deliverables and campaign timelines moving smoothly.",
  },
];

const industries = [
  "Investing & stock markets",
  "Cryptocurrency & Web3",
  "Forex & trading",
  "Fintech platforms",
  "Financial education",
  "Personal finance",
];

const steps = [
  ["01", "Understand the brief", "We learn about your audience, goals, category and campaign requirements."],
  ["02", "Find the right fit", "We identify creators whose content and audience are relevant to the brief."],
  ["03", "Coordinate the work", "We align on deliverables, communication and timelines with care."],
  ["04", "Review and learn", "We close the loop with campaign follow-up and clear communication."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> FINANCE CREATOR NETWORK · INDIA</span>
            <h1>Better stories for a more <em>informed</em> financial world.</h1>
            <p className="lead">
              We bring finance brands and digital creators together to make meaningful
              connections with the people who matter.
            </p>
            <div className="actions">
              <a className="button dark" href="/brands">Start a brand conversation <ArrowUpRight size={16} /></a>
              <a className="text-link" href="/creators">I’m a creator <ArrowRight size={16} /></a>
            </div>
            <div className="hero-note"><span className="note-line" /> Strategy, influence &amp; thoughtful partnerships</div>
          </div>
          <div className="hero-art" aria-label="Abstract illustration of connected financial ideas" role="img">
            <div className="art-caption"><span>THE FINFLUENCE POINT OF VIEW</span><span>01 — 04</span></div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="art-center"><span className="art-monogram">F<span>N</span></span><span>FINANCE × INFLUENCE</span></div>
            <span className="orbit-label label-top">CLARITY</span>
            <span className="orbit-label label-right">RELEVANCE</span>
            <span className="orbit-label label-bottom">TRUST</span>
            <span className="orbit-label label-left">CULTURE</span>
            <span className="art-star star-one">✳</span><span className="art-star star-two">✳</span>
            <p className="art-note">The right voice can bring<br />a complex idea closer.</p>
          </div>
        </div>
        <div className="container hero-meta">
          <span>INFLUENCER MARKETING</span><span className="meta-divider" /><span>CREATOR PARTNERSHIPS</span>
          <span className="hero-meta-right">BUILT FOR FINANCE &amp; FINTECH</span>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-layout">
          <div className="section-kicker"><span className="eyebrow">01 / THE NETWORK</span><span className="kicker-mark">FN—</span></div>
          <div className="intro-content">
            <h2>Financial conversations deserve <em>better connections.</em></h2>
            <div className="intro-bottom">
              <p className="intro-statement">Finfluence Network is a finance-focused influencer marketing network connecting brands with creators who speak to the changing world of money.</p>
              <p className="section-intro">From investing and fintech to crypto, trading and financial education, we bring focus to creator partnerships with thoughtful discovery, clear communication and a collaborative approach.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">02 / WHAT WE DO</span><h2>Good work starts<br />with a good match.</h2></div>
            <div className="section-head-aside"><p className="section-intro">A focused partner for the people, ideas and practical details behind creator-led finance marketing.</p><a className="text-link" href="/services">Explore our services <ArrowRight size={16} /></a></div>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="card-top"><span className="service-num">{service.number}</span><span className="card-arrow"><ArrowUpRight size={17} /></span></div>
                <h3>{service.title}</h3><p>{service.description}</p>
                <span className="card-rule" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section industries-section">
        <div className="container industry-layout">
          <div className="industry-heading"><span className="eyebrow">03 / OUR WORLD</span><h2>Rooted in the<br /><em>financial</em> ecosystem.</h2><p>We work across categories where context, credibility and a clear point of view matter.</p></div>
          <div className="industry-list">
            {industries.map((industry, index) => <div className="industry-row" key={industry}><span className="industry-index">0{index + 1}</span><span>{industry}</span><ArrowUpRight size={16} /></div>)}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <div className="section-head process-head">
            <div><span className="eyebrow">04 / HOW WE WORK</span><h2>Clear steps.<br />Considered partnerships.</h2></div>
            <p className="section-intro">Every collaboration starts with listening. Our process keeps the brief, the people and the work connected.</p>
          </div>
          <div className="process-grid">
            {steps.map(([number, title, description]) => <article className="process-card" key={number}><span className="process-number">{number}</span><span className="process-dot" /><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section partner-section">
        <div className="container">
          <div className="partner-intro"><span className="eyebrow">05 / YOUR NEXT CHAPTER</span><h2>One network.<br /><em>Two ways</em> to move forward.</h2></div>
          <div className="partner-grid">
            <article className="partner-card brand-card"><span className="partner-index">A — FOR BRANDS</span><h3>Bring your brief.<br />We’ll find the right voices.</h3><p>Tell us what you are building, who you need to reach and what a thoughtful partnership could look like.</p><a className="button light" href="/brands">Explore brand partnerships <ArrowUpRight size={16} /></a><span className="partner-watermark">B</span></article>
            <article className="partner-card creator-card"><span className="partner-index">B — FOR CREATORS</span><h3>Your perspective<br />has a place here.</h3><p>Share your channels, your area of focus and the financial conversations you care about creating.</p><a className="button dark" href="/creators">Apply to the network <ArrowUpRight size={16} /></a><span className="partner-watermark">C</span></article>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-inner"><span className="eyebrow">LET’S MAKE THE CONNECTION</span><h2>Start with a<br /><em>conversation.</em></h2><a className="button dark" href="/contact">Talk to our team <ArrowUpRight size={16} /></a><a className="closing-whatsapp" href="https://wa.me/919049000709">Or message us on WhatsApp <ArrowUpRight size={14} /></a></div>
      </section>
    </>
  );
}
