import "./WhySolar.css";

function WhySolar() {
  const benefits = [
    {
      number: "01",
      title: "Reduce Electricity Costs",
      description:
        "Generate your own renewable electricity and reduce your dependence on conventional grid power.",
    },
    {
      number: "02",
      title: "Generate Clean Energy",
      description:
        "Use sunlight to generate renewable electricity and support a cleaner energy future.",
    },
    {
      number: "03",
      title: "Reduce Carbon Footprint",
      description:
        "Solar energy can help reduce reliance on conventional energy sources and associated emissions.",
    },
    {
      number: "04",
      title: "Energy Independence",
      description:
        "Generate power closer to where it is consumed and improve your property's energy resilience.",
    },
    {
      number: "05",
      title: "Long-Term Value",
      description:
        "A well-designed solar system can provide value over its operating life while supporting energy needs.",
    },
    {
      number: "06",
      title: "Sustainable Future",
      description:
        "Choose a cleaner energy source today and contribute towards a more sustainable tomorrow.",
    },
  ];

  return (
    <section className="why-solar-section">
      <div className="why-solar-container">

        <div className="why-solar-intro">

          <div>
            <span className="section-eyebrow">
              WHY GO SOLAR?
            </span>

            <h2>
              A Smarter Choice for
              <span>a Cleaner Future.</span>
            </h2>
          </div>

          <p>
            Solar energy offers more than an alternative source of
            electricity. It can help properties take greater control
            of their energy needs while supporting a cleaner future.
          </p>

        </div>

        <div className="why-solar-grid">

          {benefits.map((benefit) => (
            <article
              className="why-solar-card"
              key={benefit.number}
            >
              <span className="why-solar-number">
                {benefit.number}
              </span>

              <div className="why-solar-content">

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

              </div>

              <span className="why-solar-arrow">
                ↗
              </span>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhySolar;