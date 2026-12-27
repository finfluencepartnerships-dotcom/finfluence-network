import InquiryForm from "@/components/InquiryForm";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">CONTACT</span><h1>Good partnerships start with a conversation.</h1><p>Reach out to discuss a campaign, creator collaboration or general business inquiry.</p></div></section>
      <section className="section"><div className="container form-layout"><div><span className="eyebrow">GET IN TOUCH</span><h2>We’d love<br/>to hear from you.</h2><p className="form-note">WhatsApp: <a href="https://wa.me/919049000709">+91 90490 00709</a><br/>Email: <a href="mailto:hello@finfluencenetwork.com">hello@finfluencenetwork.com</a></p></div><InquiryForm kind="contact"/></div></section>
    </>
  );
}
