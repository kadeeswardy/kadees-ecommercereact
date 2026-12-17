"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type NavigationItem = { label: string; href: string };

export default function SiteHeader({ items }: { items: NavigationItem[] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const previousScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 100 || currentScrollY < previousScrollY.current - 6) {
        setIsHidden(false);
      } else if (currentScrollY > previousScrollY.current + 6) {
        setIsHidden(true);
      }
      previousScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`nav-wrap${isHidden && !isMenuOpen ? " nav-hidden" : ""}`}>
      <nav className="nav" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="TechPulse home"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M3 17h7l4-10 5 18 4-10h6" /></svg></span>TECHPULSE</Link>
        <ul className="nav-links">{items.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        <div className="nav-actions">
          <Link href="/signin">Account</Link><Link href="/cart">Bag (0)</Link>
          <button className="nav-menu" type="button" aria-expanded={isMenuOpen} aria-controls="mobile-nav" onClick={() => setIsMenuOpen((open) => !open)}>
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {isMenuOpen && (
        <motion.ul className="mobile-nav" id="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          {items.map((item) => <li key={item.href}><Link href={item.href} onClick={() => setIsMenuOpen(false)}>{item.label}<span aria-hidden="true">↗</span></Link></li>)}
        </motion.ul>
      )}
    </header>
  );
}
