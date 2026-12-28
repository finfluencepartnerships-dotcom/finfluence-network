import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Disclaimer",
  "Important information about financial topics, creator content and campaign outcomes on the Finfluence Network website.",
  "/disclaimer",
);

export default function Disclaimer() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">LEGAL / 03</span><h1>Disclaimer</h1><p>Finfluence Network provides influencer marketing and creator partnership services. Website content is general information, not investment guidance.</p></div></section>
      <section className="section"><div className="container legal-copy">
        <h2>No financial or investment advice</h2>
        <p>Nothing on this website is investment, financial, tax or legal advice, or a recommendation to buy, sell or use any security, cryptocurrency, trading service or financial product. Make independent decisions and consult appropriately qualified professionals about your circumstances.</p>
        <h2>Creator and campaign content</h2>
        <p>Views expressed by creators in campaign materials belong to their respective authors and do not necessarily represent the views of Finfluence Network. A creator partnership, feature or mention is not an endorsement or verification of a financial product, service, issuer or platform by Finfluence Network.</p>
        <h2>Risk and results</h2>
        <p>Investing, trading and digital assets involve risk, including the possible loss of capital. We make no promise of campaign performance, audience response, investment outcomes or financial returns. Past or hypothetical results, where discussed by others, are not a guarantee of future outcomes.</p>
        <h2>Compliance</h2>
        <p>Brands and creators are responsible for ensuring that campaign content, disclosures and promotions comply with applicable laws, platform rules and industry requirements. Content involving regulated financial products should receive appropriate review before publication.</p>
        <h2>External links</h2>
        <p>Links to third-party websites are provided for convenience. We are not responsible for their content, availability or practices.</p>
      </div></section>
    </>
  );
}
