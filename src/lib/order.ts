import { products, shippingFee } from "../data/products.js";
import type { CartLine, Currency } from "../types/index.js";

export function formatMoney(amount: number, currency: Currency) {
  return new Intl.NumberFormat("en-EG", { style: "currency", currency }).format(amount / 100);
}

export function findLine(line: CartLine) {
  const product = products.find((p) => p.id === line.productId);
  const color = product?.colors.find((c) => c.name === line.color);
  return product && color ? { product, color } : null;
}

export function priceOrder(lines: CartLine[], currency: Currency) {
  const priced = lines.map((line) => {
    const found = findLine(line);
    if (!found) throw new Error("A product in your bag is no longer available.");
    const stock = found.product.stock[line.size];
    const wanted = lines
      .filter((l) => l.productId === line.productId && l.size === line.size)
      .reduce((sum, l) => sum + l.quantity, 0);
    if (!Number.isInteger(line.quantity) || line.quantity < 1 || wanted > stock) {
      throw new Error(`Only ${stock} of ${found.product.name} (${line.size}) in stock.`);
    }
    return { ...line, name: found.product.name, unitPrice: found.product.price[currency] };
  });
  const subtotal = priced.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const shipping = priced.length ? shippingFee[currency] : 0;
  return { lines: priced, subtotal, shipping, total: subtotal + shipping };
}
