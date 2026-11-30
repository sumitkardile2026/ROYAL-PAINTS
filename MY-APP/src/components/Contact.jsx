
import { useState } from "react";
import { WHATSAPP_NUMBER } from "../constants";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    phone: "",
    property: "",
    service: "",
    message: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    const whatsappMessage = `
Hello Royal Painting Work,

I would like to enquire about your painting services.

CUSTOMER DETAILS

Name: ${form.name}
Phone: ${form.phone}
Property Type: ${form.property}
Service Required: ${form.service}

Project Details:
${form.message || "No additional details provided."}

Please contact me regarding this enquiry.

Thank you.
    `;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="contact section-space" id="contact">
      <div className="container">

        <div className="section-heading">
          <div className="section-kicker">GET IN TOUCH</div>

          <h2>
            Let's Talk About <span>Your Project.</span>
          </h2>

          <p>
            Share your painting requirements and connect
            with Royal Painting Work.
          </p>
        </div>

        <div className="contact-grid">

          {/* CONTACT DETAILS */}

          <div className="contact-info">

            <h3>Contact Information</h3>

            <p className="contact-description">
              Have a painting project in mind?
              Reach out to us directly.
            </p>

            <div className="contact-detail">
              <span className="contact-icon">☎</span>
              <div>
                <small>CALL US</small>
                <a href="tel:+917498237264">
                  +91 74982 37264
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">◈</span>
              <div>
                <small>WHATSAPP</small>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat with us
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">⌖</span>
              <div>
                <small>OUR LOCATION</small>
                <strong>
                  Jakhangaon, Ahilyanagar,
                  Maharashtra - 414103
                </strong>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-icon">✦</span>
              <div>
                <small>OWNER</small>
                <strong>Tarbej Gulab Patel</strong>
              </div>
            </div>

            <div className="contact-dark-box">
              <span>ROYAL PAINTING WORK</span>

              <h3>
                Give Your Home A Royal Look.
              </h3>

              <a href="tel:+917498237264">
                Call Now ↗
              </a>
            </div>

          </div>


          {/* WHATSAPP FORM */}

          <div className="enquiry-box">

            <div className="form-heading">
              <span>START A PROJECT</span>

              <h3>Request a Free Enquiry</h3>

              <p>
                Fill in your details.
                We'll open WhatsApp with your enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="customerName">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    id="customerName"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="customerPhone">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    id="customerPhone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="propertyType">
                  Property Type *
                </label>

                <select
                  id="propertyType"
                  name="property"
                  value={form.property}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select property type</option>
                  <option>House</option>
                  <option>Flat / Apartment</option>
                  <option>Bungalow</option>
                  <option>Building</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="serviceType">
                  Service Required *
                </label>

                <select
                  id="serviceType"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option>Interior Painting</option>
                  <option>Exterior Painting</option>
                  <option>Texture Painting</option>
                  <option>Putty Work</option>
                  <option>Multiple Services</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="customerMessage">
                  Project Details
                </label>

                <textarea
                  id="customerMessage"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your painting requirements..."
                />
              </div>

              <button type="submit" className="btn submit-btn">
                Send Enquiry on WhatsApp ↗
              </button>

              <small className="form-note">
                Your WhatsApp app will open with your enquiry details.
              </small>

            </form>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
