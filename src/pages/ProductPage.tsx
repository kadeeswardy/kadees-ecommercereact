import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router";
import { ProductViewer } from "../components/ProductViewer";
import { Carousel } from "../components/Carousel";
import { Magnetic } from "../components/Magnetic";
import { ProductCard } from "../components/ProductCard";
import { Empty, Stamp } from "../components/ui";
import { brand } from "../data/brand";
import { products, sizes } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";
import type { Color, Product, Size } from "../types";

function Details({ product }: { product: Product }) {
  const { currency, add, wishlist, toggleWish } = useStore();
  const [params, setParams] = useSearchParams();
  const color = product.colors.find((c) => c.name === params.get("color")) ?? product.colors[0]!;
  const setColor = (c: Color) => setParams((prev) => { prev.set("color", c.name); return prev; }, { replace: true });
  const [size, setSize] = useState<Size | null>(null);
  const [added, setAdded] = useState(false);
  const saved = wishlist.includes(product.id);
  const price = formatMoney(product.price[currency], currency);
  const more = products.filter((p) => p.id !== product.id && p.category !== product.category).concat(products.filter((p) => p.id !== product.id && p.category === product.category)).slice(0, 8);
  const label = added ? "Added to bag ✓" : size ? "Add to bag" : "Choose a size";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    offers: { "@type": "Offer", price: product.price[currency] / 100, priceCurrency: currency },
  };

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  const addToBag = () => {
    if (!size) return;
    add({ productId: product.id, color: color.name, size, quantity: 1 });
    setAdded(true);
  };

  return (
    <div className="pb-20 md:pb-0">
      <title>{`${product.name} | ${brand.name}`}</title>
      <meta name="description" content={product.description} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
        <div style={{ viewTransitionName: "product" }} className="self-start">
          <ProductViewer product={product} color={color} />
        </div>
        <div className="flex flex-col items-start gap-6 self-start px-4 py-8 md:sticky md:top-24 md:px-10">
          <Stamp>{size ? `${size} / ${product.material}` : product.material}</Stamp>
          <h1 className="text-5xl md:text-6xl">{product.name}</h1>
          <p className="text-2xl">{price}</p>
          <p>{product.description}</p>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Color: {color.name}</legend>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button key={c.name} aria-label={c.name} aria-pressed={c === color} onClick={() => setColor(c)} style={{ background: c.hex }} className="size-11 border border-line aria-pressed:ring-2 aria-pressed:ring-ink aria-pressed:ring-offset-2" />
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Size</legend>
            <div className="flex gap-2">
              {sizes.map((s) => (
                <button key={s} disabled={product.stock[s] === 0} aria-pressed={s === size} onClick={() => setSize(s)} className="size-12 border border-line text-sm font-semibold transition-colors duration-150 hover:border-ink disabled:line-through disabled:opacity-40 disabled:hover:border-line aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">{s}</button>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite" className="text-sm text-muted">{size ? `${product.stock[size]} in stock` : "Choose a size to continue."}</p>
          <Magnetic className="w-full max-md:hidden"><button className="btn w-full" disabled={!size} onClick={addToBag}>{label}</button></Magnetic>
          <button className="min-h-11 text-sm underline underline-offset-4" aria-pressed={saved} onClick={() => toggleWish(product.id)}>{saved ? "Remove from saved" : "Save for later"}</button>
          <p className="border-t border-line pt-4 text-sm text-muted">Pay with cash when your order arrives.</p>
        </div>
      </div>

      <section className="px-4 pt-20 md:px-10">
        <h2 className="mb-8 text-4xl md:text-5xl">More to wear</h2>
        <Carousel label="More to wear">
          {more.map((p) => <ProductCard key={p.id} product={p} />)}
        </Carousel>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-10 flex items-center gap-3 border-t border-line bg-paper p-3 md:hidden">
        <div className="flex-1 text-sm"><p className="font-semibold">{product.name}</p><p className="text-muted">{price}</p></div>
        <button className="btn" disabled={!size} onClick={addToBag}>{label}</button>
      </div>
    </div>
  );
}

export function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  return product ? <Details key={product.id} product={product} /> : <Empty stamp="Error / 404" title="We can't find that product." tone="bg-sale text-paper" />;
}
