import { photoFor, renderFor } from "../lib/media";
import type { Product } from "../types";

/**
 * Studio shot by default. Hover swaps to the on-model photo (or the back view when there is no photo)
 * and zooms slowly. The parent needs the `group/media` class.
 */
export function DualImage({ product, color, className = "", eager = false }: { product: Product; color: string; className?: string; eager?: boolean }) {
  const studio = renderFor(product.slug, color, "front");
  const second = photoFor(product.slug, color, "front") ?? renderFor(product.slug, color, "back");
  const hex = product.colors.find((c) => c.name === color)?.hex;
  const onModel = Boolean(photoFor(product.slug, color, "front"));

  return (
    <div className={`studio relative overflow-hidden ${className}`}>
      {studio ? (
        <img src={studio} width={600} height={750} loading={eager ? "eager" : "lazy"} alt={`${product.name}, ${color}`} className="absolute inset-0 size-full object-contain p-[6%] transition-transform duration-700 ease-out group-hover/media:scale-105 motion-reduce:transition-none" />
      ) : (
        <div role="img" aria-label={`${product.name}, ${color}`} style={{ background: hex }} className="absolute inset-[22%]" />
      )}
      {second && (
        <img src={second} width={900} height={1125} loading="lazy" alt="" aria-hidden className={`absolute inset-0 size-full opacity-0 transition duration-700 ease-out group-hover/media:scale-105 group-hover/media:opacity-100 motion-reduce:transition-none ${onModel ? "object-cover" : "object-contain p-[6%]"}`} />
      )}
    </div>
  );
}
