import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Terms & Conditions",
  "Read the terms that apply to using the Finfluence Network website and submitting an inquiry or creator application.",
  "/terms",
);

export default function Terms() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">LEGAL / 02</span><h1>Terms &amp; conditions</h1><p>These terms cover general use of the Finfluence Network website and its inquiry forms.</p></div></section>
      <section className="section"><div className="container legal-copy">
        <p><strong>Last updated: December 28, 2026</strong></p>
        <h2>Website information</h2>
        <p>Website content is provided for general information about Finfluence Network and its creator marketing services. We aim to keep it useful and current, but do not guarantee that all content is complete or error-free.</p>
        <h2>Inquiries and applications</h2>
        <p>Submitting a brand inquiry or creator application does not create a contract, guarantee acceptance, promise a campaign or guarantee payment or results. We may contact you using the details you provide to discuss your submission.</p>
        <h2>Campaign arrangements</h2>
        <p>Any services, campaign deliverables, fees, usage rights, timelines and other commercial terms are subject to a separate written agreement between the relevant parties. Nothing on this website replaces such an agreement.</p>
        <h2>Responsible use</h2>
        <p>Do not use the website or forms to submit unlawful, misleading or harmful content, or to interfere with the website’s operation. Only submit information you are authorized to share.</p>
        <h2>Third-party websites</h2>
        <p>This website may link to third-party services, including messaging platforms. Those services operate under their own terms and privacy practices; Finfluence Network does not control them.</p>
        <h2>Changes and contact</h2>
        <p>We may update these terms as our website or services change. Continued use of the website after a change means you are using the current version. Questions can be sent to <a href="mailto:hello@finfluencenetwork.com">hello@finfluencenetwork.com</a>.</p>
      </div></section>
    </>
  );
}
