import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import { Carousel } from "../components/Carousel";
import { Lookbook } from "../components/Lookbook";
import { Magnetic } from "../components/Magnetic";
import { ProductImage } from "../components/ProductImage";
import { BentoTile, ProductCard } from "../components/ProductCard";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { ScrollText } from "../components/ScrollText";
import { brand } from "../data/brand";
import { categories, products } from "../data/products";
import { photoFor } from "../lib/media";

const headline = ["Easy", "clothes", "for", "hot", "days."];
const hero = products.find((p) => p.slug === "pullover-hoodie")!;
const heroPhoto = photoFor(hero.slug, hero.colors[0]!.name, "front");
const cover = (category: string) => products.find((p) => p.category === category)!;

/** Cell shapes for the first eight products. Four columns on large screens, two on small. */
const bento = [
  "col-span-2 row-span-2",
  "",
  "",
  "col-span-2",
  "row-span-2",
  "",
  "col-span-2 row-span-2",
  "",
];

export function Home() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-18%"]);
  const featured = products.slice(0, 8);

  return (
    <>
      <title>{`${brand.name} | ${brand.tagline}`}</title>
      <meta name="description" content="Tees, shirts, hoodies and trousers for every day." />

      <section ref={ref} className="relative -mt-px h-[calc(100svh-5.5rem)] min-h-[34rem] overflow-hidden bg-sea text-paper">
        {heroPhoto && (
          <motion.img style={{ y, scale: 1.15 }} src={heroPhoto} alt="A man in a gray hoodie standing outside" width={900} height={1125} fetchPriority="high" className="absolute inset-0 size-full object-cover object-[50%_28%]" />
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/25" />
        <motion.div style={{ y: textY }} className="relative flex h-full flex-col justify-end gap-8 px-4 pb-10 md:px-10 md:pb-14">
          <h1 className="max-w-5xl text-[clamp(3.6rem,12vw,11rem)] font-bold leading-[0.86] tracking-tighter">
            {headline.map((word, i) => (
              <span key={i} className="mr-[0.18em] inline-block overflow-hidden align-bottom">
                <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>
              </span>
            ))}
          </h1>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Magnetic>
              <Link to="/shop" viewTransition className="group inline-flex min-h-14 items-center gap-3 bg-paper px-9 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors duration-200 hover:bg-sand">
                Explore collection <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
            <p className="max-w-56 text-sm text-paper/85">Tees, shirts, hoodies and trousers.</p>
          </div>
        </motion.div>
      </section>

      <section className="px-4 py-28 md:px-10">
        <ScrollText text="Simple cuts. Easy colors. Made to be worn on repeat." className="mx-auto max-w-5xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-7xl" />
      </section>

      <section className="px-4 md:px-10">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-5xl md:text-7xl">The collection</h2>
          <Link to="/shop" viewTransition className="py-2 text-sm underline underline-offset-4">View all</Link>
        </div>
        <Stagger className="grid auto-rows-[46vw] grid-flow-dense grid-cols-2 gap-2 md:gap-3 lg:auto-rows-[19rem] lg:grid-cols-4">
          {featured.map((p, i) => (
            <StaggerItem key={p.id} className={`min-h-0 ${bento[i]}`}>
              <BentoTile product={p} eager={i === 0} className="size-full" />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Lookbook />

      <section className="mt-28 px-4 md:px-10">
        <Reveal className="mb-8"><h2 className="text-5xl md:text-7xl">More to wear</h2></Reveal>
        <Carousel label="More to wear">
          {products.slice().reverse().map((p) => <ProductCard key={p.id} product={p} />)}
        </Carousel>
      </section>

      <nav aria-label="Categories" className="mx-auto mt-28 max-w-5xl px-4">
        <ul className="divide-y divide-line border-y border-line">
          {categories.map((category) => (
            <li key={category}>
              <Link to={`/shop?category=${category}`} viewTransition className="group relative flex items-center justify-between py-7 font-display text-5xl font-semibold capitalize tracking-tight md:text-8xl">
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
