// DEMO CATALOGUE: names, prices, materials and stock are samples. Replace before launch.
import type { Color, Product } from "../types/index.js";

const ink: Color = { name: "Ink", hex: "#2a2a2e" };
const white: Color = { name: "White", hex: "#ffffff" };
const tomato: Color = { name: "Tomato", hex: "#c73520" };
const sand: Color = { name: "Sand", hex: "#d8c3a0" };
const olive: Color = { name: "Olive", hex: "#66703f" };

const price = (egp: number, usd: number) => ({ EGP: egp * 100, USD: usd * 100 });

export const products: Product[] = [
  { id: "tee-01", slug: "everyday-tee", name: "Everyday Tee", category: "tees", material: "Cotton", description: "A crew-neck tee with a regular fit.", price: price(350, 7), colors: [white, ink, tomato], stock: { S: 6, M: 10, L: 8, XL: 3 } },
  { id: "tee-02", slug: "heavy-tee", name: "Heavy Tee", category: "tees", material: "Cotton", description: "A thicker tee with a boxy fit.", price: price(450, 9), colors: [sand, ink], stock: { S: 0, M: 4, L: 5, XL: 2 } },
  { id: "shirt-01", slug: "overshirt", name: "Overshirt", category: "shirts", material: "Cotton twill", description: "Button-up layer with one chest pocket.", price: price(850, 17), colors: [olive, sand], stock: { S: 3, M: 5, L: 4, XL: 0 } },
  { id: "shirt-02", slug: "weekend-shirt", name: "Weekend Shirt", category: "shirts", material: "Linen blend", description: "A light shirt for warm days.", price: price(700, 14), colors: [white, sand], stock: { S: 4, M: 4, L: 4, XL: 4 } },
  { id: "hoodie-01", slug: "pullover-hoodie", name: "Pullover Hoodie", category: "hoodies", material: "Cotton fleece", description: "Pullover with a front pocket.", price: price(950, 19), colors: [ink, tomato, olive], stock: { S: 2, M: 7, L: 7, XL: 3 } },
  { id: "trouser-01", slug: "straight-trousers", name: "Straight Trousers", category: "trousers", material: "Cotton twill", description: "Straight leg with side pockets.", price: price(800, 16), colors: [ink, sand, olive], stock: { S: 5, M: 6, L: 5, XL: 2 } },
];

export const shippingFee = price(60, 2);
export const sizes = ["S", "M", "L", "XL"] as const;
export const categories = ["tees", "shirts", "hoodies", "trousers"] as const;
