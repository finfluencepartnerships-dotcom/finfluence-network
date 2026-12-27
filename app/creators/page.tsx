import InquiryForm from "@/components/InquiryForm";

export default function CreatorsPage() {
  return (
    <section className="content-section">
      <div className="container form-layout">
        <aside><span className="eyebrow">For creators</span><h2>Join the network.</h2><p>Apply to work with finance brands on meaningful campaigns that respect your audience and voice.</p></aside>
        <InquiryForm kind="creator" />
      </div>
    </section>
  );
}
