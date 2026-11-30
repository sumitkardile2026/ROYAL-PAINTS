
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <p>
            <span className="topbar-dot"></span>
            Professional Painting Contractor | Jakhangaon, Maharashtra
          </p>
          <a href="tel:+917498237264">
            Call Us: +91 74982 37264
          </a>
        </div>
      </div>

      <header className="header">
        <div className="container navbar">
          <a href="#home" className="brand" onClick={closeMenu}>
            <div className="brand-symbol">R</div>
            <div className="brand-content">
              <h2>ROYAL <span>PAINTING</span></h2>
              <small>WORK · QUALITY · FINISH</small>
            </div>
          </a>

          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#projects" onClick={closeMenu}>Our Work</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>

            <a href="#contact" className="nav-quote mobile-quote">
              Get Free Quote ↗
            </a>
          </nav>

          <a href="#contact" className="nav-quote desktop-quote">
            Get Free Quote <span>↗</span>
          </a>
        </div>
      </header>
    </>
  );
}

export default Navbar;
