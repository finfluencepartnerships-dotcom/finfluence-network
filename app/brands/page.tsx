import InquiryForm from "@/components/InquiryForm";

export default function BrandsPage() {
  return (
    <section className="content-section">
      <div className="container form-layout">
        <aside><span className="eyebrow">For brands</span><h2>Plan your next campaign.</h2><p>Tell us what you want to achieve and our team will respond with a focused next step.</p></aside>
        <InquiryForm kind="brand" />
      </div>
    </section>
  );
}
