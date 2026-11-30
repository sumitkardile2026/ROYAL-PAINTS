
import { WHATSAPP_NUMBER } from "../constants";

function CTA() {
  return (
    <section className="cta-banner">
      <div className="container cta-content">

        <div>
          <span>LET'S GIVE YOUR HOME A NEW LOOK</span>

          <h2>Ready for a Fresh Coat of Colour?</h2>

          <p>Tell us about your painting project today.</p>
        </div>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          className="btn btn-light"
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire on WhatsApp ↗
        </a>

      </div>
    </section>
  );
}

export default CTA;
