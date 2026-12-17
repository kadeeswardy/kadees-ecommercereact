import React from "react";
import { Link } from "react-router-dom";
import ShopNow from "../../designLayouts/buttons/ShopNow";

const YearProduct = () => {
  return (
    <Link to="/shop">
      <div className="w-full h-80 mb-20 bg-gradient-to-r from-cyan-50 to-blue-50 md:bg-transparent relative font-titleFont overflow-hidden group">
        <img
          className="w-full h-full object-cover hidden md:inline-block group-hover:scale-105 transition-transform duration-500"
          src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=1920&auto=format&fit=crop"
          alt="Gaming Laptop RTX 4080"
        />
        <div className="w-full md:w-2/3 xl:w-1/2 h-80 absolute px-4 md:px-0 top-0 right-0 flex flex-col items-start gap-6 justify-center">
          <div>
            <span className="text-cyan-600 font-semibold text-sm">FEATURED</span>
            <h1 className="text-4xl font-bold text-primeColor mt-2">
              Tech Innovation of The Year
            </h1>
          </div>
          <p className="text-base font-normal text-primeColor max-w-[600px] mr-4">
            Discover the most advanced technology that's revolutionizing the industry. Premium features, innovative design, and unmatched performance.
          </p>
          <ShopNow />
        </div>
      </div>
    </Link>
  );
};

export default YearProduct;
