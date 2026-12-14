import { MotionConfig } from "motion/react";
import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { useStore } from "../store";
import type { Currency } from "../types";
import { BagDrawer } from "./BagDrawer";

const navClass = ({ isActive }: { isActive: boolean }) => `py-3 ${isActive ? "underline underline-offset-4" : ""}`;

export function Layout() {
  const { lines, currency, setCurrency, setBagOpen } = useStore();
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="sticky top-0 z-10 border-b border-line bg-paper">
        <nav aria-label="Main" className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 px-4 text-xs uppercase tracking-[0.14em] md:px-10">
          <div className="flex gap-4">
            <NavLink to="/shop" className={navClass}>Shop</NavLink>
            <NavLink to="/wishlist" className={navClass}>Saved</NavLink>
          </div>
          <Link to="/" className="py-3 text-xl font-semibold tracking-[0.3em]">KADEES</Link>
          <button className="min-h-11 justify-self-end uppercase tracking-[0.14em]" onClick={() => setBagOpen(true)}>Bag ({count})</button>
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-10 text-sm text-muted md:px-10">
        <p>Kadees. Demo store: sample products and prices. Cash on delivery.</p>
        <div className="flex items-center gap-5">
          <NavLink to="/orders" className={navClass}>Your orders</NavLink>
          <label>Currency{" "}
            <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="min-h-11 bg-paper text-ink">
              <option>EGP</option>
              <option>USD</option>
            </select>
          </label>
        </div>
      </footer>
      <BagDrawer />
      <ScrollRestoration />
    </MotionConfig>
  );
}
