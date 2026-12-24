// DEMO CATALOGUE: names, prices, materials and stock are samples. Replace before launch.
import type { Category, Color, GarmentKind, GarmentOptions, Product, Size } from "../types/index.js";

const palette = {
  White: "#f4f1ea",
  Ink: "#25252a",
  Sand: "#d6c7a8",
  Sea: "#0e4a56",
  Clay: "#b4573c",
  Olive: "#5c6040",
  Stone: "#b9b3a6",
  Sky: "#9fb8c9",
} as const;

const colors = (...names: (keyof typeof palette)[]): Color[] => names.map((name) => ({ name, hex: palette[name] }));
const price = (egp: number, usd: number) => ({ EGP: egp * 100, USD: usd * 100 });
const stock = (s: number, m: number, l: number, xl: number): Record<Size, number> => ({ S: s, M: m, L: l, XL: xl });

interface Row {
  id: string;
  name: string;
  category: Category;
  kind: GarmentKind;
  options?: GarmentOptions;
  material: string;
  description: string;
  price: ReturnType<typeof price>;
  colors: Color[];
  stock: Record<Size, number>;
}

const rows: Row[] = [
  { id: "tee-01", name: "Everyday Tee", category: "tees", kind: "tee", material: "Cotton", description: "A crew-neck tee with a regular fit.", price: price(350, 7), colors: colors("White", "Ink", "Sand", "Sea", "Clay"), stock: stock(6, 10, 8, 3) },
  { id: "tee-02", name: "Heavy Tee", category: "tees", kind: "tee", material: "Heavyweight cotton", description: "A thicker crew-neck tee.", price: price(450, 9), colors: colors("Ink", "Olive", "Stone", "Sea"), stock: stock(0, 4, 5, 2) },
  { id: "tee-03", name: "Pocket Tee", category: "tees", kind: "tee", options: { pocket: true }, material: "Cotton", description: "A crew-neck tee with a chest pocket.", price: price(400, 8), colors: colors("White", "Sand", "Clay", "Ink"), stock: stock(5, 7, 6, 2) },
  { id: "tee-04", name: "Long Sleeve Tee", category: "tees", kind: "longsleeve", material: "Cotton", description: "A crew-neck tee with long sleeves.", price: price(500, 10), colors: colors("Ink", "White", "Olive", "Clay"), stock: stock(3, 6, 6, 1) },
  { id: "shirt-01", name: "Weekend Shirt", category: "shirts", kind: "shirt", material: "Linen blend", description: "A light shirt for warm days.", price: price(700, 14), colors: colors("Stone", "Sand", "White", "Sea", "Olive"), stock: stock(4, 4, 4, 4) },
  { id: "shirt-02", name: "Pocket Shirt", category: "shirts", kind: "shirt", options: { pocket: true }, material: "Cotton poplin", description: "A button-up shirt with a chest pocket.", price: price(750, 15), colors: colors("White", "Sky", "Ink"), stock: stock(2, 5, 5, 3) },
  { id: "shirt-03", name: "Linen Overshirt", category: "shirts", kind: "shirt", options: { pocket: true }, material: "Linen", description: "A relaxed overshirt to wear open or buttoned.", price: price(900, 18), colors: colors("Stone", "Olive", "Clay"), stock: stock(3, 5, 4, 0) },
  { id: "hoodie-01", name: "Pullover Hoodie", category: "hoodies", kind: "hoodie", material: "Cotton fleece", description: "An easy pullover hoodie.", price: price(950, 19), colors: colors("Stone", "Ink", "Sea", "Clay"), stock: stock(2, 7, 7, 3) },
  { id: "hoodie-02", name: "Zip Hoodie", category: "hoodies", kind: "hoodie", options: { zip: true }, material: "Cotton fleece", description: "A full-zip hoodie.", price: price(1050, 21), colors: colors("Stone", "Ink", "Olive"), stock: stock(3, 6, 5, 2) },
  { id: "trouser-01", name: "Straight Trousers", category: "trousers", kind: "trousers", material: "Cotton twill", description: "Straight-leg trousers for every day.", price: price(800, 16), colors: colors("Sand", "Ink", "Olive"), stock: stock(5, 6, 5, 2) },
  { id: "trouser-02", name: "Easy Trousers", category: "trousers", kind: "trousers", material: "Cotton", description: "Soft trousers with a relaxed leg.", price: price(750, 15), colors: colors("Sand", "Stone", "Ink"), stock: stock(4, 6, 6, 3) },
];

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const products: Product[] = rows.map((row) => ({ ...row, slug: slugify(row.name) }));

export const shippingFee = price(60, 2);
export const sizes = ["S", "M", "L", "XL"] as const;
export const categories = ["tees", "shirts", "hoodies", "trousers"] as const;
