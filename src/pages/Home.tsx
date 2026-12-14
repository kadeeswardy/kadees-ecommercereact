import { Link } from "react-router";
import { Garment } from "../components/Garment";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";

export function Home() {
  const hero = products.find((p) => p.id === "hoodie-01")!;
  return (
    <>
      <title>Kadees | Everyday clothing</title>
      <meta name="description" content="Tees, shirts, hoodies and trousers for every day." />
      <section className="mx-auto grid max-w-6xl lg:grid-cols-2">
        <Link to={`/product/${hero.slug}`} viewTransition className="bg-cobalt p-8 lg:order-2">
          <Garment category={hero.category} color={hero.colors[1]!.hex} label={hero.name} className="mx-auto h-64 lg:h-[28rem]" />
        </Link>
        <div className="flex flex-col items-start justify-center gap-5 px-4 py-10">
          <h1 className="text-5xl uppercase leading-none md:text-7xl">Wear it.<br />Wash it.<br />Repeat.</h1>
          <p className="max-w-sm text-lg">Simple pieces in solid colors.</p>
          <Link to="/shop" className="btn">Shop all</Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <h2 className="mb-6 border-b-2 border-ink pb-2 text-3xl uppercase">The line-up</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-3 lg:gap-x-6">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
