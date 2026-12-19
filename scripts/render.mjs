// Makes the card images: one front and one back render per product colour.
// Needs the dev server running (npm run dev) and Playwright with Chromium installed.
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.env.BASE_URL ?? "http://localhost:5173";
const out = new URL("../src/assets/renders/", import.meta.url).pathname;
const slug = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const angles = { front: 0, back: 180 };

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: 600, height: 750 }, deviceScaleFactor: 1 });
await page.route("**/fonts.googleapis.com/**", (r) => r.abort());

await page.goto(`${base}/__render`);
await page.waitForFunction("window.__products");
const products = await page.evaluate(() => window.__products);

let count = 0;
for (const product of products) {
  const productSlug = slug(product.name);
  for (const color of product.colors) {
    for (const [view, angle] of Object.entries(angles)) {
      const q = new URLSearchParams({ kind: product.kind, color: color.hex.slice(1), angle: String(angle) });
      if (product.options?.pocket) q.set("pocket", "");
      if (product.options?.zip) q.set("zip", "");
      await page.goto(`${base}/__render?${q}`);
      await page.waitForFunction("window.__ready");
      const png = await page.screenshot({ omitBackground: true });
      await sharp(png).webp({ quality: 82, alphaQuality: 90 }).toFile(`${out}${productSlug}__${slug(color.name)}__${view}.webp`);
      count++;
    }
  }
}
await browser.close();
console.log(`${count} images in src/assets/renders`);
