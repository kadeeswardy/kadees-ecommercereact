import Image from "next/image";
import Link from "next/link";
import { formatPrice, products } from "@/data/products";
import { Reveal } from "./route-transition";

const categories = [
  { title: "Hear things differently", note: "Sound, with soul", image: products[2].image, number: "01" },
  { title: "Make space to make", note: "Tools for making", image: products[6].image, number: "02" },
  { title: "A better everyday", note: "Objects that earn their place", image: products[0].image, number: "03" },
];

export default function HomeSections() {
  return (
    <>
      <Reveal><section className="collection-section" aria-labelledby="collection-title">
        <div className="section-heading">
          <div><p className="intro-label">The collection, in good company</p><h2 id="collection-title">Find your <em>kind</em> of better.</h2></div>
          <Link className="text-link" href="/shop">All collections <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link className="category-card" href="/shop" key={category.number}>
              <Image src={category.image} alt="" fill sizes="(max-width: 700px) 90vw, 33vw" />
              <div className="category-shade" />
              <span className="category-number">{category.number} / 03</span>
              <div className="category-copy"><span>{category.note}</span><h3>{category.title}</h3><span className="category-arrow" aria-hidden="true">↗</span></div>
            </Link>
          ))}
        </div>
      </section></Reveal>

      <Reveal delay={0.05}><section className="product-section" aria-labelledby="products-title">
        <div className="section-heading">
          <div><p className="intro-label">A few things we love</p><h2 id="products-title">Good design. <em>Good company.</em></h2></div>
          <Link className="text-link" href="/shop">Shop the edit <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product, index) => (
            <Link className="product-card" href={`/product/${product.id}`} key={product.id}>
              <div className="product-image" style={{ backgroundColor: product.tone }}>
                <Image src={product.image} alt={product.name} fill sizes="(max-width: 700px) 50vw, 25vw" />
                <span className="product-index">0{index + 1}</span>
                <span className="product-open" aria-hidden="true">↗</span>
              </div>
              <div className="product-meta"><div><span>{product.category}</span><h3>{product.name}</h3></div><strong>{formatPrice(product.price)}</strong></div>
              <p className="product-detail">{product.detail}</p>
            </Link>
          ))}
        </div>
      </section></Reveal>

      <Reveal><section className="manifesto" aria-label="Our promise">
        <span className="manifesto-mark" aria-hidden="true">✳</span>
        <p>Good things should last.<br /><em>Good choices should feel easy.</em></p>
        <Link href="/about" className="manifesto-link">A little about us <span aria-hidden="true">↗</span></Link>
      </section></Reveal>
    </>
  );
}
