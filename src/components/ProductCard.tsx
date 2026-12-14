import { Link, useViewTransitionState } from "react-router";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product } from "../types";
import { Garment } from "./Garment";
import { Stamp } from "./ui";

export function ProductCard({ product }: { product: Product }) {
  const currency = useStore((s) => s.currency);
  const to = `/product/${product.slug}`;
  const moving = useViewTransitionState(to);
  const color = product.colors[0]!;
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <Link to={to} viewTransition className="group block">
      <div className="relative bg-tint p-4 transition-colors duration-200 group-hover:bg-cobalt">
        <div style={{ viewTransitionName: moving ? "product" : undefined }}>
          <Garment category={product.category} color={color.hex} label={`${product.name}, ${color.name}`} className="aspect-square w-full" />
        </div>
        <div className="absolute bottom-2 right-2"><Stamp>{soldOut ? "Sold out" : product.material}</Stamp></div>
      </div>
      <h3 className="mt-3 leading-tight">{product.name}</h3>
      <p className="text-sm">{formatMoney(product.price[currency], currency)}</p>
    </Link>
  );
}
