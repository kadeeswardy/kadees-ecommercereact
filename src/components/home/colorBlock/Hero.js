import React from "react";
import { Link } from "react-router-dom";
import { heroProduct } from "./products";
import { productLink } from "./productPath";

const Hero = () => (
  <section className="max-w-container mx-auto grid lg:grid-cols-2">
    <Link
      {...productLink(heroProduct)}
      className="block bg-cobalt p-6 lg:order-2 lg:p-12"
    >
      <img
        className="mx-auto h-[260px] w-full max-w-[520px] bg-[#f3f3f3] object-contain md:h-[420px] lg:h-[520px]"
        src={heroProduct.img}
        alt={heroProduct.productName}
        width="370"
        height="370"
      />
      <p className="mx-auto mt-3 flex max-w-[520px] justify-between font-display font-bold text-white">
        <span>{heroProduct.productName}</span>
        <span>${heroProduct.price}</span>
      </p>
    </Link>
    <div className="flex flex-col items-start justify-center gap-5 px-4 py-10 lg:px-10">
      <h1 className="font-display text-4xl font-bold uppercase leading-[0.95] md:text-6xl xl:text-7xl">
        Everyday things.
        <br />
        No fuss.
      </h1>
      <p className="max-w-sm text-lg">
        Clocks, bags, baskets and more, all in one place.
      </p>
      <Link
        to="/shop"
        className="bg-ink px-8 py-3 font-bold text-paper transition-colors duration-200 hover:bg-cobalt"
      >
        Browse the shop
      </Link>
    </div>
  </section>
);

export default Hero;
