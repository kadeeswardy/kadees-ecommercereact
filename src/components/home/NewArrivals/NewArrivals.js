import React from "react";
import Slider from "react-slick";
import Heading from "../Products/Heading";
import Product from "../Products/Product";
import SampleNextArrow from "./SampleNextArrow";
import SamplePrevArrow from "./SamplePrevArrow";

const NewArrivals = () => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 769,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
        },
      },
    ],
  };
  return (
    <div className="w-full pb-16">
      <Heading heading="New Tech Arrivals" />
      <Slider {...settings}>
        <div className="px-2">
          <Product
            _id="100001"
            img="https://images.unsplash.com/photo-1610889306804-02330b39b224?w=600&auto=format&fit=crop&q=90"
            productName="Samsung Galaxy S24 Ultra"
            price="1299.00"
            color="Phantom Black"
            badge={true}
            des="Snapdragon 8 Gen 3, 12GB RAM, AI zoom, 200MP camera, S Pen included."
          />
        </div>
        <div className="px-2">
          <Product
            _id="100002"
            img="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=90"
            productName="Google Pixel 8 Pro"
            price="999.00"
            color="Obsidian"
            badge={true}
            des="Gemini AI integration, advanced computational photography, 6-month free AI upgrades."
          />
        </div>
        <div className="px-2">
          <Product
            _id="100003"
            img="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop&q=90"
            productName="iPad Pro 12.9 M2"
            price="1099.00"
            color="Silver"
            badge={true}
            des="M2 chip, 8GB RAM, ProMotion display, Pencil support, perfect for creators."
          />
        </div>
        <div className="px-2">
          <Product
            _id="100004"
            img="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=90"
            productName="Apple Watch Ultra 2"
            price="449.00"
            color="Titanium"
            badge={true}
            des="Action button, dual-frequency GPS, 36-hour battery, titanium case."
          />
        </div>
        <div className="px-2">
          <Product
            _id="100005"
            img="https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&auto=format&fit=crop&q=90"
            productName="Sony WH-1000XM5 Headphones"
            price="379.00"
            color="Black"
            badge={true}
            des="Industry-leading noise cancellation, 30-hour battery, exceptional sound quality."
          />
        </div>
      </Slider>
    </div>
  );
};

export default NewArrivals;
