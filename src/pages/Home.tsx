import { motion } from "motion/react";
import { Link } from "react-router";
import { Photo } from "../components/Photo";
import { ProductCard } from "../components/ProductCard";
import { Reveal } from "../components/Reveal";
import { Ticker } from "../components/Ticker";
import { Stamp } from "../components/ui";
import { categories, products } from "../data/products";

const headline = ["Wear it.", "Wash it.", "Repeat."];
const tones = ["bg-cobalt text-white", "bg-tomato text-white", "bg-ink text-paper", "bg-tint text-ink"];

export function Home() {
  const hero = products.find((p) => p.id === "hoodie-01")!;
  const [lead, ...rest] = products;

  return (
    <>
      <title>Kadees | Everyday clothing</title>
      <meta name="description" content="Tees, shirts, hoodies and trousers for every day." />

      <section className="overflow-hidden bg-cobalt text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-[1.2fr_1fr] lg:py-16">
          <motion.div
            className="relative mx-auto w-4/5 max-w-sm lg:order-2"
            initial={{ opacity: 0, rotate: 8, y: 40 }}
            animate={{ opacity: 1, rotate: 3, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Link to={`/product/${hero.slug}`} viewTransition className="block bg-paper p-3">
              <Photo product={hero} sizes="(min-width: 1024px) 380px, 75vw" eager className="w-full" />
            </Link>
            <div className="absolute -bottom-3 -left-3 -rotate-6 scale-125"><Stamp>{hero.material}</Stamp></div>
          </motion.div>
          <div>
            <h1 className="text-6xl uppercase leading-[0.9] sm:text-8xl">
              {headline.map((line, i) => (
                <motion.span key={line} className="block" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: i * 0.15 }}>
                  {line}
                </motion.span>
              ))}
            </h1>
            <p className="my-6 max-w-sm text-lg">Simple pieces you won't have to think about.</p>
            <Link to="/shop" className="inline-flex min-h-12 items-center bg-paper px-8 font-bold text-ink transition-transform duration-200 hover:-rotate-2 hover:scale-105">Shop all</Link>
          </div>
        </div>
      </section>

      <Ticker />

      <nav aria-label="Categories" className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-2 px-4 lg:grid-cols-4">
        {categories.map((category, i) => (
          <Reveal key={category} delay={i * 0.08}>
            <Link to={`/shop?category=${category}`} viewTransition className={`group flex h-36 items-end justify-between gap-2 p-3 sm:p-4 ${tones[i]}`}>
              <span className="font-display text-xl font-bold uppercase sm:text-2xl">{category}</span>
              <span aria-hidden className="text-3xl transition-transform duration-200 group-hover:translate-x-2">→</span>
            </Link>
          </Reveal>
        ))}
      </nav>

      <section className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="mb-8 text-5xl uppercase sm:text-7xl">The line-up</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-3 lg:gap-x-5">
          <Reveal className="col-span-2 lg:row-span-2">
            <ProductCard product={lead!} tone="bg-tomato" large />
          </Reveal>
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.1} className={i === rest.length - 1 ? "col-span-2 lg:col-span-1" : ""}>
              <ProductCard product={p} tone={i % 2 ? "bg-ink" : "bg-cobalt"} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
