import "./HowItWorks.css";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Consultation",
      description:
        "Understand your energy requirements, property type and goals to identify the right direction for your solar solution.",
    },
    {
      number: "02",
      title: "Site Assessment",
      description:
        "Evaluate the site and available space to understand the practical requirements for the proposed solar system.",
    },
    {
      number: "03",
      title: "System Design",
      description:
        "Develop a solution based on the property's energy needs, site conditions and selected solar configuration.",
    },
    {
      number: "04",
      title: "Installation",
      description:
        "Install the solar system with attention to system layout, electrical connections and overall workmanship.",
    },
    {
      number: "05",
      title: "Commissioning",
      description:
        "Complete the required checks and ensure the installed system is ready for operation.",
    },
    {
      number: "06",
      title: "Ongoing Support",
      description:
        "Continue supporting the system after installation with maintenance and assistance when required.",
    },
  ];

  return (
    <section className="process-section">
      <div className="process-container">

        <div className="process-heading">
          <span className="section-eyebrow">
            OUR PROCESS
          </span>

          <h2>
            From Consultation
            <span>to Clean Energy</span>
          </h2>

          <p>
            A clear and structured approach helps us understand your
            requirements and work towards the right solar solution.
          </p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <article
              className="process-step"
              key={step.number}
            >
              <div className="process-step-number">
                {step.number}
              </div>

              <div className="process-step-content">
                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>

              {index !== steps.length - 1 && (
                <div className="process-connector"></div>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;