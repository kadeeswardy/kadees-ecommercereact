import type { ReactNode } from "react";
import { Link } from "react-router";

export function Stamp({ children }: { children: ReactNode }) {
  return <span className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-70">{children}</span>;
}

export function Empty({ stamp, title, tone = "bg-soft" }: { stamp: string; title: string; tone?: string }) {
  return (
    <section className="mx-auto max-w-xl px-4 py-16">
      <div className={`${tone} p-10`}><Stamp>{stamp}</Stamp></div>
      <h1 className="my-6 text-3xl">{title}</h1>
      <Link to="/shop" className="btn">Go to the shop</Link>
    </section>
  );
}
