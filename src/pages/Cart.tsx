import { brand } from "../data/brand";
import { Link } from "react-router";
import { BagLines } from "../components/BagLines";
import { Empty } from "../components/ui";
import { formatMoney, priceOrder } from "../lib/order";
import { useStore } from "../store";
import type { CartLine, Currency } from "../types";

export function Summary({ lines, currency }: { lines: CartLine[]; currency: Currency }) {
  try {
    const totals = priceOrder(lines, currency);
    return (
      <dl className="grid grid-cols-2 gap-2 bg-soft p-5 [&>dd]:text-right">
        <dt>Subtotal</dt><dd>{formatMoney(totals.subtotal, currency)}</dd>
        <dt>Delivery</dt><dd>{formatMoney(totals.shipping, currency)}</dd>
        <dt className="font-bold">Total</dt><dd className="font-bold">{formatMoney(totals.total, currency)}</dd>
      </dl>
    );
  } catch (error) {
    return <p role="alert" className="bg-sale p-4 text-white">{(error as Error).message}</p>;
  }
}

export function Cart() {
  const { lines, currency } = useStore();
  if (!lines.length) return <Empty stamp="Bag / 0 items" title="Your bag is empty." />;
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <title>{`Bag | ${brand.name}`}</title>
      <h1 className="text-4xl">Your bag</h1>
      <BagLines />
      <Summary lines={lines} currency={currency} />
      <Link to="/checkout" className="btn mt-4 w-full">Checkout</Link>
    </div>
  );
}
