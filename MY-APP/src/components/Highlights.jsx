
const highlights = [
  {
    icon: "✦",
    title: "6 Years of Experience",
    description: "Hands-on painting experience"
  },
  {
    icon: "⌂",
    title: "Home & Building Painting",
    description: "Residential painting services"
  },
  {
    icon: "◈",
    title: "Multiple Services",
    description: "Painting and wall finishing"
  }
];

function Highlights() {
  return (
    <section className="highlights">
      <div className="container highlight-grid">
        {highlights.map((item, index) => (
          <div className="highlight-item" key={index}>
            <span className="highlight-icon">{item.icon}</span>

            <div>
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Highlights;
