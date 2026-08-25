import "./WhyChooseUs.css";

function WhyChooseUs() {
  const reasons = [
    {
      number: "01",
      icon: "✓",
      title: "Quality Components",
      description:
        "We focus on dependable components and carefully selected solutions for long-term solar performance.",
    },
    {
      number: "02",
      icon: "⚙",
      title: "Expert Engineering",
      description:
        "Solutions are planned around the property's energy requirements, site conditions and usage patterns.",
    },
    {
      number: "03",
      icon: "✦",
      title: "Customized Solutions",
      description:
        "Every property has different energy needs, so our approach is tailored rather than one-size-fits-all.",
    },
    {
      number: "04",
      icon: "⌂",
      title: "Professional Installation",
      description:
        "A structured installation approach helps ensure the solar system is set up with care and attention to detail.",
    },
    {
      number: "05",
      icon: "↔",
      title: "Transparent Approach",
      description:
        "We aim to keep the consultation and solution process clear, straightforward and easy to understand.",
    },
    {
      number: "06",
      icon: "↗",
      title: "Reliable After-Sales Support",
      description:
        "Our relationship doesn't end with installation. We remain available for ongoing support and assistance.",
    },
  ];

  return (
    <section className="why-section">
      <div className="why-container">

        <div className="why-heading">
          <span className="section-eyebrow">
            WHY DELTA SOLAR
          </span>

          <h2>
            Built on Quality.
            <span>Driven by Trust.</span>
          </h2>

          <p>
            Choosing a solar partner is about more than installing
            panels. It is about finding a team that understands your
            energy requirements and works towards a reliable solution.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason) => (
            <article
              className="why-card"
              key={reason.number}
            >
              <div className="why-card-top">
                <span className="why-number">
                  {reason.number}
                </span>

                <span className="why-icon">
                  {reason.icon}
                </span>
              </div>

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