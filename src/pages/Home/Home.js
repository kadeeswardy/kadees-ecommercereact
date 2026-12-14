import React from "react";
import Hero from "../../components/home/colorBlock/Hero";
import ProductSection from "../../components/home/colorBlock/ProductSection";
import {
  newArrivals,
  bestSellers,
  specialOffers,
} from "../../components/home/colorBlock/products";

const Home = () => {
  return (
    <div className="w-full bg-paper pb-20 text-ink">
      <Hero />
      <div className="max-w-container mx-auto px-4">
        <ProductSection title="New arrivals" products={newArrivals} />
        <ProductSection title="Bestsellers" products={bestSellers} />
        <ProductSection title="Special offers" products={specialOffers} />
      </div>
    </div>
  );
};

export default Home;
