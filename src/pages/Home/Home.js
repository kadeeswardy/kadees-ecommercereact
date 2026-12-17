import React from "react";
import Banner from "../../components/Banner/Banner";
import BannerBottom from "../../components/Banner/BannerBottom";
import BestSellers from "../../components/home/BestSellers/BestSellers";
import NewArrivals from "../../components/home/NewArrivals/NewArrivals";
import Sale from "../../components/home/Sale/Sale";
import SpecialOffers from "../../components/home/SpecialOffers/SpecialOffers";
import YearProduct from "../../components/home/YearProduct/YearProduct";
import Reveal from "../../components/designLayouts/Reveal";

const Home = () => {
  return (
    <div className="w-full mx-auto">
      <Banner />
      <Reveal y={16}><BannerBottom /></Reveal>
      <div className="max-w-container mx-auto px-4">
        <Reveal><Sale /></Reveal>
        <Reveal><NewArrivals /></Reveal>
        <Reveal><BestSellers /></Reveal>
        <Reveal><YearProduct /></Reveal>
        <Reveal><SpecialOffers /></Reveal>
      </div>
    </div>
  );
};

export default Home;