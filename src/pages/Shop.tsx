import { useSearchParams } from "react-router";
import { ProductCard } from "../components/ProductCard";
import { categories, products } from "../data/products";
import { useStore } from "../store";

export function Shop() {
  const [params, setParams] = useSearchParams();
  const currency = useStore((s) => s.currency);
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "";

  const update = (key: string, value: string) =>
    setParams((prev) => {
      if (value) prev.set(key, value);
      else prev.delete(key);
      return prev;
    }, { replace: true });

  const list = products.filter(
    (p) => (!category || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (sort) list.sort((a, b) => (a.price[currency] - b.price[currency]) * (sort === "low" ? 1 : -1));

  return (
    <div className="py-8">
      <title>Shop | Kadees</title>
      <h1 className="mb-6 px-4 text-4xl md:px-10">Shop</h1>
      <div className="mb-8 grid gap-3 px-4 sm:grid-cols-3 md:px-10">
        <input className="field" type="search" aria-label="Search products" placeholder="Search" value={query} onChange={(e) => update("q", e.target.value)} />
        <select className="field capitalize" aria-label="Category" value={category} onChange={(e) => update("category", e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="field" aria-label="Sort" value={sort} onChange={(e) => update("sort", e.target.value)}>
          <option value="">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {list.length ? (
        <div className="grid grid-cols-2 gap-x-px gap-y-6 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="bg-soft p-8">
          <p className="mb-4">Nothing matches that search.</p>
          <button className="btn" onClick={() => setParams({})}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
