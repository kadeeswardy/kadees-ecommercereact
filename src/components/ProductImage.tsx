import { useState } from "react";
import { imageFor, photoFor } from "../lib/media";
import type { Product, View } from "../types";

interface Props {
  product: Product;
  color: string;
  view?: View;
  eager?: boolean;
  className?: string;
}

export function ProductImage({ product, color, view = "front", eager = false, className = "" }: Props) {
  const [loaded, setLoaded] = useState(false);
  const src = imageFor(product.slug, color, view);
  const isPhoto = Boolean(photoFor(product.slug, color, view) ?? photoFor(product.slug, color, "front"));
  const hex = product.colors.find((c) => c.name === color)?.hex;
  const ref = (img: HTMLImageElement | null) => {
    if (img?.complete) setLoaded(true);
  };

  return (
    <div className={`relative aspect-[4/5] bg-[radial-gradient(ellipse_at_50%_35%,#f7f3ec,#e4dac8)] ${className}`}>
      {src ? (
        <img
          ref={ref}
          src={src}
          width={600}
          height={750}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          alt={`${product.name}, ${color}, ${view} view`}
          className={`size-full ${isPhoto ? "object-cover" : "object-contain"} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      ) : (
        <div role="img" aria-label={`${product.name}, ${color}`} style={{ background: hex }} className="m-[20%] size-[60%]" />
      )}
    </div>
  );
}
