import React from "react";
import Heading from "../Products/Heading";
import Product from "../Products/Product";

const BestSellers = () => {
  return (
    <div className="w-full pb-20">
      <Heading heading="Best-Selling Tech Products" />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-3 xl:grid-cols-4 gap-10">
        <Product
          _id="1011"
          img="https://images.unsplash.com/photo-1511707292413-3f1c119196d7?w=600&auto=format&fit=crop&q=90"
          productName="iPhone 15 Pro Max"
          price="1199.00"
          color="Titanium Gray"
          badge={true}
          des="A17 Pro chip, 6-core GPU, 48MP camera system with advanced AI features."
        />
        <Product
          _id="1012"
          img="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=90"
          productName="MacBook Pro 16 M3 Max"
          price="2499.00"
          color="Space Gray"
          badge={false}
          des="36GB unified memory, 1TB SSD, Liquid Retina XDR display, exceptional performance."
        />
        <Product
          _id="1013"
          img="https://images.unsplash.com/photo-1609042231906-91906695f82d?w=600&auto=format&fit=crop&q=90"
          productName="Wireless Charging Pad 3-in-1"
          price="79.00"
          color="Black"
          badge={true}
          des="Fast magnetic charging for iPhone, Watch, and AirPods simultaneously."
        />
        <Product
          _id="1014"
          img="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=90"
          productName="Premium Studio Headphones"
          price="249.00"
          color="White"
          badge={false}
          des="Premium audio quality with 50-hour battery life and comfort design."
        />
      </div>
    </div>
  );
};

export default BestSellers;
