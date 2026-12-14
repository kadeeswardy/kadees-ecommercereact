import { Link, useViewTransitionState } from "react-router";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product } from "../types";
import { Photo } from "./Photo";
import { Stamp } from "./ui";

export function ProductCard({ product }: { product: Product }) {
  const currency = useStore((s) => s.currency);
  const to = `/product/${product.slug}`;
  const moving = useViewTransitionState(to);
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <Link to={to} viewTransition className="group block">
      <div className="relative bg-tint p-2 transition-colors duration-200 group-hover:bg-cobalt">
        <div style={{ viewTransitionName: moving ? "product" : undefined }}>
          <Photo product={product} sizes="(min-width: 1024px) 340px, 45vw" className="w-full" />
        </div>
        <div className="absolute bottom-2 right-2"><Stamp>{soldOut ? "Sold out" : product.material}</Stamp></div>
      </div>
      <h3 className="mt-3 leading-tight">{product.name}</h3>
      <p className="text-sm">{formatMoney(product.price[currency], currency)}</p>
    </Link>
  );
}
