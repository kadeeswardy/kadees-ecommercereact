import React from "react";
import Heading from "../Products/Heading";
import Product from "../Products/Product";
import { SplOfferData } from "../../../constants";

const SpecialOffers = () => {
  return (
    <div className="w-full pb-20">
      <Heading heading="Special Tech Deals" />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-4 gap-6 font-titleFont">
        {SplOfferData.map((item) => (
          <Product
            key={item._id}
            _id={item._id}
            img={item.img}
            productName={item.productName}
            price={item.price}
            color={item.color}
            badge={item.badge}
            des={item.des}
          />
        ))}
      </div>
    </div>
  );
};

export default SpecialOffers;