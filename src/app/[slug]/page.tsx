import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const pages = {
  about: {
    label: "Our point of view",
    title: "A little less noise. A lot more thought.",
    body: "TechPulse is a considered edit of useful, beautifully made technology. We choose pieces for how they work, how they feel, and how well they fit into real life.",
    action: "Explore the edit",
    href: "/shop",
  },
  contact: {
    label: "Here when you need us",
    title: "Good service is part of a good purchase.",
    body: "Our support experience is being brought into the new store. Browse the collection in the meantime, or come back soon for contact options.",
    action: "Browse the collection",
    href: "/shop",
  },
  journal: {
    label: "The journal",
    title: "Notes on living with better things.",
    body: "Ideas, useful details, and considered recommendations are on their way. Start with the products that inspired this new edit.",
    action: "Read the collection",
    href: "/shop",
  },
  offer: {
    label: "Special offers",
    title: "A good find feels even better at a good price.",
    body: "The offers collection is being refreshed. Visit the shop to see the products currently in the edit.",
    action: "Shop all products",
    href: "/shop",
  },
  cart: {
    label: "Your bag",
    title: "Your next good thing starts here.",
    body: "Your bag is empty for now. Product and checkout migration is underway; the original store remains available through the legacy app while this is completed.",
    action: "Continue shopping",
    href: "/shop",
  },
  signin: {
    label: "Your account",
    title: "Welcome back.",
    body: "Account access is being connected to the new store. Your existing sign-in flow is still available in the legacy app during migration.",
    action: "Create an account",
    href: "/signup",
  },
  signup: {
    label: "Join TechPulse",
    title: "Make room for better.",
    body: "New account registration will be connected when the existing account flow is migrated. You can keep exploring the new collection in the meantime.",
    action: "Explore products",
    href: "/shop",
  },
  paymentgateway: {
    label: "Checkout",
    title: "A better checkout is on its way.",
    body: "Secure payment has not been connected to this Next.js store yet. Stripe setup is part of the checkout migration stage.",
    action: "Return to the shop",
    href: "/shop",
  },
} satisfies Record<string, { label: string; title: string; body: string; action: string; href: string }>;

type StorePageSlug = keyof typeof pages;

function isStorePageSlug(slug: string): slug is StorePageSlug {
  return Object.hasOwn(pages, slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isStorePageSlug(slug)) return { title: "Page not found" };
  return { title: pages[slug].label };
}

export default async function StoreInfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isStorePageSlug(slug)) notFound();

  const page = pages[slug];
  return (
    <main className="basic-page">
      <p className="intro-label">{page.label}</p>
      <section className="basic-panel">
        <p className="eyebrow">TECHPULSE / {page.label.toUpperCase()}</p>
        <h1>{page.title}</h1>
        <p>{page.body}</p>
        <Link className="hero-cta" href={page.href}>{page.action}<span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
