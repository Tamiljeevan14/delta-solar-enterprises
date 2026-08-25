import { useState } from "react";
import { Link } from "react-router-dom";
import "./ProjectShowcase.css";

function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      id: 1,
      category: "Residential",
      title: "Residential Solar Solution",
      location: "[CLIENT LOCATION]",
      capacity: "[CAPACITY]",
      description:
        "A customized solar solution designed for residential energy requirements.",
    },
    {
      id: 2,
      category: "Commercial",
      title: "Commercial Solar Solution",
      location: "[CLIENT LOCATION]",
      capacity: "[CAPACITY]",
      description:
        "A solar solution planned around the energy needs of a commercial property.",
    },
    {
      id: 3,
      category: "Industrial",
      title: "Industrial Solar Solution",
      location: "[CLIENT LOCATION]",
      capacity: "[CAPACITY]",
      description:
        "A scalable solar solution designed for industrial energy requirements.",
    },
    {
      id: 4,
      category: "Agricultural",
      title: "Agricultural Solar Solution",
      location: "[CLIENT LOCATION]",
      capacity: "[CAPACITY]",
      description:
        "A solar energy solution designed around agricultural power requirements.",
    },
  ];

  const filters = [
    "All",
    "Residential",
    "Commercial",
    "Industrial",
    "Agricultural",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="projects-section">

      <div className="projects-container">

        <div className="projects-heading">

          <div>
            <span className="section-eyebrow">
              OUR PROJECTS
            </span>

            <h2>
              Powering Homes,
              <span>Businesses & Industries</span>
            </h2>
          </div>

          <p>
            Explore selected solar solution categories. Actual
            project information and photography can be added once
            verified project details are available.
          </p>

        </div>

        <div className="project-filters">

          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={
                activeFilter === filter
                  ? "project-filter active"
                  : "project-filter"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}

        </div>

        <div className="projects-grid">

          {filteredProjects.map((project) => (
            <article
              className="project-card"
              key={project.id}
            >

              <div className="project-image-placeholder">

                <span className="project-image-label">
                  PROJECT IMAGE
                </span>

                <span className="project-category">
                  {project.category}
                </span>

              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <div className="project-meta">
                  <span>
                    Location
                    <strong>{project.location}</strong>
                  </span>

                  <span>
                    Capacity
                    <strong>{project.capacity}</strong>
                  </span>
                </div>

                <p>{project.description}</p>

                <Link
                  to="/contact"
                  className="project-link"
                >
                  Discuss Your Project
                  <span>→</span>
                </Link>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}

export default ProjectShowcase;