import { brand } from "../data/brand";
import { ProductCard } from "../components/ProductCard";
import { Empty, Stamp } from "../components/ui";
import { products } from "../data/products";
import { formatMoney } from "../lib/order";
import { useStore } from "../store";

export function Wishlist() {
  const wishlist = useStore((s) => s.wishlist);
  const saved = products.filter((p) => wishlist.includes(p.id));
  if (!saved.length) return <Empty stamp="Saved / 0" title="Nothing saved yet." />;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <title>{`Saved | ${brand.name}`}</title>
      <h1 className="mb-6 text-4xl">Saved</h1>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">{saved.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div>
  );
}

export function Orders() {
  const orders = useStore((s) => s.orders);
  if (!orders.length) return <Empty stamp="Orders / 0" title="No orders yet." />;
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <title>{`Orders | ${brand.name}`}</title>
      <h1 className="mb-6 text-4xl">Your orders</h1>
      {orders.map((o) => (
        <article key={o.id} className="mb-4 bg-soft p-5">
          <Stamp>{o.status}</Stamp>
          <h2 className="my-2">Order {o.id.slice(0, 8)}</h2>
          <ul>{o.lines.map((l) => <li key={`${l.productId}${l.color}${l.size}`}>{l.quantity} × {l.name} ({l.color}, {l.size})</li>)}</ul>
          <p className="mt-2 font-bold">{formatMoney(o.total, o.currency)}</p>
        </article>
      ))}
    </div>
  );
}
