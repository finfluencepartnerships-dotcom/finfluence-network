"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Mark from "./Mark";

const links = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Creators", "/creators"],
  ["For Brands", "/brands"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container nav">
        <Mark />
        <nav className={open ? "nav-links show" : "nav-links"}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="nav-action" href="/brands">Start a campaign <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
