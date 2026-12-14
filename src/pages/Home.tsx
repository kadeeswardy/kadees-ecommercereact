import { Link } from "react-router";
import { Photo } from "../components/Photo";
import { ProductCard } from "../components/ProductCard";
import { Reveal } from "../components/Reveal";
import { categories, products } from "../data/products";

const find = (id: string) => products.find((p) => p.id === id)!;
const covers = [
  { product: find("shirt-01"), label: "Layers", to: "/shop?category=shirts" },
  { product: find("hoodie-01"), label: "Hoodies", to: "/shop?category=hoodies" },
];

export function Home() {
  return (
    <>
      <title>Kadees | Everyday clothing</title>
      <meta name="description" content="Tees, shirts, hoodies and trousers for every day." />

      <section className="relative grid h-[80svh] min-h-[32rem] md:grid-cols-2">
        {covers.map(({ product, label, to }, i) => (
          <Link key={to} to={to} viewTransition className={`group relative overflow-hidden ${i ? "hidden md:block" : ""}`}>
            <Photo product={product} sizes="(min-width: 768px) 50vw, 100vw" eager className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <span className="absolute bottom-4 right-4 hidden text-xs font-semibold uppercase tracking-[0.18em] text-white md:block">{label}</span>
          </Link>
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-12 text-white md:px-10">
          <Reveal>
            <h1 className="text-5xl md:text-7xl">Everyday, made simple.</h1>
            <Link to="/shop" viewTransition className="pointer-events-auto mt-6 inline-flex min-h-12 items-center bg-white px-10 text-xs font-semibold uppercase tracking-[0.18em] text-black">Shop the collection</Link>
          </Reveal>
        </div>
      </section>

      <section className="pt-16">
        <div className="flex items-end justify-between px-4 pb-6 md:px-10">
          <h2 className="text-3xl md:text-4xl">New in</h2>
          <Link to="/shop" viewTransition className="py-2 text-sm underline underline-offset-4">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-px gap-y-6 lg:grid-cols-4">
          {products.slice(0, 4).map((p, i) => <Reveal key={p.id} delay={i * 0.06}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <nav aria-label="Categories" className="mx-auto max-w-4xl px-4 py-20">
        <ul className="divide-y divide-line border-y border-line">
          {categories.map((category) => (
            <li key={category}>
              <Link to={`/shop?category=${category}`} viewTransition className="group flex items-center justify-between py-6 text-3xl font-light capitalize md:text-5xl">
                <span className="transition-transform duration-200 group-hover:translate-x-3">{category}</span>
                <span aria-hidden className="text-2xl">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
