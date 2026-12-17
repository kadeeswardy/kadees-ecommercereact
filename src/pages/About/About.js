import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";

const About = () => {
  const location = useLocation();
  const [prevLocation, setPrevLocation] = useState("");
  useEffect(() => {
    setPrevLocation(location.state.data);
  }, [location]);
  return (
    <div className="max-w-container mx-auto px-4">
      <Breadcrumbs title="About" prevLocation={prevLocation} />
      <div className="pb-10">
        <h1 className="max-w-[600px] text-base text-lightText mb-2">
          <span className="text-primeColor font-semibold text-lg">TechPulse</span>{" "}
          is one of the world's leading electronics ecommerce platforms and is internationally
          recognized for delivering premium technology products with exceptional quality and customer service.
        </h1>
        <p className="max-w-[600px] text-base text-lightText mb-4">
          We specialize in cutting-edge gadgets, smartphones, laptops, and accessories from the world's top brands. 
          Our mission is to make advanced technology accessible and affordable to everyone.
        </p>
        <Link to="/shop">
          <button className="w-52 h-10 bg-primeColor text-white hover:bg-cyan-600 duration-300 font-semibold">
            Shop Latest Tech
          </button>
        </Link>
      </div>
    </div>
  );
};

export default About;
