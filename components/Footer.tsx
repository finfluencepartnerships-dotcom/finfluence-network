import Mark from "./Mark";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Mark /><p className="footer-note">Where finance brands meet digital influence.</p></div>
        <div><span className="eyebrow">EXPLORE</span><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/creators">For Creators</Link><Link href="/brands">For Brands</Link></div>
        <div><span className="eyebrow">CONNECT</span><a href="https://wa.me/919049000709">WhatsApp · +91 9049000709</a><a href="mailto:hello@finfluencenetwork.com">Email</a><Link href="/contact">Contact</Link></div>
        <div><span className="eyebrow">LEGAL</span><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms &amp; conditions</Link><Link href="/disclaimer">Disclaimer</Link></div>
      </div>
      <div className="container copyright">
        <span>© {new Date().getFullYear()} Finfluence Network</span>
        <span>Built for meaningful influence.</span>
      </div>
    </footer>
  );
}
