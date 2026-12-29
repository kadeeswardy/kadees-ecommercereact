import { useState } from "react";
import { products, sizes } from "../../data/products";
import { renderFor } from "../../lib/media";
import { formatMoney } from "../../lib/order";
import { useStore } from "../../store";
import type { Size } from "../../types";

/** Thumbnail, name, price, sizes and an instant add button. Used by the floating card and the mobile sheet. */
export function ProductPanel({ slug, color, onAdded }: { slug: string; color: string; onAdded?: () => void }) {
  const product = products.find((p) => p.slug === slug);
  const { currency, add } = useStore();
  const firstInStock = product ? sizes.find((s) => product.stock[s] > 0) : undefined;
  const [size, setSize] = useState<Size | undefined>(product?.stock.M ? "M" : firstInStock);
  if (!product) return null;
  const thumb = renderFor(slug, color);

  return (
    <div className="flex gap-4">
      <div className="studio size-20 shrink-0 overflow-hidden">
        {thumb && <img src={thumb} alt="" width={80} height={100} className="size-full object-contain p-1" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{product.name}</p>
        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ink/70">{color} / {formatMoney(product.price[currency], currency)}</p>
        <div className="mt-2 flex gap-1" role="group" aria-label="Size">
          {sizes.map((s) => (
            <button key={s} disabled={product.stock[s] === 0} aria-pressed={s === size} onClick={() => setSize(s)} className="min-h-8 min-w-8 rounded-full border border-ink/30 px-2 text-[10px] font-semibold transition-colors disabled:line-through disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">{s}</button>
          ))}
        </div>
        <button
          disabled={!size}
          onClick={() => {
            if (!size) return;
            add({ productId: product.id, color, size, quantity: 1 });
            onAdded?.();
          }}
          className="mt-3 min-h-10 w-full bg-ink px-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper transition-opacity hover:opacity-80 disabled:opacity-40"
        >
          + Add
        </button>
      </div>
    </div>
  );
}
