import { Link, useViewTransitionState } from "react-router";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product } from "../types";
import { Photo } from "./Photo";

export function ProductCard({ product }: { product: Product }) {
  const currency = useStore((s) => s.currency);
  const to = `/product/${product.slug}`;
  const moving = useViewTransitionState(to);
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <Link to={to} viewTransition className="group block">
      <div className="relative overflow-hidden" style={{ viewTransitionName: moving ? "product" : undefined }}>
        <Photo product={product} sizes="(min-width: 1024px) 25vw, 50vw" className="w-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none" />
        {soldOut && <span className="absolute left-2 top-2 bg-paper px-2 py-1 text-xs">Sold out</span>}
      </div>
      <div className="px-2 py-3 text-sm">
        <h3>{product.name}</h3>
        <p className="text-muted">{formatMoney(product.price[currency], currency)}</p>
      </div>
    </Link>
  );
}
