import type { CartLine, Currency, Customer, Order } from "../types";
import { priceOrder } from "./order";

interface Request {
  currency: Currency;
  customer: Customer;
  lines: CartLine[];
}

/** Uses the server when VITE_ORDERS_API is "true", otherwise keeps a demo order in this browser. */
export async function placeOrder(request: Request): Promise<Order> {
  if (import.meta.env.VITE_ORDERS_API !== "true") {
    return { ...request, ...priceOrder(request.lines, request.currency), id: crypto.randomUUID(), status: "new", createdAt: new Date().toISOString() };
  }
  const response = await fetch("/api/create-order", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw new Error("We couldn't place your order. Please try again.");
  return (await response.json()) as Order;
}
