
const reasons = [
  {
    number: "01",
    title: "Experience That Matters",
    description: "Six years of practical experience in residential painting work."
  },
  {
    number: "02",
    title: "Multiple Services",
    description: "Interior, exterior, texture painting and putty work in one place."
  },
  {
    number: "03",
    title: "Personal Attention",
    description: "Discuss your project requirements directly with the owner."
  },
  {
    number: "04",
    title: "Residential Work",
    description: "Painting solutions for homes, flats, bungalows and buildings."
  }
];

function WhyChooseUs() {
  return (
    <section className="why-us section-space">
      <div className="container">

        <div className="section-heading">
          <div className="section-kicker">WHY CHOOSE US</div>

          <h2>
            The Right Touch <span>For Your Walls.</span>
          </h2>

          <p>
            A good paint job begins with understanding your
            space and paying attention to the details.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason) => (
            <article className="why-card" key={reason.number}>
              <div className="why-icon">{reason.number}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
