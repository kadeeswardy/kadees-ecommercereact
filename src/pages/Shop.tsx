import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useSearchParams } from "react-router";
import { ProductCard } from "../components/ProductCard";
import { brand } from "../data/brand";
import { categories, products, sizes } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";

const allColors = [...new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()];
const pill = "min-h-11 border border-ink/25 px-4 text-sm capitalize transition-colors duration-150 hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper";

export function Shop() {
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const currency = useStore((s) => s.currency);
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const size = params.get("size") ?? "";
  const color = params.get("color") ?? "";
  const sort = params.get("sort") ?? "";

  const prices = products.map((p) => p.price[currency]);
  const step = currency === "EGP" ? 5000 : 100;
  const top = Math.ceil(Math.max(...prices) / step) * step;
  const bottom = Math.floor(Math.min(...prices) / step) * step;
  const [maxCurrency, maxRaw] = (params.get("max") ?? "").split(":");
  const max = maxCurrency === currency && Number(maxRaw) ? Math.min(Number(maxRaw), top) : top;

  const update = (key: string, value: string) =>
    setParams((prev) => {
      if (value) prev.set(key, value);
      else prev.delete(key);
      return prev;
    }, { replace: true });
  const toggle = (key: string, current: string, value: string) => update(key, current === value ? "" : value);

  const list = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!size || p.stock[size as keyof typeof p.stock] > 0) &&
      (!color || p.colors.some((c) => c.name === color)) &&
      p.price[currency] <= max &&
      [p.name, p.category, p.material].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (sort) list.sort((a, b) => (a.price[currency] - b.price[currency]) * (sort === "low" ? 1 : -1));
  const filtered = Boolean(category || size || color || query || max < top);

  return (
    <div className="pb-8 pt-10">
      <title>{`Shop | ${brand.name}`}</title>
      <div className="mb-8 flex items-end justify-between gap-4 px-4 md:px-10">
        <h1 className="text-[clamp(3rem,9vw,8rem)] leading-[0.9]">Shop</h1>
        <p aria-live="polite" className="pb-3 text-sm text-muted">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>
      </div>

      <button aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)} className="mx-4 mb-3 min-h-11 border border-ink px-5 text-xs font-semibold uppercase tracking-[0.16em] lg:hidden">
        {showFilters ? "Hide filters" : `Filters${filtered ? " (on)" : ""}`}
      </button>
      <div className={`glass mx-4 mb-10 gap-5 p-4 md:mx-10 lg:grid lg:grid-cols-[auto_auto_auto_1fr] lg:items-end lg:gap-8 ${showFilters ? "grid" : "hidden"}`}>
        <fieldset>
          <legend className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Category</legend>
          <div className="flex flex-wrap gap-1.5">
            <button aria-pressed={!category} onClick={() => update("category", "")} className={pill}>All</button>
            {categories.map((c) => <button key={c} aria-pressed={c === category} onClick={() => toggle("category", category, c)} className={pill}>{c}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Size</legend>
          <div className="flex gap-1.5">
            {sizes.map((s) => <button key={s} aria-pressed={s === size} onClick={() => toggle("size", size, s)} className={`${pill} min-w-12 !px-0 uppercase`}>{s}</button>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Color{color && `: ${color}`}</legend>
          <div className="flex flex-wrap">
            {allColors.map((c) => (
              <button key={c.name} aria-label={c.name} aria-pressed={c.name === color} onClick={() => toggle("color", color, c.name)} className="group/swatch flex size-10 items-center justify-center">
                <span style={{ background: c.hex }} className="size-5 rounded-full border border-line transition-transform duration-150 group-hover/swatch:scale-110 group-aria-pressed/swatch:ring-2 group-aria-pressed/swatch:ring-ink group-aria-pressed/swatch:ring-offset-2" />
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 lg:justify-self-end">
          <label className="block lg:w-64">
            <span className="mb-2 flex justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-muted"><span>Up to</span><span className="text-ink">{formatMoney(max, currency)}</span></span>
            <input type="range" min={bottom} max={top} step={step} value={max} onChange={(e) => update("max", Number(e.target.value) >= top ? "" : `${currency}:${e.target.value}`)} className="h-11 w-full accent-ink" />
          </label>
          <div className="flex min-w-48 items-end gap-3">
            <label className="flex-1">
              <span className="sr-only">Sort</span>
              <select className="field" value={sort} onChange={(e) => update("sort", e.target.value)}>
                <option value="">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
            {filtered && <button onClick={() => setParams({})} className="min-h-11 whitespace-nowrap text-sm underline underline-offset-4">Clear</button>}
          </div>
        </div>
      </div>

      {list.length ? (
        <motion.div layout className="grid grid-cols-2 gap-x-3 gap-y-10 px-4 md:px-10 lg:grid-cols-4 lg:gap-x-6">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
                <ProductCard product={p} color={color} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mx-4 bg-soft p-8 md:mx-10">
          <p className="mb-4">Nothing matches those filters.</p>
          <button className="btn" onClick={() => setParams({})}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
