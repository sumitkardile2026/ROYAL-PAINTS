
import { WHATSAPP_NUMBER } from "../constants";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-main">

        <div className="footer-brand">
          <a href="#home" className="brand footer-logo">
            <div className="brand-symbol">R</div>

            <div className="brand-content">
              <h2>ROYAL <span>PAINTING</span></h2>
              <small>WORK · QUALITY · FINISH</small>
            </div>
          </a>

          <p>
            Professional painting services.
            Give your home a royal look.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Our Work</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h4>Our Services</h4>
          <a href="#services">Interior Painting</a>
          <a href="#services">Exterior Painting</a>
          <a href="#services">Texture Painting</a>
          <a href="#services">Putty Work</a>
        </div>

        <div className="footer-links footer-contact">
          <h4>Contact Us</h4>

          <a href="tel:+917498237264">
            +91 74982 37264
          </a>

          <p>
            Jakhangaon,<br />
            Ahilyanagar, Maharashtra<br />
            414103
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ↗
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">

          <p>
            © {new Date().getFullYear()}
            {" "}Royal Painting Work. All Rights Reserved.
          </p>

          <a href="#home">Back to Top ↑</a>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
