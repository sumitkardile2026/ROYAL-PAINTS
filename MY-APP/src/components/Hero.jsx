
import { WHATSAPP_NUMBER } from "../constants";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>

      <div className="container hero-container">
        <div className="hero-content">

          <div className="hero-label">
            <span></span>
            YOUR LOCAL PAINTING SPECIALIST
          </div>

          <h1>
            Give Your Home
            <span>A Royal Look.</span>
          </h1>

          <p>
            Beautiful colours. Professional painting.
            A fresh new feeling for every wall.
            Let us help transform your home.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn btn-gold">
              Request a Free Quote ↗
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              WhatsApp Us
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <strong>06+</strong>
              <span>Years Experience</span>
            </div>

            <div className="trust-line"></div>

            <div className="trust-item">
              <strong>04</strong>
              <span>Painting Services</span>
            </div>

            <div className="trust-line"></div>

            <div className="trust-item">
              <strong>01</strong>
              <span>Focus on Your Home</span>
            </div>
          </div>

        </div>

        <div className="hero-side-note">
          <span>ROYAL PAINTING WORK</span>
          <span>JAKHANGAON · MAHARASHTRA</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
