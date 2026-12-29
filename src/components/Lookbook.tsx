import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { looks } from "../data/looks";
import { products, sizes } from "../data/products";
import { renderFor } from "../lib/media";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Size } from "../types";

function Popover({ slug, color, close }: { slug: string; color: string; close: () => void }) {
  const product = products.find((p) => p.slug === slug)!;
  const { currency, add } = useStore();
  const [size, setSize] = useState<Size | null>(null);
  return (
    <motion.div role="dialog" aria-label={product.name} initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.2 }} className="glass absolute left-1/2 top-full z-20 mt-3 w-56 -translate-x-1/2 p-4 text-ink shadow-xl">
      <p className="font-medium">{product.name}</p>
      <p className="text-sm text-muted">{color} / {formatMoney(product.price[currency], currency)}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {sizes.map((s) => (
          <button key={s} disabled={product.stock[s] === 0} aria-pressed={s === size} onClick={() => setSize(s)} className="min-h-9 min-w-10 rounded-full border border-ink/30 px-2 text-xs font-semibold disabled:line-through disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">{s}</button>
        ))}
      </div>
      <button disabled={!size} onClick={() => { add({ productId: product.id, color, size: size!, quantity: 1 }); close(); }} className="btn mt-3 min-h-10 w-full !px-4">{size ? "Add to bag" : "Choose a size"}</button>
    </motion.div>
  );
}

export function Lookbook() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const look = looks[index]!;

  return (
    <section aria-labelledby="lookbook-title" className="mt-28 px-4 md:px-10">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="order-2 lg:order-1">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-earth">Lookbook</p>
          <h2 id="lookbook-title" className="text-[clamp(3rem,7vw,6rem)] leading-[0.95]">Shop the look</h2>
          <p className="mt-5 max-w-sm text-muted">Tap the dots on the outfit to see each piece, pick a size and add it to your bag.</p>
          <div role="tablist" aria-label="Looks" className="mt-8 flex gap-2">
            {looks.map((l, i) => (
              <button key={l.id} role="tab" aria-selected={i === index} onClick={() => { setIndex(i); setOpen(null); }} className="min-h-11 border border-ink px-5 text-sm transition-colors hover:bg-soft aria-selected:bg-ink aria-selected:text-paper">{l.name}</button>
            ))}
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {look.pieces.slice().reverse().map((piece) => {
              const product = products.find((p) => p.slug === piece.slug)!;
              const pieceIndex = look.pieces.indexOf(piece);
              return (
                <li key={piece.slug} className="flex items-center justify-between gap-4 py-4">
                  <span><span className="block font-medium">{product.name}</span><span className="text-sm text-muted">{piece.color}</span></span>
                  <button onClick={() => setOpen(open === pieceIndex ? null : pieceIndex)} className="min-h-11 text-xs font-semibold uppercase tracking-[0.14em] underline underline-offset-4" aria-label={`Select ${product.name}`}>Select</button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="order-1 lg:order-2">
          <div className="studio relative mx-auto aspect-[4/5] w-full max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div key={look.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
                <div className="absolute inset-0 overflow-hidden">
                  {look.pieces.map((piece, i) => (
                    <img key={piece.slug} src={renderFor(piece.slug, piece.color)} alt="" aria-hidden width={600} height={750} style={{ left: `${piece.box.left}%`, top: `${piece.box.top}%`, width: `${piece.box.width}%`, zIndex: i }} className="absolute" />
                  ))}
                </div>
                {look.pieces.map((piece, i) => {
                  const product = products.find((p) => p.slug === piece.slug)!;
                  return (
                    <div key={piece.slug} style={{ left: `${piece.spot.x}%`, top: `${piece.spot.y}%` }} className="absolute z-10 -translate-x-1/2 -translate-y-1/2">
                      <button aria-expanded={open === i} aria-label={`${product.name}, ${piece.color}`} onClick={() => setOpen(open === i ? null : i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} className="relative flex size-11 items-center justify-center">
                        <span aria-hidden className="absolute size-6 animate-ping rounded-full bg-ink/30 motion-reduce:hidden" />
                        <span aria-hidden className="relative size-5 rounded-full border-2 border-paper bg-ink shadow" />
                      </button>
                      <AnimatePresence>{open === i && <Popover slug={piece.slug} color={piece.color} close={() => setOpen(null)} />}</AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
