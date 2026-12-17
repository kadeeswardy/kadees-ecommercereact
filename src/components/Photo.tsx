import { useCallback, useState } from "react";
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
  const [loaded, setLoaded] = useState(false);
  // A cached image can finish loading before React attaches onLoad.
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      src={url(product.photo, 600)}
      srcSet={[300, 600, 900, 1200].map((w) => `${url(product.photo, w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={600}
      height={750}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      alt={`${product.name}, ${product.colors[0]!.name}`}
      className={`aspect-[4/5] bg-soft object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );
}
