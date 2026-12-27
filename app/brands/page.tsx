import InquiryForm from "@/components/InquiryForm";

export default function BrandsPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">FOR BRANDS</span><h1>Reach the right financial audience.</h1><p>Tell us what you are building and the audience you want to reach. Our team will review your brief and get in touch.</p></div></section>
      <section className="section"><div className="container form-layout"><div><span className="eyebrow">START A CAMPAIGN</span><h2>Let’s discuss<br/>your objectives.</h2><p className="form-note">Share your campaign requirements, preferred platforms and expected timeline. We will use these details to understand your inquiry.</p></div><InquiryForm kind="brand"/></div></section>
    </>
  );
}
