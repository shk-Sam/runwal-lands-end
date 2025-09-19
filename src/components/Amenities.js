import { useState, useEffect } from "react";

const amenities = [
  { img: "/assets/Amenities1.svg", name: "Kids Play Area" },
  { img: "/assets/Amenities2.svg", name: "Cycle Track" },
  { img: "/assets/Amenities3.svg", name: "Nature View" },
  { img: "/assets/Amenities4.svg", name: "Barbeque Zone" },
  { img: "/assets/Amenities5.svg", name: "Cricket Ground" },
  { img: "/assets/Amenities6.svg", name: "Basketball Court" },
  { img: "/assets/Amenities7.svg", name: "Amphitheatre" },
  { img: "/assets/Amenities8.svg", name: "Jogging Track" },
  { img: "/assets/Amenities9.svg", name: "Badminton Court" },
  { img: "/assets/Amenities10.svg", name: "Zen Garden" },
];

const Amenities = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(interval);
  });

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % amenities.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + amenities.length) % amenities.length);
  };

  const visibleItems =
    amenities.slice(index, index + 6).length === 6
      ? amenities.slice(index, index + 6)
      : [
          ...amenities.slice(index),
          ...amenities.slice(0, 6 - (amenities.length - index)),
        ];

  return (
    <section className="amenities" id="amenities">
      <div className="container">
        <p className="amenities">Amenities</p>
        <div className="amenities-track">
          {visibleItems.map((item, i) => (
            <div className="amenity-card" key={i}>
              <img src={item.img} alt={item.name} />
              <p>{item.name}</p>
            </div>
          ))}
        </div>

        {/* Arrows below images */}
        <div className="arrows">
          <button onClick={prevSlide}>‹</button>
          <button onClick={nextSlide}>›</button>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
