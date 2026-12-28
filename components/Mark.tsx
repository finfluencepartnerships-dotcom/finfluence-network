import Link from "next/link";

export default function Mark() {
  return (
    <Link className="brand" href="/" aria-label="Finfluence Network home">
      <span className="brand-symbol">FN</span>
      <span className="brand-copy"><strong>FINFLUENCE</strong><small>NETWORK</small></span>
    </Link>
  );
}
