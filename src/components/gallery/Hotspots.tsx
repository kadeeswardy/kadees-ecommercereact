import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router";
import type { Hotspot } from "../../data/gallery";
import { products } from "../../data/products";
import { useMedia } from "./useMedia";
import { ProductPanel } from "./ProductPanel";

export function Hotspots({ hotspots }: { hotspots: Hotspot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [picked, setPicked] = useState<{ x: number; y: number } | null>(null);
  const [params] = useSearchParams();
  const small = useMedia("(max-width: 767px)");
  const reduced = useReducedMotion();
  const edit = params.has("edit");

  const pick = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const point = { x: Math.round(((e.clientX - box.left) / box.width) * 100), y: Math.round(((e.clientY - box.top) / box.height) * 100) };
    setPicked(point);
    console.log(`hotspot position: x: ${point.x}, y: ${point.y}`);
  };

  const active = open === null ? null : hotspots[open];

  return (
    <motion.div initial={reduced ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.1, duration: 0.6 }} className="pointer-events-none absolute inset-0 z-10" onMouseLeave={() => !small && setOpen(null)}>
      {edit && (
        <div onClick={pick} className="pointer-events-auto absolute inset-0 cursor-crosshair">
          {picked && <span style={{ left: `${picked.x}%`, top: `${picked.y}%` }} className="absolute -translate-x-1/2 -translate-y-full whitespace-nowrap bg-ink px-2 py-1 text-[10px] text-paper">x: {picked.x}, y: {picked.y}</span>}
        </div>
      )}
      {hotspots.map((spot, i) => {
        const product = products.find((p) => p.slug === spot.slug);
        if (!product) return null;
        const left = spot.x > 50;
        return (
          <div key={`${spot.slug}-${i}`} style={{ left: `${spot.x}%`, top: `${spot.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2">
            <button
              aria-expanded={open === i}
              aria-label={`${product.name}, ${spot.color}`}
              onClick={() => setOpen(open === i ? null : i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
              className="pointer-events-auto relative flex size-11 items-center justify-center"
            >
              <span aria-hidden className="absolute size-7 animate-ping rounded-full bg-white/40 motion-reduce:hidden" />
              <span aria-hidden className="relative size-5 rounded-full border border-white/80 bg-white/30 shadow-[0_0_0_4px_rgba(255,255,255,0.18)] backdrop-blur-md" />
            </button>
            <AnimatePresence>
              {open === i && !small && (
                <motion.div
                  role="dialog"
                  aria-label={product.name}
                  initial={{ opacity: 0, scale: 0.94, x: left ? 8 : -8 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  style={left ? { right: "calc(100% + 0.25rem)" } : { left: "calc(100% + 0.25rem)" }}
                  className="glass pointer-events-auto absolute top-1/2 z-20 w-72 -translate-y-1/2 p-4 text-ink shadow-2xl"
                >
                  <ProductPanel slug={spot.slug} color={spot.color} onAdded={() => setOpen(null)} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      {createPortal(
        <AnimatePresence>
          {small && active && (
            <>
              <motion.button aria-label="Close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-[2px]" />
              <motion.div
                role="dialog"
                aria-label={products.find((p) => p.slug === active.slug)?.name}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 36 }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.6 }}
                onDragEnd={(_, info) => info.offset.y > 80 && setOpen(null)}
                className="glass fixed inset-x-0 bottom-0 z-50 rounded-t-2xl px-5 pb-8 pt-3 text-ink shadow-2xl"
              >
                <span aria-hidden className="mx-auto mb-4 block h-1 w-10 rounded-full bg-ink/25" />
                <ProductPanel slug={active.slug} color={active.color} onAdded={() => setOpen(null)} />
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </motion.div>
  );
}
