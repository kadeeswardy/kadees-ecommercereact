// DEMO CATALOGUE: names, prices, materials and stock are samples. Replace before launch.
import type { Color, Product } from "../types/index.js";

const color = (name: string, hex: string): Color[] => [{ name, hex }];

const price = (egp: number, usd: number) => ({ EGP: egp * 100, USD: usd * 100 });

// Photos: free Unsplash License, hotlinked from images.unsplash.com.
export const products: Product[] = [
  { id: "tee-01", slug: "everyday-tee", name: "Everyday Tee", category: "tees", material: "Cotton", photo: "photo-1581655353564-df123a1eb820", description: "A crew-neck tee with a regular fit.", price: price(350, 7), colors: color("White", "#ffffff"), stock: { S: 6, M: 10, L: 8, XL: 3 } },
  { id: "tee-02", slug: "heavy-tee", name: "Heavy Tee", category: "tees", material: "Cotton", photo: "photo-1610502778270-c5c6f4c7d575", description: "A thicker crew-neck tee.", price: price(450, 9), colors: color("Ink", "#2a2a2e"), stock: { S: 0, M: 4, L: 5, XL: 2 } },
  { id: "shirt-01", slug: "brown-jacket", name: "Brown Jacket", category: "shirts", material: "Cotton twill", photo: "photo-1591047139829-d91aecb6caea", description: "A bomber-style layer.", price: price(850, 17), colors: color("Brown", "#7a5438"), stock: { S: 3, M: 5, L: 4, XL: 0 } },
  { id: "shirt-02", slug: "weekend-shirt", name: "Weekend Shirt", category: "shirts", material: "Linen blend", photo: "photo-1564584217132-2271feaeb3c5", description: "A light shirt for warm days.", price: price(700, 14), colors: color("Grey", "#9a9a9a"), stock: { S: 4, M: 4, L: 4, XL: 4 } },
  { id: "hoodie-01", slug: "pullover-hoodie", name: "Pullover Hoodie", category: "hoodies", material: "Cotton fleece", photo: "photo-1620799140188-3b2a02fd9a77", description: "An easy pullover hoodie.", price: price(950, 19), colors: color("White", "#ffffff"), stock: { S: 2, M: 7, L: 7, XL: 3 } },
  { id: "trouser-01", slug: "black-jeans", name: "Black Jeans", category: "trousers", material: "Denim", photo: "photo-1718252540617-6ecda2b56b57", description: "Everyday black jeans.", price: price(800, 16), colors: color("Black", "#111111"), stock: { S: 5, M: 6, L: 5, XL: 2 } },
];

export const shippingFee = price(60, 2);
export const sizes = ["S", "M", "L", "XL"] as const;
export const categories = ["tees", "shirts", "hoodies", "trousers"] as const;
