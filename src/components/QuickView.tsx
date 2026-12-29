import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { products, sizes } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Size } from "../types";
import { Magnetic } from "./Magnetic";
import { ProductImage } from "./ProductImage";

function Content({ id, close }: { id: string; close: () => void }) {
  const product = products.find((p) => p.id === id)!;
  const { currency, add } = useStore();
  const [color, setColor] = useState(product.colors[0]!);
  const [size, setSize] = useState<Size | null>(null);

  return (
    <div className="grid max-h-[92dvh] overflow-y-auto md:grid-cols-2">
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div key={color.name} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ProductImage product={product} color={color.name} eager />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex flex-col items-start gap-5 p-6 md:p-10">
        <button onClick={close} className="-mr-2 -mt-2 min-h-11 self-end text-xs font-semibold uppercase tracking-[0.16em]">Close</button>
        <div>
          <h2 className="text-4xl">{product.name}</h2>
          <p className="mt-2 text-xl">{formatMoney(product.price[currency], currency)}</p>
        </div>
        <p className="text-muted">{product.description}</p>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Color: {color.name}</legend>
          <div className="flex gap-1">
            {product.colors.map((c) => (
              <button key={c.name} aria-label={c.name} aria-pressed={c === color} onClick={() => setColor(c)} className="group/swatch flex size-11 items-center justify-center">
                <span style={{ background: c.hex }} className="size-7 rounded-full border border-line transition-transform duration-150 group-hover/swatch:scale-110 group-aria-pressed/swatch:ring-2 group-aria-pressed/swatch:ring-ink group-aria-pressed/swatch:ring-offset-2" />
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Size</legend>
          <div className="flex gap-2">
            {sizes.map((s) => (
              <button key={s} disabled={product.stock[s] === 0} aria-pressed={s === size} onClick={() => setSize(s)} className="min-h-11 min-w-14 rounded-full border border-ink/30 px-4 text-sm font-semibold transition-colors duration-150 hover:border-ink disabled:line-through disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">{s}</button>
            ))}
          </div>
        </fieldset>
        <Magnetic className="w-full">
          <button className="btn w-full" disabled={!size} onClick={() => { add({ productId: product.id, color: color.name, size: size!, quantity: 1 }); close(); }}>
            {size ? "Add to bag" : "Choose a size"}
          </button>
        </Magnetic>
        <Link to={`/product/${product.slug}?color=${encodeURIComponent(color.name)}`} onClick={close} className="min-h-11 text-sm underline underline-offset-4">View full details</Link>
      </div>
    </div>
  );
}

export function QuickView() {
  const { quickView, setQuickView } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<string | null>(null);

  useEffect(() => {
    if (quickView) {
      setShown(quickView);
      if (!ref.current?.open) ref.current?.showModal();
    }
  }, [quickView]);

  const close = () => setQuickView(null);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === ref.current && close()}
      aria-label="Quick view"
      className="m-auto w-[min(60rem,calc(100vw-1.5rem))] max-w-none bg-transparent p-0 backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={quickView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onAnimationComplete={() => {
          if (!quickView) {
            ref.current?.close();
            setShown(null);
          }
        }}
        className="bg-paper text-ink shadow-2xl"
      >
        {shown && <Content key={shown} id={shown} close={close} />}
      </motion.div>
    </dialog>
  );
}
