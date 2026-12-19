export type Currency = "EGP" | "USD";
/** Minor units (piasters / cents). */
export type Money = Record<Currency, number>;
export type Category = "tees" | "shirts" | "hoodies" | "trousers";
export type Size = "S" | "M" | "L" | "XL";
export type GarmentKind = "tee" | "longsleeve" | "shirt" | "hoodie" | "trousers";
export type View = "front" | "right" | "back" | "left";

export interface GarmentOptions {
  pocket?: boolean;
  zip?: boolean;
}

export interface Color {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  description: string;
  kind: GarmentKind;
  options?: GarmentOptions;
  material: string;
  price: Money;
  colors: Color[];
  stock: Record<Size, number>;
}

export interface CartLine {
  productId: string;
  color: string;
  size: Size;
  quantity: number;
}

export interface Customer {
  name: string;
  phone: string;
  city: string;
  address: string;
}

export interface Order {
  id: string;
  currency: Currency;
  lines: (CartLine & { name: string; unitPrice: number })[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: Customer;
  status: "new" | "confirmed" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
}
