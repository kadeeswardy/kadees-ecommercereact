import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { lazy, Suspense, useRef } from "react";
import { Link } from "react-router";
import { ProductImage } from "../components/ProductImage";
import { ProductCard } from "../components/ProductCard";
import { Reveal } from "../components/Reveal";
import { ScrollText } from "../components/ScrollText";
import { brand } from "../data/brand";
import { categories, products } from "../data/products";

const Scene = lazy(() => import("../3d/Scene"));
const heroControl = { target: { current: 0 }, spin: { current: true } };

const headline = ["Easy", "clothes", "for", "hot", "days."];
const hero = products.find((p) => p.id === "hoodie-01")!;
const cover = (category: string) => products.find((p) => p.category === category)!;

export function Home() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "14%"]);

  return (
    <>
      <title>{`${brand.name} | ${brand.tagline}`}</title>
      <meta name="description" content="Tees, shirts, hoodies and trousers for every day." />

      <section ref={ref} className="grid lg:min-h-[44rem] lg:grid-cols-2">
        <Link to={`/product/${hero.slug}`} viewTransition className="relative block h-[62svh] overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#f7f3ec,#e4dac8)] lg:h-auto lg:order-2">
          <motion.div style={{ y }} className="absolute inset-0">
            <ProductImage product={hero} color="Stone" eager className="absolute inset-0 !aspect-auto" />
            <Suspense fallback={null}>
              <Scene kind={hero.kind} color={hero.colors[0]!.hex} options={hero.options} control={heroControl} instant={Boolean(reduced)} onView={() => undefined} onReady={() => undefined} />
            </Suspense>
          </motion.div>
        </Link>
        <div className="flex flex-col justify-end gap-8 bg-sea px-4 py-10 text-paper md:px-10 lg:py-16">
          <h1 className="text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.9]">
            {headline.map((word, i) => (
              <span key={i} className="mr-[0.2em] inline-block overflow-hidden align-bottom">
                <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>
              </span>
            ))}
          </h1>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/shop" viewTransition className="group inline-flex min-h-12 items-center gap-3 bg-paper px-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-200 hover:bg-soft">
              Shop the collection <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
            <p className="max-w-52 text-sm text-paper/80">Tees, shirts, hoodies and trousers.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-24 md:px-10">
        <ScrollText text="Simple cuts. Easy colors. Made to be worn on repeat." className="mx-auto max-w-5xl font-display text-4xl font-medium leading-[1.1] tracking-tight md:text-7xl" />
      </section>

      <section className="px-4 md:px-10">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-4xl md:text-6xl">The collection</h2>
          <Link to="/shop" viewTransition className="py-2 text-sm underline underline-offset-4">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-3 lg:gap-x-6">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08} className={i % 3 === 1 ? "lg:mt-16" : ""}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <nav aria-label="Categories" className="mx-auto mt-28 max-w-5xl px-4">
        <ul className="divide-y divide-line border-y border-line">
          {categories.map((category) => (
            <li key={category}>
              <Link to={`/shop?category=${category}`} viewTransition className="group relative flex items-center justify-between py-7 font-display text-4xl font-medium capitalize md:text-7xl">
                <span className="transition-transform duration-300 group-hover:translate-x-4 motion-reduce:transform-none">{category}</span>
                <span className="hidden w-24 translate-x-6 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
                  <ProductImage product={cover(category)} color={cover(category).colors[0]!.name} className="w-full" />
                </span>
                <span aria-hidden className="text-3xl md:hidden">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
