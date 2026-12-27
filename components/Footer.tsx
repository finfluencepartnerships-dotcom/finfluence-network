import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Mark /><p className="footer-note">Where finance brands meet digital influence.</p></div>
        <div><span className="eyebrow">EXPLORE</span><a href="/about">About</a><a href="/services">Services</a><a href="/creators">Creators</a><a href="/brands">For Brands</a></div>
        <div><span className="eyebrow">CONNECT</span><a href="https://wa.me/919049000709">WhatsApp</a><a href="mailto:hello@finfluencenetwork.com">Email</a><a href="/contact">Contact</a></div>
        <div><span className="eyebrow">LEGAL</span><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a></div>
      </div>
      <div className="container copyright">
        <span>© {new Date().getFullYear()} Finfluence Network</span>
        <span>Built for meaningful influence.</span>
      </div>
    </footer>
  );
}
