/// <reference types="vite/client" />
import { products } from "../data/products";
import type { View } from "../types";

export const views: View[] = ["front", "right", "back", "left"];

export const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const photoFiles = import.meta.glob("../assets/photos/**/*.{webp,jpg,jpeg,png,avif}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const renderFiles = import.meta.glob("../assets/renders/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

const photos = new Map<string, string>();
for (const [path, url] of Object.entries(photoFiles)) {
  const byColor = /photos\/([^/]+)\/([^/]+)\/([^/.]+)\.\w+$/.exec(path);
  if (byColor) photos.set(`${byColor[1]}/${byColor[2]}/${byColor[3]}`, url);
  const shared = /photos\/([^/]+)\/([^/.]+)\.\w+$/.exec(path);
  if (shared) photos.set(`${shared[1]}/any/${shared[2]}`, url);
}

const renders = new Map<string, string>();
for (const [path, url] of Object.entries(renderFiles)) {
  const match = /renders\/([^/]+)__([^/]+)__([^/.]+)\.webp$/.exec(path);
  if (match) renders.set(`${match[1]}/${match[2]}/${match[3]}`, url);
}

/** Real photos for one colour, keyed by view. Empty when none were added. */
export function photosFor(slug: string, color: string): Partial<Record<View, string>> {
  const found: Partial<Record<View, string>> = {};
  for (const view of views) {
    const url = photos.get(`${slug}/${slugify(color)}/${view}`) ?? photos.get(`${slug}/any/${view}`);
    if (url) found[view] = url;
  }
  return found;
}

/**
 * Pexels photos (free Pexels licence, no credit required), hotlinked from images.pexels.com.
 * Each one shows the product's first colour; other colours use the 3D render.
 */
const pexels: Record<string, number> = {
  "everyday-tee": 16911713,
  "heavy-tee": 12738120,
  "pocket-tee": 6764013,
  "long-sleeve-tee": 9558577,
  "weekend-shirt": 19189082,
  "pocket-shirt": 10814413,
  "linen-overshirt": 10814427,
  "pullover-hoodie": 19282420,
  "zip-hoodie": 5825330,
  "straight-trousers": 12056637,
  "easy-trousers": 10861553,
};
for (const product of products) {
  const id = pexels[product.slug];
  const key = `${product.slug}/${slugify(product.colors[0]!.name)}/front`;
  if (id && !photos.has(key)) photos.set(key, `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1125`);
}

/** A real photo for this colour (or shared by all colours of the product), if one was added. */
export function photoFor(slug: string, color: string, view: View = "front"): string | undefined {
  return photos.get(`${slug}/${slugify(color)}/${view}`) ?? photos.get(`${slug}/any/${view}`);
}

/** The best available picture: a real photo first, then the generated render. */
export function imageFor(slug: string, color: string, view: View = "front"): string | undefined {
  const key = (v: View) => `${slug}/${slugify(color)}/${v}`;
  return photoFor(slug, color, view) ?? renders.get(key(view)) ?? photoFor(slug, color, "front") ?? renders.get(key("front"));
}

/** The generated studio render for one colour and view. */
export function renderFor(slug: string, color: string, view: View = "front"): string | undefined {
  return renders.get(`${slug}/${slugify(color)}/${view}`);
}
