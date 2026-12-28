import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Privacy Policy",
  "Learn how Finfluence Network uses information submitted through its website forms.",
  "/privacy",
);

export default function Privacy() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">LEGAL / 01</span><h1>Privacy policy</h1><p>This policy explains how Finfluence Network handles information you choose to share through this website.</p></div></section>
      <section className="section"><div className="container legal-copy">
        <p><strong>Last updated: December 28, 2026</strong></p>
        <h2>Information you provide</h2>
        <p>When you contact us or submit a brand inquiry or creator application, we receive the details you enter in the form. This may include your name, business and contact details, social profile links, audience information and the message or campaign details you provide.</p>
        <h2>How we use it</h2>
        <p>We use submitted information to respond to questions, review creator applications, understand campaign briefs and communicate about potential business or creator partnerships. We do not use an application submission as a promise of acceptance, work or campaign placement.</p>
        <h2>Service providers and storage</h2>
        <p>Website form submissions are stored in our hosted database infrastructure and may be sent to our configured business inbox using our email delivery provider. These providers process information to provide services to Finfluence Network. We do not publish application or inquiry details on this website.</p>
        <h2>Retention and security</h2>
        <p>We retain information for as long as it is needed to respond, manage a business relationship or meet applicable obligations. We use server-side access for form storage and do not expose database service credentials in the website interface. No internet transmission or storage method can be guaranteed completely secure.</p>
        <h2>Your choices and requests</h2>
        <p>You may contact us to ask about, correct or request deletion of information you submitted, subject to any applicable record-keeping requirements. Contact us at <a href="mailto:hello@finfluencenetwork.com">hello@finfluencenetwork.com</a> or on <a href="https://wa.me/919049000709">WhatsApp at +91 9049000709</a>.</p>
        <h2>Updates and contact</h2>
        <p>We may update this policy when our website or data practices change. The updated date above indicates the most recent revision. For privacy questions, use the contact details listed in this policy.</p>
      </div></section>
    </>
  );
}
