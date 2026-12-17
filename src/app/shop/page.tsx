import Image from "next/image";
import Link from "next/link";
import { formatPrice, products } from "@/data/products";

export const metadata = { title: "Shop the edit", description: "Thoughtfully selected technology, chosen to make everyday better." };

export default function ShopPage() {
  return (
    <main className="shop-page">
      <div className="shop-intro"><p className="intro-label">Eight very good reasons</p><h1>A better kind<br />of <em>upgrade.</em></h1><p>Nothing here is just another gadget. Meet the pieces that earned their place in our edit.</p></div>
      <div className="shop-toolbar"><span>{products.length} considered essentials</span><Link href="/">← Back to the journal</Link></div>
      <div className="product-grid shop-grid">
        {products.map((product, index) => (
          <Link className="product-card" href={`/product/${product.id}`} key={product.id}>
            <div className="product-image" style={{ backgroundColor: product.tone }}>
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 50vw, 25vw" />
              <span className="product-index">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="product-meta"><div><span>{product.category}</span><h2>{product.name}</h2></div><strong>{formatPrice(product.price)}</strong></div>
            <p className="product-detail">{product.detail}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
