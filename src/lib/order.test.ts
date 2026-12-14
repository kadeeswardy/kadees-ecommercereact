import { beforeEach, describe, expect, it } from "vitest";
import { useStore } from "../store";
import type { CartLine } from "../types";
import { priceOrder } from "./order";

const tee: CartLine = { productId: "tee-01", color: "White", size: "M", quantity: 2 };

describe("priceOrder", () => {
  it("totals from the catalogue in each currency", () => {
    expect(priceOrder([tee], "EGP").total).toBe(76000);
    expect(priceOrder([tee], "USD").total).toBe(1600);
  });

  it("rejects unknown products and quantities above stock", () => {
    expect(() => priceOrder([{ ...tee, productId: "x" }], "EGP")).toThrow();
    expect(() => priceOrder([{ ...tee, quantity: 99 }], "EGP")).toThrow();
    expect(() => priceOrder([{ ...tee, quantity: 6 }, { ...tee, color: "Ink", quantity: 6 }], "EGP")).toThrow();
  });
});

describe("bag", () => {
  beforeEach(() => useStore.setState({ lines: [] }));

  it("keeps sizes separate and caps quantity at stock", () => {
    const { add } = useStore.getState();
    add(tee);
    add({ ...tee, size: "L" });
    add({ ...tee, quantity: 50 });
    expect(useStore.getState().lines.map((l) => l.quantity)).toEqual([10, 2]);
  });
});
