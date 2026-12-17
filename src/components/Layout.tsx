import { MotionConfig, motion } from "motion/react";
import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { brand } from "../data/brand";
import { useStore } from "../store";
import type { Currency } from "../types";
import { BagDrawer } from "./BagDrawer";

const navClass = ({ isActive }: { isActive: boolean }) => `py-3 ${isActive ? "underline underline-offset-8" : ""}`;

export function Layout() {
  const { lines, currency, setCurrency, setBagOpen } = useStore();
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  const wordmark = brand.name.toUpperCase();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <p className="bg-sea px-4 py-2 text-center text-xs tracking-wide text-paper">Cash on delivery. Pay when your order arrives.</p>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur-sm">
        <nav aria-label="Main" className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 px-4 text-xs uppercase tracking-[0.14em] md:px-10">
          <div className="flex gap-4">
            <NavLink to="/shop" className={navClass}>Shop</NavLink>
            <NavLink to="/wishlist" className={navClass}>Saved</NavLink>
          </div>
          <Link to="/" aria-label={`${brand.name}, home`} className="py-3 font-display text-2xl font-bold tracking-[0.2em]">{wordmark}</Link>
          <button className="flex min-h-11 items-center gap-1 justify-self-end uppercase tracking-[0.14em]" onClick={() => setBagOpen(true)}>
            Bag
            <motion.span key={count} initial={{ scale: 1.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }} className="inline-block min-w-5 rounded-full bg-ink px-1.5 py-0.5 text-center text-[11px] text-paper">{count}</motion.span>
          </button>
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mt-24 overflow-hidden bg-sea text-paper">
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm md:px-10">
          <p>{brand.name}. Demo store: sample products and prices.</p>
          <div className="flex items-center gap-5">
            <NavLink to="/orders" className={navClass}>Your orders</NavLink>
            <label>Currency{" "}
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="min-h-11 bg-sea text-paper">
                <option>EGP</option>
                <option>USD</option>
              </select>
            </label>
          </div>
        </div>
        <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[24vw] font-bold leading-[0.8] tracking-tighter text-paper/15">{wordmark}</p>
      </footer>
      <BagDrawer />
      <ScrollRestoration />
    </MotionConfig>
  );
}
