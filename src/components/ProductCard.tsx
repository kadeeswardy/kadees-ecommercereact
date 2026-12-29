import { useEffect, useState } from "react";
import { Link, useViewTransitionState } from "react-router";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product } from "../types";
import { DualImage } from "./DualImage";

export function QuickViewButton({ product, className = "" }: { product: Product; className?: string }) {
  const setQuickView = useStore((s) => s.setQuickView);
  return (
    <button onClick={() => setQuickView(product.id)} aria-label={`Quick view ${product.name}`} className={`glass flex min-h-11 items-center justify-center rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 hover:bg-ink hover:text-paper ${className}`}>
      <span className="md:hidden" aria-hidden>+</span>
      <span className="max-md:hidden">Quick view</span>
    </button>
  );
}

export function Swatches({ product, color, onPick, label }: { product: Product; color: string; onPick: (name: string) => void; label?: string }) {
  return (
    <div role="group" aria-label={label ?? `${product.name} colors`} className="flex items-center">
      {product.colors.map((c) => (
        <button key={c.name} aria-label={c.name} aria-pressed={c.name === color} onClick={() => onPick(c.name)} className="group/swatch flex size-8 items-center justify-center">
          <span style={{ background: c.hex }} className="size-4 rounded-full border border-line transition-transform duration-150 group-hover/swatch:scale-125 group-aria-pressed/swatch:ring-2 group-aria-pressed/swatch:ring-ink group-aria-pressed/swatch:ring-offset-2" />
        </button>
      ))}
    </div>
  );
}

export function ProductCard({ product, color: wanted }: { product: Product; color?: string }) {
  const currency = useStore((s) => s.currency);
  const [picked, setPicked] = useState<string | null>(null);
  useEffect(() => setPicked(null), [wanted]);
  const color = picked ?? product.colors.find((c) => c.name === wanted)?.name ?? product.colors[0]!.name;
  const to = `/product/${product.slug}?color=${encodeURIComponent(color)}`;
  const moving = useViewTransitionState(`/product/${product.slug}`);
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <article className="group/media">
      <div className="relative">
        <Link to={to} viewTransition aria-label={`${product.name}, ${color}`} className="block" style={{ viewTransitionName: moving ? "product" : undefined }}>
          <DualImage product={product} color={color} className="aspect-[4/5]" />
        </Link>
        {soldOut && <span className="absolute left-3 top-3 bg-paper px-2 py-1 text-xs">Sold out</span>}
        <QuickViewButton product={product} className="absolute bottom-3 right-3 max-md:size-11 max-md:px-0 md:translate-y-2 md:opacity-0 md:transition md:duration-300 md:group-hover/media:translate-y-0 md:group-hover/media:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100" />
      </div>
      <div className="px-1 pt-3">
        <Link to={to} viewTransition className="flex items-baseline justify-between gap-3 text-sm">
          <h3>{product.name}</h3>
          <p className="text-muted">{formatMoney(product.price[currency], currency)}</p>
        </Link>
        <Swatches product={product} color={color} onPick={setPicked} />
      </div>
    </article>
  );
}

/** A tile that fills its grid cell. Used by the bento grid. */
export function BentoTile({ product, className = "", eager = false }: { product: Product; className?: string; eager?: boolean }) {
  const currency = useStore((s) => s.currency);
  const color = product.colors[0]!.name;
  const to = `/product/${product.slug}?color=${encodeURIComponent(color)}`;

  return (
    <article className={`group/media relative min-h-0 ${className}`}>
      <Link to={to} viewTransition aria-label={`${product.name}, ${formatMoney(product.price[currency], currency)}`} className="absolute inset-0 block">
        <DualImage product={product} color={color} eager={eager} className="size-full" />
      </Link>
      <div className="glass pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-4.5rem)] px-3 py-2 text-sm">
        <h3 className="line-clamp-2 leading-tight">{product.name}</h3>
        <p className="text-xs text-muted">{formatMoney(product.price[currency], currency)}</p>
      </div>
      <QuickViewButton product={product} className="absolute bottom-3 right-3 max-md:size-11 max-md:px-0 md:translate-y-2 md:opacity-0 md:transition md:duration-300 md:group-hover/media:translate-y-0 md:group-hover/media:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100" />
    </article>
  );
}
