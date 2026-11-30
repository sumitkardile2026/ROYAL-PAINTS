
const points = [
  "Interior & Exterior Painting",
  "Texture & Decorative Work",
  "Putty & Wall Preparation",
  "Direct Owner Communication"
];

function About() {
  return (
    <section className="about section-space" id="about">
      <div className="container about-grid">

        <div className="about-visual">
          <div className="about-main-image">
            <img
              src="/assets/project-2.jpeg"
              alt="Royal Painting Work residential project"
            />
          </div>

          <div className="about-exp-card">
            <strong>6+</strong>
            <span>YEARS OF<br />EXPERIENCE</span>
          </div>

          <div className="about-image-caption">
            <span>ROYAL PAINTING WORK</span>
            <span>CRAFTED WITH CARE</span>
          </div>
        </div>

        <div className="about-content">
          <div className="section-kicker">
            ABOUT ROYAL PAINTING WORK
          </div>

          <h2>
            Every Wall Has <span>A Story to Tell.</span>
          </h2>

          <p>
            Royal Painting Work is a professional painting
            contractor based in Jakhangaon, Maharashtra.
          </p>

          <p>
            Led by <strong>Tarbej Gulab Patel</strong>, we bring
            6 years of painting experience to residential projects.
            Our services include interior painting, exterior painting,
            texture painting and putty work.
          </p>

          <p>
            Our aim is to give every home a fresh,
            attractive and beautiful appearance.
          </p>

          <div className="about-points">
            {points.map((point, index) => (
              <div key={index}>
                <span>✓</span>
                {point}
              </div>
            ))}
          </div>

          <a href="#contact" className="btn btn-dark">
            Discuss Your Project ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
