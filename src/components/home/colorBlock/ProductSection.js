import React from "react";
import ProductCard from "./ProductCard";

const ProductSection = ({ title, products }) => (
  <section className="pt-14">
    <h2 className="mb-6 border-b-2 border-ink pb-2 font-display text-2xl font-bold uppercase md:text-3xl">
      {title}
    </h2>
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
      {products.map((item) => (
        <ProductCard key={item._id} item={item} />
      ))}
    </div>
  </section>
);

export default ProductSection;
