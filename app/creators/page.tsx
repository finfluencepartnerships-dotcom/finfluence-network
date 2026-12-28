import InquiryForm from "@/components/InquiryForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "For Creators",
  "Apply to the Finfluence Network creator community for finance, investing, trading and fintech creator partnerships in India.",
  "/creators",
);

export default function CreatorsPage() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">FOR CREATORS</span><h1>Your influence. Relevant opportunities.</h1><p>Are you creating content around finance, investing, markets, fintech, crypto or trading? Introduce your channels and areas of expertise.</p></div></section>
      <section className="section"><div className="container form-layout"><div><span className="eyebrow">CREATOR APPLICATION</span><h2>Join the<br />network.</h2><p className="form-note">Tell us about your channels, audience and the financial topics you cover. Applications are reviewed by our team; submission does not guarantee acceptance or a paid campaign.</p><p className="form-note">Your details are used to review your application and contact you about relevant opportunities. See our <a href="/privacy">privacy policy</a>.</p></div><InquiryForm kind="creator"/></div></section>
    </>
  );
}
