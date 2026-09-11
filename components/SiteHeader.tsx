"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Pawan Photography home">
          <span>PAWAN</span><small>PHOTOGRAPHY</small>
        </Link>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
          <span>Menu</span><span className="menu-dot" />
        </button>
      </header>

      <div className={`menu-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="menu-top">
          <span className="eyebrow">Pawan Photography</span>
          <button className="menu-button invert" onClick={() => setOpen(false)} aria-label="Close menu">Close</button>
        </div>
        <nav className="menu-nav">
          <Link onClick={() => setOpen(false)} href="/work"><span>01</span>Work</Link>
          <Link onClick={() => setOpen(false)} href="/studio"><span>02</span>Studio</Link>
          <Link onClick={() => setOpen(false)} href="/contact"><span>03</span>Enquire</Link>
        </nav>
        <div className="menu-bottom">
          <p>Wedding · Pre-Wedding · Events</p>
          <p>Delhi · Available Pan India</p>
          <a href="https://www.instagram.com/pawanphotography_5" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </div>
    </>
  );
}
