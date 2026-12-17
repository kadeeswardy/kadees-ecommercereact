export type StoreProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  detail: string;
  tone: string;
};

export const products: StoreProduct[] = [
  { id: 1001, name: "iPhone 15 Pro Max", category: "Phone · Apple", price: 1199, image: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=900&auto=format&fit=crop&q=90", detail: "Titanium, made to move.", tone: "#e8e2d7" },
  { id: 1002, name: "MacBook Pro 16", category: "Computer · Apple", price: 2499, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900&auto=format&fit=crop&q=90", detail: "A little more room to think.", tone: "#e8e8e5" },
  { id: 1003, name: "Wireless ANC Headphones", category: "Audio · Ultron", price: 379, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=90", detail: "Find your own frequency.", tone: "#e9e2dc" },
  { id: 1004, name: "Watch Ultra 2", category: "Wearable · Apple", price: 799, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=90", detail: "Ready when you are.", tone: "#e6e3db" },
  { id: 1005, name: "Mechanical Keyboard", category: "Desk · Ultron", price: 159, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&auto=format&fit=crop&q=90", detail: "A better kind of click.", tone: "#dfdfdc" },
  { id: 1006, name: "Curved OLED Monitor", category: "Display · Ultron", price: 899, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900&auto=format&fit=crop&q=90", detail: "Make space for the big picture.", tone: "#e4e5e2" },
  { id: 1007, name: "Creator Laptop RTX", category: "Computer · Ultron", price: 1899, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900&auto=format&fit=crop&q=90", detail: "For whatever comes next.", tone: "#e4e0db" },
  { id: 1010, name: "Three-in-one Charging Pad", category: "Desk · Essentials", price: 79, image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=900&auto=format&fit=crop&q=90", detail: "Everything, in its place.", tone: "#e5e2dc" },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
