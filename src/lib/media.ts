/// <reference types="vite/client" />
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

/** Hotlinked Unsplash photos (free Unsplash License), shown for every colour of a product. */
const unsplash: Record<string, string> = {
  "everyday-tee": "photo-1581655353564-df123a1eb820",
  "heavy-tee": "photo-1610502778270-c5c6f4c7d575",
  "weekend-shirt": "photo-1564584217132-2271feaeb3c5",
  "linen-overshirt": "photo-1591047139829-d91aecb6caea",
  "pullover-hoodie": "photo-1620799140188-3b2a02fd9a77",
  "straight-trousers": "photo-1718252540617-6ecda2b56b57",
};
for (const [slug, id] of Object.entries(unsplash)) {
  const key = `${slug}/any/front`;
  if (!photos.has(key)) photos.set(key, `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=1125&q=75`);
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
