import type { Product } from "../types";

const url = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${Math.round(width * 1.25)}&q=75`;

interface Props {
  product: Product;
  sizes: string;
  eager?: boolean;
  className?: string;
}

export function Photo({ product, sizes, eager = false, className = "" }: Props) {
  return (
    <img
      src={url(product.photo, 600)}
      srcSet={[300, 600, 900, 1200].map((w) => `${url(product.photo, w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={600}
      height={750}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      alt={`${product.name}, ${product.colors[0]!.name}`}
      className={`aspect-[4/5] bg-tint object-cover ${className}`}
    />
  );
}
