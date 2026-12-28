"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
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
        <nav id="primary-navigation" aria-label="Main navigation" className={open ? "nav-links show" : "nav-links"}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <Link className="nav-action" href="/brands">Start a campaign <ArrowUpRight size={15} /></Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="primary-navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
