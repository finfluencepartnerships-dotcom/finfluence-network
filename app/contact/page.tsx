import InquiryForm from "@/components/InquiryForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Contact",
  "Contact Finfluence Network to discuss finance influencer marketing, creator partnerships or a general business inquiry.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">CONTACT</span><h1>Good partnerships start with a conversation.</h1><p>Reach out to discuss a campaign, creator collaboration or general business inquiry.</p></div></section>
      <section className="section"><div className="container form-layout"><div><span className="eyebrow">GET IN TOUCH</span><h2>We’d love<br />to hear from you.</h2><p className="form-note">WhatsApp: <a href="https://wa.me/919049000709">+91 9049000709</a><br />Email: <a href="mailto:hello@finfluencenetwork.com">hello@finfluencenetwork.com</a></p><p className="form-note">For campaign briefs, use our <a href="/brands">brand inquiry form</a>. Creators can <a href="/creators">apply to the network</a>.</p></div><InquiryForm kind="contact"/></div></section>
    </>
  );
}
