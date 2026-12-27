import InquiryForm from "@/components/InquiryForm";

export default function CreatorsPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">FOR CREATORS</span><h1>Your influence. Relevant opportunities.</h1><p>Are you creating content around finance, investing, markets, fintech, crypto or trading? Introduce your channels and areas of expertise.</p></div></section>
      <section className="section"><div className="container form-layout"><div><span className="eyebrow">CREATOR APPLICATION</span><h2>Join the<br/>network.</h2><p className="form-note">Applications are reviewed by our team. Submission does not guarantee approval or a paid campaign.</p></div><InquiryForm kind="creator"/></div></section>
    </>
  );
}
