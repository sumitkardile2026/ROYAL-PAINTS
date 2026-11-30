
import { useState } from "react";

const projects = [
  {
    image: "/assets/project-1.jpeg",
    category: "exterior",
    label: "EXTERIOR PROJECT",
    title: "Modern Home Exterior"
  },
  {
    image: "/assets/project-2.jpeg",
    category: "exterior",
    label: "HOUSE PROJECT",
    title: "Residential Exterior"
  },
  {
    image: "/assets/project-3.jpeg",
    category: "onsite",
    label: "ON-SITE WORK",
    title: "Painting in Progress"
  }
];

const filters = [
  { label: "All Projects", value: "all" },
  { label: "Exterior Work", value: "exterior" },
  { label: "On-site Work", value: "onsite" }
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = projects.filter((project) => {
    return (
      activeFilter === "all" ||
      project.category === activeFilter
    );
  });

  return (
    <section className="projects section-space" id="projects">
      <div className="container">

        <div className="projects-heading">
          <div className="section-heading align-left">
            <div className="section-kicker">OUR WORK</div>

            <h2>
              A Look at Our <span>Painting Projects.</span>
            </h2>

            <p>
              Explore some of the residential work
              shared by Royal Painting Work.
            </p>
          </div>

          <a href="#contact" className="text-link">
            Start Your Project ↗
          </a>
        </div>

        <div className="gallery-filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={
                activeFilter === filter.value
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredProjects.map((project, index) => (
            <article className="gallery-card" key={index}>
              <img src={project.image} alt={project.title} />

              <div className="gallery-overlay">
                <span>{project.label}</span>
                <h3>{project.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <p className="gallery-note">
          *Project photographs shared by Royal Painting Work.
        </p>

      </div>
    </section>
  );
}

export default Projects;
