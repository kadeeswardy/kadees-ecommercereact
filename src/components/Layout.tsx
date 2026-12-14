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
      <header className="border-b-2 border-ink">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 px-4 py-2">
          <Link to="/" className="mr-auto font-display text-2xl font-bold">KADEES</Link>
          <NavLink to="/shop" className={navClass}>Shop</NavLink>
          <NavLink to="/wishlist" className={navClass}>Saved</NavLink>
          <NavLink to="/orders" className={navClass}>Orders</NavLink>
          <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="min-h-11 bg-transparent max-sm:ml-auto">
            <option>EGP</option>
            <option>USD</option>
          </select>
          <button className="min-h-11 font-bold" onClick={() => setBagOpen(true)}>Bag ({count})</button>
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mt-20 border-t-2 border-ink px-4 py-8 text-center text-sm">
        Kadees. Demo store: sample products and prices. Cash on delivery.
      </footer>
      <BagDrawer />
      <ScrollRestoration />
    </MotionConfig>
  );
}
