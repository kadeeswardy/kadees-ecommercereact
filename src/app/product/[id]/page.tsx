import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, products } from "@/data/products";

type ProductPageProps = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => String(item.id) === id);
  return product ? { title: product.name, description: product.detail } : { title: "Product not found" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((item) => String(item.id) === id);
  if (!product) notFound();

  return (
    <main className="product-detail-page">
      <Link className="back-link" href="/shop">← Back to the edit</Link>
      <div className="product-detail-layout">
        <div className="detail-image" style={{ backgroundColor: product.tone }}>
          <Image src={product.image} alt={product.name} fill priority sizes="(max-width: 760px) 100vw, 55vw" />
        </div>
        <section className="detail-copy">
          <p className="intro-label">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.detail}</p>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-note">Product details and checkout are being connected as part of the store migration.</p>
          <Link className="hero-cta" href="/shop">Keep exploring <span aria-hidden="true">↗</span></Link>
        </section>
      </div>
    </main>
  );
}
