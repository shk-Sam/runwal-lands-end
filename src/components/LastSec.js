// LastSec.js


const LastSec = () => {
  const scanners = [
    "/assets/scanner1.jpg",
    "/assets/scanner2.jpg",
    "/assets/scanner3.jpg",
  ];

  return (
    <section className="last-sec">
      <div className="container">
        <div className="last-sec-content">
          <div className="scanner-images">
            {scanners.map((src, index) => (
              <div key={index} className="scanner-card">
                <img src={src} alt={`Scanner ${index + 1}`} />
              </div>
            ))}
          </div><br/>
          <span className="lastparas">
            <p><span className="grey">Maha RERA Registration No. P51700033799, P51700046298 | Available at</span> http://maharera.mahaonline.gov.in</p>
            <p className="small">Disclaimer/Terms & Conditions/Privacy Policy</p>
            <p className="small">© 2025 Runwal. All rights reserved.</p>
          </span>
        </div>
      </div>
    </section>
  );
};

export default LastSec;
