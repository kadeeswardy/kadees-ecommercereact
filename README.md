# Sahel

React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Zustand, TanStack Query, React Hook Form, Zod, Motion.

```bash
npm install
npm run dev
npm test
npm run build
```

The catalogue in `src/data/products.ts` is demo data. Each product shows a free Pexels photo in its first colour (hotlinked, credit not required); other colours use generated 3D renders. Replace them with your own photos (see below).

## Orders with Firebase

Without setup, orders stay in the visitor's browser (demo mode). To store them:

1. Create a project at console.firebase.google.com and enable Firestore.
2. Publish the contents of `firestore.rules`.
3. Project settings, Service accounts, Generate new private key.
4. In Vercel, set `FIREBASE_SERVICE_ACCOUNT` (the JSON on one line) and `VITE_ORDERS_API=true`, then redeploy.

## Not built yet

Sign-in, admin dashboard, server-side stock reduction, sitemap, Open Graph images.

## Product pictures: 3D, renders and real photos

Every product page has a viewer with Front, Right, Back and Left buttons, drag to turn, arrow keys and a Spin toggle.

- **3D (default):** the garment is built in code (`src/3d/Garment.tsx`) and takes any colour in the product data. Add a colour or a product in `src/data/products.ts` and it works at once.
- **Card and cart images:** `npm run render` (dev server running, Playwright with Chromium installed) writes `src/assets/renders/<product>__<color>__<front|back>.webp`. Run it again after adding colours or products, and commit the new files.
- **Real photos override both.** Put them here, one folder per product and colour, named by view:

```text
src/assets/photos/<product-slug>/<color>/front.webp
src/assets/photos/<product-slug>/<color>/right.webp
src/assets/photos/<product-slug>/<color>/back.webp
src/assets/photos/<product-slug>/<color>/left.webp
```

Example: `src/assets/photos/pullover-hoodie/sea/front.webp`. One photo for all colours of a product also works: `src/assets/photos/pullover-hoodie/front.webp`. Colour folders are the colour name in lowercase. Missing views simply don't show; with no photos the 3D viewer is used. The page shows a Photos / 3D switch when both exist.

## Lookbook

Outfits live in `src/data/looks.ts`: each piece has an image box and a hotspot position, both as percentages of the stage. Change a piece, a colour or a position there. The outfit is composed from the studio renders, so run `npm run render` after adding colours.

## Lookbook gallery (`/lookbook`)

`src/components/gallery/` holds the gallery: staggered parallax columns, a curtain reveal, hover swap between the lifestyle photo and the studio shot, "Shop the look" hotspots, and a full-screen lightbox with a loupe, click-to-zoom, keyboard and swipe navigation.

- **Your own photos:** edit `src/data/gallery.ts`. Each entry has `src` (lifestyle) and `detail` (studio). Use 3:4 or 4:5 images and they are never stretched.
- **Hotspots:** only catalogue products can be hotspots. Open `/lookbook?edit` and click the campaign photo to read the coordinates, then paste them into the entry.
