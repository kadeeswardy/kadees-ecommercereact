import { Link, useViewTransitionState } from "react-router";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product } from "../types";
import { Photo } from "./Photo";
import { Stamp } from "./ui";

interface Props {
  product: Product;
  tone?: string;
  large?: boolean;
}

export function ProductCard({ product, tone = "bg-tint", large = false }: Props) {
  const currency = useStore((s) => s.currency);
  const to = `/product/${product.slug}`;
  const moving = useViewTransitionState(to);
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <Link to={to} viewTransition className="group block">
      <div className={`relative p-3 ${tone}`}>
        <div className="overflow-hidden" style={{ viewTransitionName: moving ? "product" : undefined }}>
          <Photo product={product} sizes={large ? "(min-width: 1024px) 560px, 90vw" : "(min-width: 1024px) 270px, 45vw"} className="w-full transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none" />
        </div>
        <div className="absolute bottom-1 right-1 transition-transform duration-200 group-hover:-rotate-6"><Stamp>{soldOut ? "Sold out" : product.material}</Stamp></div>
      </div>
      <h3 className={`mt-3 leading-tight ${large ? "text-3xl uppercase" : ""}`}>{product.name}</h3>
      <p className="text-sm">{formatMoney(product.price[currency], currency)}</p>
    </Link>
  );
}
