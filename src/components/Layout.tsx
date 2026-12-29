import { MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { brand } from "../data/brand";
import { categories } from "../data/products";
import { useStore } from "../store";
import type { Currency } from "../types";
import { BagDrawer } from "./BagDrawer";
import { QuickView } from "./QuickView";
import { SearchOverlay } from "./SearchOverlay";

const navClass = ({ isActive }: { isActive: boolean }) => `py-3 transition-opacity hover:opacity-60 ${isActive ? "underline underline-offset-8" : ""}`;

export function Layout() {
  const { lines, currency, setCurrency, setBagOpen } = useStore();
  const [searching, setSearching] = useState(false);
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  const wordmark = brand.name.toUpperCase();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <p className="bg-sea px-4 py-2 text-center text-[11px] uppercase tracking-[0.18em] text-paper">Cash on delivery. Pay when your order arrives.</p>
      <header className="glass sticky top-0 z-20 border-x-0 border-t-0">
        <nav aria-label="Main" className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 px-4 text-[11px] font-medium uppercase tracking-[0.16em] md:px-10">
          <div className="flex items-center gap-5">
            <div className="hidden items-center gap-5 md:flex">
              <NavLink to="/shop" end className={navClass}>Shop</NavLink>
              {categories.slice(0, 3).map((c) => (
                <NavLink key={c} to={`/shop?category=${c}`} className="py-3 transition-opacity hover:opacity-60">{c}</NavLink>
              ))}
            </div>
            <NavLink to="/shop" end className={`${navClass({ isActive: false })} md:hidden`}>Shop</NavLink>
            <NavLink to="/lookbook" className={`${navClass({ isActive: false })} max-sm:hidden`}>Lookbook</NavLink>
          </div>
          <Link to="/" aria-label={`${brand.name}, home`} className="py-3 font-display text-2xl font-semibold tracking-[0.24em]">{wordmark}</Link>
          <div className="flex items-center justify-end gap-4">
            <button className="min-h-11 transition-opacity hover:opacity-60" onClick={() => setSearching(true)} aria-label="Search">Search</button>
            <NavLink to="/wishlist" className={`${navClass({ isActive: false })} hidden sm:block`}>Saved</NavLink>
            <button className="flex min-h-11 items-center gap-1.5 transition-opacity hover:opacity-60" onClick={() => setBagOpen(true)} aria-label={`Bag, ${count} items`}>
              Bag
              <motion.span key={count} initial={{ scale: 1.7 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }} className="inline-block min-w-5 rounded-full bg-ink px-1.5 py-0.5 text-center text-[10px] text-paper">{count}</motion.span>
            </button>
          </div>
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mt-28 overflow-hidden bg-sea text-paper">
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm md:px-10">
          <p>{brand.name}. Demo store: sample products and prices.</p>
          <div className="flex items-center gap-5">
            <NavLink to="/lookbook" className={navClass}>Lookbook</NavLink>
            <NavLink to="/orders" className={navClass}>Your orders</NavLink>
            <label>Currency{" "}
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="min-h-11 bg-sea text-paper">
                <option>EGP</option>
                <option>USD</option>
              </select>
            </label>
          </div>
        </div>
        <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-paper/10">{wordmark}</p>
      </footer>
      <BagDrawer />
      <QuickView />
      <SearchOverlay open={searching} onClose={() => setSearching(false)} />
      <ScrollRestoration />
    </MotionConfig>
  );
}
