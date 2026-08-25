import { useState } from "react";
import { Link } from "react-router-dom";

import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";

import residentialImage from "../assets/Projects/residential.jpeg";
import commercialImage from "../assets/Projects/commercial.jpg";
import industrialImage from "../assets/Projects/industrial.jpg";
import agriculturalImage from "../assets/Projects/agricultural.jpg";
import solarFencingImage from "../assets/Projects/solar-fencing.jpg";
import epcSolarPowerPlantImage from "../assets/Projects/epc-solar-power-plant.jpg";
import solarStreetLightsImage from "../assets/Projects/solar-street-lights.jpg";
import hybridSolarImage from "../assets/Projects/hybrid-solar.jpg";

import "./Projects.css";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      id: 1,
      category: "Residential",
      title: "Residential Solar Project",
      description:
        "Solar solutions designed for homes and residential properties.",
      image: residentialImage,
    },

    {
      id: 2,
      category: "Commercial",
      title: "Commercial Solar Project",
      description:
        "Solar energy solutions for commercial properties and businesses.",
      image: commercialImage,
    },

    {
      id: 3,
      category: "Industrial",
      title: "Industrial Solar Project",
      description:
        "Solar solutions designed around larger industrial energy requirements.",
      image: industrialImage,
    },

    {
      id: 4,
      category: "Agricultural",
      title: "Agricultural Solar Project",
      description:
        "Solar energy solutions for agricultural and farming applications.",
      image: agriculturalImage,
    },

    {
      id: 5,
      category: "Solar Fencing",
      title: "Solar Fencing Project",
      description:
        "Reliable solar fencing solutions designed for agricultural, residential and other suitable applications.",
      image: solarFencingImage,
    },

    {
      id: 6,
      category: "EPC Solar Power Plant",
      title: "EPC Solar Power Plant Project",
      description:
        "End-to-end EPC solar power plant solutions covering project planning, execution and implementation for large-scale energy requirements.",
      image: epcSolarPowerPlantImage,
    },

    {
      id: 7,
      category: "Solar Street Lights",
      title: "Solar Street Lights Project",
      description:
        "Energy-efficient solar street lighting solutions designed for roads, public spaces, campuses and other suitable outdoor applications.",
      image: solarStreetLightsImage,
    },

    {
      id: 8,
      category: "Hybrid Solar",
      title: "Hybrid Solar Project",
      description:
        "Hybrid solar solutions designed to combine solar power with other power sources for improved energy reliability and flexibility.",
      image: hybridSolarImage,
    },
  ];

  const filters = [
    "All",
    "Residential",
    "Commercial",
    "Industrial",
    "Agricultural",
    "Solar Fencing",
    "EPC Solar Power Plant",
    "Solar Street Lights",
    "Hybrid Solar",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <main className="projects-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="Solar Projects"
        description="Explore residential, commercial, industrial, agricultural, solar fencing, EPC solar power plant, solar street lights and hybrid solar projects supported by Delta Enterprises & Solar Power Solution."
        keywords="solar projects, residential solar projects, commercial solar projects, industrial solar projects, agricultural solar projects, solar fencing projects, EPC solar power plant, solar power plant projects, solar street lights, hybrid solar projects, solar installation projects, Delta Solar"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="projects-hero">

        <div className="projects-container">

          <ScrollReveal direction="up">

            <span className="projects-eyebrow">
              OUR PROJECTS
            </span>

            <h1>
              Solar Projects Designed
              <span>For Real Energy Needs</span>
            </h1>

            <p>
              Explore the types of solar projects we can support
              across residential, commercial, industrial,
              agricultural, solar fencing, EPC, street lighting
              and hybrid solar applications.
            </p>

          </ScrollReveal>

        </div>

      </section>


      {/* =========================================
          PROJECT SHOWCASE
      ========================================= */}

      <section className="projects-showcase">

        <div className="projects-container">

          <ScrollReveal direction="up">

            <div className="projects-section-heading">

              <span className="projects-section-tag">
                PROJECT SHOWCASE
              </span>

              <h2>
                Explore Our Solar Work
              </h2>

              <p>
                Explore different types of solar projects and
                applications supported by Delta Enterprises and
                Solar Power Solution.
              </p>

            </div>

          </ScrollReveal>


          {/* =========================================
              FILTERS
          ========================================= */}

          <ScrollReveal
            direction="up"
            delay={100}
          >

            <div className="projects-filters">

              {filters.map((filter) => (

                <button
                  key={filter}
                  type="button"
                  className={`project-filter ${
                    activeFilter === filter
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveFilter(filter)
                  }
                >
                  {filter}
                </button>

              ))}

            </div>

          </ScrollReveal>


          {/* =========================================
              PROJECT CARDS
          ========================================= */}

          <div className="projects-grid">

            {filteredProjects.map(
              (project, index) => (

                <ScrollReveal
                  key={project.id}
                  direction="up"
                  delay={index * 120}
                >

                  <article className="project-card">

                    {/* Project Image */}

                    <div className="project-placeholder">

                      <img
                        src={project.image}
                        alt={`${project.category} solar project`}
                        className="project-image"
                      />

                    </div>


                    {/* Project Content */}

                    <div className="project-card-content">

                      <span className="project-category">
                        {project.category.toUpperCase()}
                      </span>

                      <h3>
                        {project.title}
                      </h3>

                      <p>
                        {project.description}
                      </p>

                    </div>

                  </article>

                </ScrollReveal>

              )
            )}

          </div>

        </div>

      </section>


      {/* =========================================
          PROJECT INFORMATION
      ========================================= */}

      <section className="projects-info">

        <div className="projects-container">

          <ScrollReveal direction="up">

            <div className="projects-info-content">

              <span className="projects-section-tag">
                VERIFIED PROJECT DATA
              </span>

              <h2>
                Real Project Information
              </h2>

              <p>
                Project photographs, locations, system capacities
                and other project information will be updated with
                verified details from the Delta Enterprises team.
              </p>

            </div>

          </ScrollReveal>

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="projects-cta">

        <div className="projects-container">

          <ScrollReveal direction="up">

            <div className="projects-cta-content">

              <span className="projects-section-tag">
                START YOUR PROJECT
              </span>

              <h2>
                Planning a Solar Project?
              </h2>

              <p>
                Tell us about your property and energy requirements
                to explore the next step.
              </p>

              <Link
                to="/contact"
                className="projects-cta-button"
              >
                Get a Free Quote
              </Link>

            </div>

          </ScrollReveal>

        </div>

      </section>

    </main>
  );
}

export default Projects;