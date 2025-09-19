import { useState } from "react";

const galleryImages = [
    { src: "/assets/gallery1.webp", desc: "Landscape TreeHouse Exterior" },
    { src: "/assets/gallery2.webp", desc: "Kids Area" },
    { src: "/assets/gallery3.webp", desc: "Kabana View" },
    { src: "/assets/gallery4.webp", desc: "Living Room" },
    { src: "/assets/gallery5.webp", desc: "Lotus pond" },
    { src: "/assets/gallery6.webp", desc: "Master Bedroom" },
    { src: "/assets/gallery7.webp", desc: "Pool Exterior Final" },
    { src: "/assets/gallery8.webp", desc: "Sky Deck" },
];

const Gallery = () => {
    const [current, setCurrent] = useState(0);

    const prev = () => {
        setCurrent((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    };

    const next = () => {
        setCurrent((prev) => (prev + 1) % galleryImages.length);
    };

    const getPosition = (index) => {
        const total = galleryImages.length;
        if (index === current) return "center";
        if (index === (current - 1 + total) % total) return "left";
        if (index === (current + 1) % total) return "right";
        return "hidden";
    };

    return (
        <section className="gallery" id="gallery">
            <div className="container">
                <p>Project</p>
                <h2>Gallery</h2>

                <div className="flip-carousel">
                    {galleryImages.map((item, index) => {
                        const position = getPosition(index);
                        return (
                            <div key={index} className={`card ${position}`}>
                                <img src={item.src} alt={`Gallery ${index + 1}`} />
                                {position === "center" && <p className="desc">{item.desc}</p>}
                            </div>
                        );
                    })}
                </div>



                <div className="arrows">
                    <a onClick={prev}>‹</a>
                    <a onClick={next}>›</a>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
