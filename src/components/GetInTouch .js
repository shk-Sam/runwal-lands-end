

const GetInTouch = () => {
  return (
    <section className="get-in-touch" id="contact">
      <div className="container">
        <div className="get-in-touch-content">

          {/* Left: Map */}
          <div className="map">
            <iframe
              title="Madina Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.7897742389997!2d39.586179!3d24.524654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f4a1c5b8b8b3d%3A0xfec91f6baf8b0e6d!2sMasjid%20al-Haram!5e0!3m2!1sen!2sin!4v1695144300000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form">
            <h2>Get In Touch</h2>
            <form>
              <input type="text" placeholder="Name" required />
              <input type="email" placeholder="Email" required />
              <input type="tel" placeholder="Number" required />
              <div className="checkbox">
                <label>
                  <input
                    type="checkbox"
                    defaultChecked
                    style={{ width: "15px", height: "15px" }} // smaller checkbox
                  />
                  I hereby authorize to send notification on SMS, calls, RCS.
                </label>
              </div>
              <div className="info">
                <p>Contact Us</p>
                <div className="bttm-line"></div>
                <span>
                  📞022854555</span>
                <a>
                 💌 corporate@runwal.com</a>
                <p>Site Address</p>
                <div className="bttm-line"></div>
                <span>Runwal Lands End, Opp Kia Service Center , Kolshet, Thane West, Maharashtra 400607</span>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
