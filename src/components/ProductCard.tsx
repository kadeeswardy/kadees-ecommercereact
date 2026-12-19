import { useState } from "react";
import { Link, useViewTransitionState } from "react-router";
import { sizes } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product } from "../types";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product, color: wanted }: { product: Product; color?: string }) {
  const currency = useStore((s) => s.currency);
  const add = useStore((s) => s.add);
  const [picked, setPicked] = useState<string | null>(null);
  const color = picked ?? product.colors.find((c) => c.name === wanted)?.name ?? product.colors[0]!.name;
  const to = `/product/${product.slug}?color=${encodeURIComponent(color)}`;
  const moving = useViewTransitionState(`/product/${product.slug}`);
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <article className="group">
      <div className="relative overflow-hidden">
        <Link to={to} viewTransition aria-label={`${product.name}, ${color}`} className="relative block" style={{ viewTransitionName: moving ? "product" : undefined }}>
          <ProductImage product={product} color={color} />
          <ProductImage product={product} color={color} view="back" className="!absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:hidden" />
        </Link>
        {soldOut && <span className="absolute left-3 top-3 bg-paper px-2 py-1 text-xs">Sold out</span>}
        <div role="group" aria-label={`Quick add ${product.name}`} className="absolute inset-x-0 bottom-0 flex translate-y-full gap-px bg-paper/95 p-2 opacity-0 transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
          {sizes.map((size) => (
            <button key={size} disabled={product.stock[size] === 0} onClick={() => add({ productId: product.id, color, size, quantity: 1 })} className="min-h-11 flex-1 text-xs font-semibold tracking-widest transition-colors duration-150 hover:bg-ink hover:text-paper disabled:line-through disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink">
              {size}
            </button>
          ))}
        </div>
      </div>
      <div className="px-1 pt-3">
        <Link to={to} viewTransition className="flex items-baseline justify-between gap-3 text-sm">
          <h3>{product.name}</h3>
          <p className="text-muted">{formatMoney(product.price[currency], currency)}</p>
        </Link>
        <div role="group" aria-label={`${product.name} colors`} className="mt-2 flex items-center">
          {product.colors.map((c) => (
            <button key={c.name} aria-label={c.name} aria-pressed={c.name === color} onClick={() => setPicked(c.name)} className="group/swatch flex size-8 items-center justify-center">
              <span style={{ background: c.hex }} className="size-4 rounded-full border border-line transition-transform duration-150 group-hover/swatch:scale-125 group-aria-pressed/swatch:ring-2 group-aria-pressed/swatch:ring-ink group-aria-pressed/swatch:ring-offset-2" />
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
