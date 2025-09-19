const connectivityData = [
  { src: "/assets/Amenities1.svg", desc: "Thane Railway Station (12 mins)" },
  { src: "/assets/Amenities2.svg", desc: "LBS Marg (20 mins)" },
  { src: "/assets/Amenities3.svg", desc: "Eastern Express Highway & Ghodbunder Road (10 mins)" },
];

const Connectivity = () => {
  return (
    <section className="connectivity" id="connectivity">
      <div className="container">
        <p className="header">Connectivity</p>

        <div className="connectivity-content">
          {/* Left side: images */}
          <div className="connectivity-grid">
            <div className="top-row">
              {connectivityData.slice(0, 2).map((item, index) => (
                <div key={index} className="connectivity-card">
                  <img src={item.src} alt={`Connectivity ${index + 1}`} />
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="bottom-row">
              <div className="connectivity-card">
                <img src={connectivityData[2].src} alt="Connectivity 3" />
                <p>{connectivityData[2].desc}</p>
              </div>
            </div>
          </div>

          {/* Right side: map */}
       <div className="connectivity-map">
  <iframe
    width="100%"
    height="400"
    frameBorder="0"
    style={{ border: 0 }}
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.713843157606!2d39.824060075404836!3d21.422487983592193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c204eb2c6b0e7f%3A0x72bb4d9b64c1e178!2sMasjid%20al-Haram!5e0!3m2!1sen!2sae!4v1695161234567!5m2!1sen!2sae"
    allowFullScreen
    title="Masjid al-Haram Kaaba"
  ></iframe>
</div>

        </div>
      </div>
    </section>
  );
};

export default Connectivity;
