"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return () => { document.body.style.overflow = ""; };

    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        window.setTimeout(() => openerRef.current?.focus(), 0);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      ).filter((el) => el.tabIndex !== -1);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const tabIndex = open ? 0 : -1;

  return (
    <>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Pawan Photography home">
          <span>PAWAN</span><small>PHOTOGRAPHY</small>
        </Link>
        <button ref={openerRef} className="menu-button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="site-menu" aria-label="Open menu">
          <span>Menu</span><span className="menu-dot" />
        </button>
      </header>

      <div
        ref={panelRef}
        id="site-menu"
        className={`menu-panel ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="menu-top">
          <span className="eyebrow">Pawan Photography</span>
          <button ref={closeRef} tabIndex={tabIndex} className="menu-button invert" onClick={closeMenu} aria-label="Close menu">Close</button>
        </div>
        <nav className="menu-nav">
          <Link tabIndex={tabIndex} onClick={closeMenu} href="/work"><span>01</span>Work</Link>
          <Link tabIndex={tabIndex} onClick={closeMenu} href="/studio"><span>02</span>Approach</Link>
          <Link tabIndex={tabIndex} onClick={closeMenu} href="/contact"><span>03</span>Enquire</Link>
        </nav>
        <div className="menu-bottom">
          <p>Wedding · Pre-Wedding · Events</p>
          <p>Delhi · Available Pan India</p>
          <a tabIndex={tabIndex} href="https://www.instagram.com/pawanphotography_5" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </div>
    </>
  );
}
