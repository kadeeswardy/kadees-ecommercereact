# Kadees Store

React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Zustand, TanStack Query, React Hook Form, Zod, Motion.

```bash
npm install
npm run dev
npm test
npm run build
```

The catalogue in `src/data/products.ts` is demo data. Product photos are free Unsplash photos standing in for real ones.

## Orders with Firebase

Without setup, orders stay in the visitor's browser (demo mode). To store them:

1. Create a project at console.firebase.google.com and enable Firestore.
2. Publish the contents of `firestore.rules`.
3. Project settings, Service accounts, Generate new private key.
4. In Vercel, set `FIREBASE_SERVICE_ACCOUNT` (the JSON on one line) and `VITE_ORDERS_API=true`, then redeploy.

## Not built yet

Sign-in, admin dashboard, server-side stock reduction, sitemap, Open Graph images.
