import { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "How does solar energy work?",
    answer:
      "Solar panels convert sunlight into electricity. The generated power can be used by your property, stored in batteries, or supplied to the electricity grid depending on the system type.",
  },
  {
    question: "How much solar capacity do I need?",
    answer:
      "The required capacity depends on your electricity consumption, roof area, location, and available sunlight. A proper site assessment helps determine a suitable system size.",
  },
  {
    question: "How much can solar reduce my electricity bill?",
    answer:
      "Savings depend on your system size, electricity usage, tariff, sunlight availability, and whether the system is on-grid, off-grid, or hybrid.",
  },
  {
    question: "What is the difference between on-grid and off-grid solar?",
    answer:
      "An on-grid system works with the electricity grid, while an off-grid system operates independently and generally uses battery storage. The right option depends on your energy requirements and location.",
  },
  {
    question: "What happens during a power cut?",
    answer:
      "A standard on-grid solar system normally shuts down during a grid outage for safety. Backup power during outages requires a suitable battery or hybrid/off-grid configuration.",
  },
  {
    question: "How long does solar installation take?",
    answer:
      "Installation time depends on system size, site conditions, structure requirements, approvals, and other project-specific factors.",
  },
  {
    question: "Does a solar system require maintenance?",
    answer:
      "Solar systems generally require periodic inspection and panel cleaning. Maintenance requirements can vary depending on the system, equipment, and installation environment.",
  },
  {
    question: "How long can a solar system last?",
    answer:
      "Solar components are designed for long-term operation, but the useful life and performance of each component can vary based on product quality, installation, environment, and maintenance.",
  },
  {
    question: "Can solar be installed for homes and businesses?",
    answer:
      "Yes. Solar solutions can be designed for residential, commercial, industrial, and agricultural applications based on the property's energy requirements.",
  },
  {
    question: "How can I get a solar quotation?",
    answer:
      "You can contact Delta Solar Enterprises with your basic electricity usage and property details. The team can then evaluate your requirements and provide the appropriate next steps.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="faq-container">

        <div className="faq-header">
          <span className="faq-tag">FAQ</span>

          <h2 className="faq-title">
            Frequently Asked Questions
          </h2>

          <p className="faq-description">
            Find answers to common questions about solar energy,
            installation, systems, and savings.
          </p>
        </div>

        <div className="faq-list">
          {faqData.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;