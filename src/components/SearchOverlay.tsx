import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { categories, products } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import { ProductImage } from "./ProductImage";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const currency = useStore((s) => s.currency);

  useEffect(() => {
    if (open) {
      ref.current?.showModal();
      setQuery("");
    } else ref.current?.close();
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => [p.name, p.category, p.material, ...p.colors.map((c) => c.name)].join(" ").toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  const submit = () => {
    onClose();
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <dialog ref={ref} onClose={onClose} aria-label="Search" className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent backdrop:bg-ink/30 backdrop:backdrop-blur-sm">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="glass max-h-dvh overflow-y-auto px-4 pb-10 pt-4 text-ink md:px-10">
            <form role="search" onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex items-center gap-4 border-b border-ink py-2">
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tees, hoodies, colors" aria-label="Search products" className="min-h-14 flex-1 bg-transparent font-display text-3xl outline-none placeholder:text-muted/60 md:text-5xl" />
              <button type="button" onClick={onClose} className="min-h-11 text-xs font-semibold uppercase tracking-[0.16em]">Close</button>
            </form>
            {query.trim() ? (
              results.length ? (
                <ul className="mt-6 grid gap-x-8 md:grid-cols-2">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link to={`/product/${p.slug}`} onClick={onClose} className="group flex items-center gap-4 border-b border-line py-3">
                        <ProductImage product={p} color={p.colors[0]!.name} className="w-16 shrink-0" />
                        <span className="flex-1">
                          <span className="block font-medium">{p.name}</span>
                          <span className="block text-sm capitalize text-muted">{p.category} / {p.colors.length} colors</span>
                        </span>
                        <span className="text-sm">{formatMoney(p.price[currency], currency)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-muted">Nothing matches "{query.trim()}".</p>
              )
            ) : (
              <div className="mt-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Browse</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <Link key={c} to={`/shop?category=${c}`} onClick={onClose} className="min-h-11 border border-ink px-5 py-3 text-sm capitalize transition-colors hover:bg-ink hover:text-paper">{c}</Link>
                  ))}
                </div>
              </div>
            )}
            {query.trim() && results.length > 0 && (
              <button onClick={submit} className="mt-6 min-h-11 text-sm underline underline-offset-4">See all results</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
