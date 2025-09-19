import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header">
      <div className="container">
        {/* Logo */}
        <div className="logo">
          <a href="/">
          <span className="R">Runwal </span><br/>
          <span className="l">Lands End</span><br/>
          <span className="l" style={{fontSize:"small"}}>KOLSHET,THANE</span>
          
          </a>
        </div>

        {/* Nav Menu */}
        <nav className={`nav ${menuOpen ? "active" : ""}`}>
          <ul>
            <li><a href="#overview" onClick={toggleMenu}>Overview</a></li>
            <li><a href="#highlights" onClick={toggleMenu}>Highlights</a></li>
            <li><a href="#configuration" onClick={toggleMenu}>Configuration</a></li>
            <li><a href="#amenities" onClick={toggleMenu}>Amenities</a></li>
            <li><a href="#gallery" onClick={toggleMenu}>Gallery</a></li>
            <li><a href="#connectivity" onClick={toggleMenu}>Connectivity</a></li>
            <li><a href="#about" onClick={toggleMenu}>About Us</a></li>
            <li><a href="#contact" onClick={toggleMenu}>Contact Us</a></li>
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="cta">
          <a href="#enquire" className="btn">Enquire Now</a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      <img src="/assets/logo.svg"/>
      </div>
    </header>
  );
};

export default Header;
