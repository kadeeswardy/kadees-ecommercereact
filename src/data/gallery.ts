import { products } from "./products";
import { photoFor, renderFor } from "../lib/media";

export type Ratio = "3/4" | "4/5";

export interface Hotspot {
  /** Product slug from the catalogue. */
  slug: string;
  color: string;
  /** Position on the image as a percentage. Use `/lookbook?edit` and click the image to read coordinates. */
  x: number;
  y: number;
}

export interface GalleryImage {
  id: string;
  /** Editorial lifestyle shot. Replace with your own file, for example "/lookbook/01.jpg". */
  src: string | undefined;
  /** Clean studio detail shot shown on hover. */
  detail: string | undefined;
  alt: string;
  ratio: Ratio;
  /** Short micro-label shown under the image. */
  label: string;
  hotspots?: Hotspot[];
}

const first = (slug: string) => products.find((p) => p.slug === slug)!.colors[0]!.name;

/** Builds an image entry from a catalogue product. Pass `src` or `detail` to use your own files instead. */
function entry(id: string, slug: string, ratio: Ratio, alt: string, extra: Partial<GalleryImage> = {}): GalleryImage {
  const color = first(slug);
  const product = products.find((p) => p.slug === slug)!;
  return {
    id,
    src: photoFor(slug, color, "front"),
    detail: renderFor(slug, color, "front"),
    alt,
    ratio,
    label: product.name,
    ...extra,
  };
}

/**
 * The first entry is the campaign hero with "Shop the look" hotspots.
 * Hotspot positions are estimates: check them against your final photo.
 * Only products that exist in the catalogue can be hotspots.
 */
export const gallery: GalleryImage[] = [
  entry("g1", "straight-trousers", "4/5", "A man in a beige sweater and beige trousers", {
    label: "The campaign",
    hotspots: [
      { slug: "linen-overshirt", color: "Stone", x: 50, y: 33 },
      { slug: "straight-trousers", color: "Sand", x: 50, y: 66 },
    ],
  }),
  entry("g2", "pullover-hoodie", "3/4", "A man in a gray hoodie outdoors"),
  entry("g3", "weekend-shirt", "4/5", "A man in a gray linen shirt"),
  entry("g4", "zip-hoodie", "3/4", "A man in a gray zip-up hoodie"),
  entry("g5", "everyday-tee", "4/5", "A man in a white t-shirt"),
  entry("g6", "linen-overshirt", "3/4", "A man in a button-up shirt"),
  entry("g7", "long-sleeve-tee", "4/5", "A man in a black long sleeve shirt"),
  entry("g8", "easy-trousers", "3/4", "A man in beige trousers beside a white wall"),
];
