import React, { useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import { motion } from "framer-motion";

const Banner = () => {
  const [dotActive, setDocActive] = useState(0);

  const bannerImages = [
    {
      url: "https://images.unsplash.com/photo-1551431009-381d36ac3a14?q=80&w=1920&auto=format&fit=crop",
      eyebrow: "Cutting Edge Technology",
      title: "Next-Gen Smartphones Revolution",
      subtitle: "Discover the future of mobile technology with groundbreaking features and AI innovations",
      cta: "Explore Now",
    },
    {
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop",
      eyebrow: "Premium Devices",
      title: "Professional-Grade Computing Power",
      subtitle: "Ultra-thin design meets exceptional performance for creators and professionals",
      cta: "Learn More",
    },
    {
      url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1920&auto=format&fit=crop",
      eyebrow: "Audio Innovation",
      title: "Immersive Sound Experience",
      subtitle: "Feel the music like never before with premium audio quality and noise cancellation",
      cta: "Shop Collection",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (prev, next) => setDocActive(next),
    appendDots: (dots) => (
      <div
        style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <ul style={{ margin: 0, display: "flex", gap: "8px" }}>{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        style={{
          width: i === dotActive ? "28px" : "8px",
          height: "4px",
          borderRadius: "2px",
          background: i === dotActive ? "#ffffff" : "rgba(255,255,255,0.4)",
          transition: "all 0.3s ease",
          cursor: "pointer",
        }}
      />
    ),
  };

  // إعدادات انيميشن تتابع ظهور العناصر (Stagger Container)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  // إعدادات انيميشن كل عنصر (Slide Up & Fade In)
  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <div className="w-full bg-white">
      <Slider {...settings}>
        {bannerImages.map((img, index) => (
          <div key={index}>
            <div className="w-full h-[360px] sm:h-[460px] md:h-[600px] relative overflow-hidden group">
              {/* Background image with Subtle Zoom Animation on Hover */}
              <img
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                src={img.url}
                alt={img.title}
              />

              {/* Dark gradient for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

              {/* Animated Content Container */}
              <div className="absolute inset-0 flex flex-col justify-end sm:justify-center items-start px-6 sm:px-12 md:px-20 pb-14 sm:pb-0">
                {/* إعادة تشغيل الانيميشن عند السلايد النشط فقط عبر key={dotActive} */}
                {dotActive === index && (
                  <motion.div
                    key={dotActive}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-xl"
                  >
                    <motion.span
                      variants={itemVariants}
                      className="inline-block text-white/80 uppercase tracking-[0.2em] text-[11px] sm:text-xs font-semibold mb-3 sm:mb-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10"
                    >
                      {img.eyebrow}
                    </motion.span>

                    <motion.h2
                      variants={itemVariants}
                      className="text-white text-2xl sm:text-4xl md:text-6xl font-semibold leading-[1.1] mb-3 sm:mb-5 drop-shadow-sm"
                    >
                      {img.title}
                    </motion.h2>

                    <motion.p
                      variants={itemVariants}
                      className="text-gray-200 text-sm sm:text-lg mb-6 sm:mb-8 max-w-md leading-relaxed"
                    >
                      {img.subtitle}
                    </motion.p>

                    <motion.div variants={itemVariants}>
                      <Link
                        to="/offer"
                        className="inline-flex items-center gap-2 bg-white text-gray-900 font-medium px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm sm:text-base hover:bg-gray-100 hover:gap-3 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
                      >
                        {img.cta}
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;