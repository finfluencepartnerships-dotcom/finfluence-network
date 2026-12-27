import InquiryForm from "@/components/InquiryForm";

export default function ContactPage() {
  return (
    <section className="content-section">
      <div className="container form-layout">
        <aside><span className="eyebrow">Contact</span><h2>Let’s talk.</h2><p><a href="mailto:hello@finfluencenetwork.com">hello@finfluencenetwork.com</a><br /><a href="https://wa.me/919049000709">WhatsApp: +91 90490 00709</a></p></aside>
        <InquiryForm kind="contact" />
      </div>
    </section>
  );
}
