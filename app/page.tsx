import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Finance meets influence</span>
          <h1>Build trust.<br />Create impact.</h1>
          <p>Finfluence Network connects credible finance creators with brands ready to create meaningful, measurable campaigns.</p>
          <div className="hero-actions">
            <Link className="button dark" href="/brands">Start a campaign</Link>
            <Link className="button outline" href="/creators">Join the network</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid-3">
          <article><span className="eyebrow">01</span><h2>Creator-led</h2><p>Work with trusted voices who know how to communicate finance clearly.</p></article>
          <article><span className="eyebrow">02</span><h2>Brand-focused</h2><p>Campaigns designed around your audience, objectives and commercial goals.</p></article>
          <article><span className="eyebrow">03</span><h2>Results-driven</h2><p>Transparent planning, activation and reporting from one dedicated team.</p></article>
        </div>
      </section>
    </>
  );
}
