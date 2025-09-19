import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const HeroBanner = () => {
  const images = [
    "/assets/hero1.jpg",
    "/assets/hero2.jpg",
    "/assets/hero3.jpg",
    "/assets/hero4.jpg",
    "/assets/hero5.jpg",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <section className="hero-banner">
      <div className="slider">
        <button className="arrow left" onClick={prevSlide}>
          <FaArrowLeft />
        </button>

        <img src={images[current]} alt={`banner ${current + 1}`} className="slide-image" />

        <button className="arrow right" onClick={nextSlide}>
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
};

export default HeroBanner;
