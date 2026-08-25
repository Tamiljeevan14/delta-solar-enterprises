import { Link } from "react-router-dom";
import "./SolutionsSection.css";

function SolutionsSection() {
  const solutions = [
    {
      number: "01",
      title: "Residential Solar",
      description:
        "Customized solar solutions designed to help homes generate clean energy and manage electricity costs.",
    },
    {
      number: "02",
      title: "Commercial Solar",
      description:
        "Reliable solar systems designed for businesses looking to improve energy efficiency and reduce operating costs.",
    },
    {
      number: "03",
      title: "Industrial Solar",
      description:
        "Scalable solar solutions for industrial energy requirements with a focus on efficiency and reliability.",
    },
    {
      number: "04",
      title: "Agricultural Solar",
      description:
        "Solar energy solutions designed to support agricultural operations and their changing energy needs.",
    },
    {
      number: "05",
      title: "On-Grid Solar",
      description:
        "Grid-connected solar systems designed to help properties generate and use renewable electricity.",
    },
    {
      number: "06",
      title: "Off-Grid Solar",
      description:
        "Independent solar power solutions for locations requiring energy generation without relying fully on the grid.",
    },
    {
      number: "07",
      title: "Hybrid Solar & Battery",
      description:
        "Flexible solar and battery solutions designed to support energy availability and better power management.",
    },
  ];

  return (
    <section className="solutions-section">

      <div className="solutions-container">

        <div className="section-heading">

          <span className="section-eyebrow">
            OUR SOLUTIONS
          </span>

          <h2>
            Solar Solutions Built Around
            <span>Your Energy Needs</span>
          </h2>

          <p>
            From homes and businesses to industrial and agricultural
            applications, Delta Solar Enterprises provides solutions
            designed around different energy requirements.
          </p>

        </div>

        <div className="solutions-grid">

          {solutions.map((solution) => (
            <article
              className="solution-card"
              key={solution.number}
            >
              <div className="solution-card-top">
                <span className="solution-number">
                  {solution.number}
                </span>

                <span className="solution-arrow">
                  ↗
                </span>
              </div>

              <div className="solution-icon">
                ☀
              </div>

              <h3>{solution.title}</h3>

              <p>{solution.description}</p>

              <Link
                to="/contact"
                className="solution-link"
              >
                Learn More
                <span>→</span>
              </Link>
            </article>
          ))}

        </div>

      </div>

    </section>
  );
}

export default SolutionsSection;