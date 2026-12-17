import { Link, useViewTransitionState } from "react-router";
import { sizes } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product } from "../types";
import { Photo } from "./Photo";

export function ProductCard({ product }: { product: Product }) {
  const currency = useStore((s) => s.currency);
  const add = useStore((s) => s.add);
  const to = `/product/${product.slug}`;
  const moving = useViewTransitionState(to);
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <article className="group">
      <div className="relative overflow-hidden">
        <Link to={to} viewTransition aria-label={product.name} className="block" style={{ viewTransitionName: moving ? "product" : undefined }}>
          <Photo product={product} sizes="(min-width: 1024px) 33vw, 50vw" className="w-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
        </Link>
        {soldOut && <span className="absolute left-3 top-3 bg-paper px-2 py-1 text-xs">Sold out</span>}
        <div role="group" aria-label={`Quick add ${product.name}`} className="absolute inset-x-0 bottom-0 flex translate-y-full gap-px bg-paper/95 p-2 opacity-0 transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
          {sizes.map((size) => (
            <button key={size} disabled={product.stock[size] === 0} onClick={() => add({ productId: product.id, color: product.colors[0]!.name, size, quantity: 1 })} className="min-h-11 flex-1 text-xs font-semibold tracking-widest transition-colors duration-150 hover:bg-ink hover:text-paper disabled:line-through disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink">
              {size}
            </button>
          ))}
        </div>
      </div>
      <Link to={to} viewTransition className="flex items-baseline justify-between gap-3 px-1 py-3 text-sm">
        <h3>{product.name}</h3>
        <p className="text-muted">{formatMoney(product.price[currency], currency)}</p>
      </Link>
    </article>
  );
}
