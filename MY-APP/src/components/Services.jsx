
const services = [
  {
    number: "01",
    icon: "⌂",
    title: "Interior Painting",
    description: "Refresh your living room, bedroom and interior spaces with beautiful wall colours."
  },
  {
    number: "02",
    icon: "▧",
    title: "Exterior Painting",
    description: "Enhance the look of your home's outer walls with attractive exterior painting finishes."
  },
  {
    number: "03",
    icon: "✧",
    title: "Texture Painting",
    description: "Add style and visual character to your walls with decorative texture painting."
  },
  {
    number: "04",
    icon: "▤",
    title: "Putty Work",
    description: "Prepare wall surfaces with putty work for a smooth base before painting."
  }
];

function Services() {
  return (
    <section className="services section-space" id="services">
      <div className="container">

        <div className="section-heading">
          <div className="section-kicker">WHAT WE DO</div>
          <h2>Complete Painting <span>Solutions.</span></h2>
          <p>
            From smooth wall preparation to the final coat,
            explore our painting and wall finishing services.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-number">{service.number}</div>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">
                Enquire Now <span>→</span>
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
