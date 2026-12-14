import { useState } from "react";
import { useParams } from "react-router";
import { Garment } from "../components/Garment";
import { Empty, Stamp } from "../components/ui";
import { products, sizes } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Product, Size } from "../types";

function Details({ product }: { product: Product }) {
  const { currency, add, wishlist, toggleWish } = useStore();
  const [color, setColor] = useState(product.colors[0]!);
  const [size, setSize] = useState<Size | null>(null);
  const saved = wishlist.includes(product.id);
  const price = formatMoney(product.price[currency], currency);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    offers: { "@type": "Offer", price: product.price[currency] / 100, priceCurrency: currency },
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-2">
      <title>{`${product.name} | Kadees`}</title>
      <meta name="description" content={product.description} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <div className="self-start bg-cobalt p-8">
        <div style={{ viewTransitionName: "product" }}>
          <Garment category={product.category} color={color.hex} label={`${product.name}, ${color.name}`} className="aspect-square w-full" />
        </div>
      </div>
      <div className="flex flex-col items-start gap-5">
        <h1 className="text-4xl uppercase">{product.name}</h1>
        <p className="text-2xl">{price}</p>
        <Stamp>{size ? `${size} / ${product.material}` : product.material}</Stamp>
        <p>{product.description}</p>
        <fieldset>
          <legend className="mb-2 font-bold">Color: {color.name}</legend>
          <div className="flex gap-2">
            {product.colors.map((c) => (
              <button key={c.name} aria-label={c.name} aria-pressed={c === color} onClick={() => setColor(c)} style={{ background: c.hex }} className="size-11 border-2 border-ink aria-pressed:ring-4 aria-pressed:ring-cobalt" />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-bold">Size</legend>
          <div className="flex gap-2">
            {sizes.map((s) => (
              <button key={s} disabled={product.stock[s] === 0} aria-pressed={s === size} onClick={() => setSize(s)} className="size-11 border-2 border-ink font-bold disabled:line-through disabled:opacity-40 aria-pressed:bg-ink aria-pressed:text-paper">{s}</button>
            ))}
          </div>
        </fieldset>
        <p aria-live="polite" className="text-sm">{size ? `${product.stock[size]} in stock` : "Choose a size."}</p>
        <button className="btn w-full" disabled={!size} onClick={() => size && add({ productId: product.id, color: color.name, size, quantity: 1 })}>Add to bag</button>
        <button className="min-h-11 underline" aria-pressed={saved} onClick={() => toggleWish(product.id)}>{saved ? "Remove from saved" : "Save for later"}</button>
      </div>
    </div>
  );
}

export function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  return product ? <Details key={product.id} product={product} /> : <Empty stamp="Error / 404" title="We can't find that product." tone="bg-tomato" />;
}
