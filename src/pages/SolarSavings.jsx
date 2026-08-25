import { useState } from "react";
import { Link } from "react-router-dom";

import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";

import "./SolarSavings.css";

function SolarSavings() {
  const [monthlyBill, setMonthlyBill] = useState("");
  const [roofArea, setRoofArea] = useState("");

  const bill = Number(monthlyBill) || 0;
  const roof = Number(roofArea) || 0;

  const estimatedCapacity = Math.min(
    Math.max(bill / 1000, 1),
    roof > 0 ? roof / 100 : 10
  );

  const estimatedGeneration = estimatedCapacity * 120;

  const estimatedSavings = Math.round(
    estimatedGeneration * 6
  );

  return (
    <main className="solar-savings-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="Solar Savings Calculator"
        description="Estimate your potential solar capacity, monthly energy generation and indicative savings based on your electricity bill and available roof area."
        keywords="solar savings calculator, solar savings, solar calculator, solar energy savings, solar capacity calculator, electricity bill savings, Delta Solar"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="solar-savings-hero">
        <div className="solar-savings-container">

          <ScrollReveal direction="up">

            <span className="solar-savings-eyebrow">
              SOLAR SAVINGS
            </span>

            <h1>
              Understand Your
              <span>Solar Savings Potential</span>
            </h1>

            <p>
              Explore how solar energy may help reduce your electricity
              costs and understand the factors that influence a solar
              system's potential savings.
            </p>

          </ScrollReveal>

        </div>
      </section>


      {/* =========================================
          WHY CALCULATE
      ========================================= */}

      <section className="solar-savings-intro">

        <div className="solar-savings-container">

          <ScrollReveal direction="up">

            <div className="solar-savings-section-heading">

              <span className="solar-savings-section-tag">
                WHY SOLAR SAVINGS?
              </span>

              <h2>
                Make an Informed Solar Decision
              </h2>

              <p>
                Solar savings depend on several factors including
                electricity usage, system size, available roof area,
                location and the type of solar system.
              </p>

            </div>

          </ScrollReveal>


          <div className="solar-savings-benefits">

            <ScrollReveal direction="up" delay={0}>

              <article className="solar-savings-benefit">

                <span>01</span>

                <h3>
                  Understand Energy Usage
                </h3>

                <p>
                  Get a clearer idea of how your current electricity
                  usage relates to a potential solar system.
                </p>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={120}>

              <article className="solar-savings-benefit">

                <span>02</span>

                <h3>
                  Explore Potential Savings
                </h3>

                <p>
                  Use indicative estimates to understand the possible
                  financial impact of moving towards solar energy.
                </p>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={240}>

              <article className="solar-savings-benefit">

                <span>03</span>

                <h3>
                  Plan Your Next Step
                </h3>

                <p>
                  Use the estimate as a starting point before discussing
                  your requirements with a solar professional.
                </p>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          CALCULATOR
      ========================================= */}

      <section className="solar-savings-calculator">

        <div className="solar-savings-container">

          <ScrollReveal direction="up">

            <div className="solar-savings-calculator-content">

              <span className="solar-savings-section-tag">
                SAVINGS ESTIMATE
              </span>

              <h2>
                Estimate Your Solar Savings
              </h2>

              <p>
                Enter your basic electricity and property details to
                get an indicative solar estimate.
              </p>

              <div className="solar-savings-calculator-box">

                {/* Monthly Bill */}

                <div className="calculator-field">

                  <label htmlFor="monthlyBill">
                    Monthly Electricity Bill
                  </label>

                  <input
                    id="monthlyBill"
                    type="number"
                    min="0"
                    placeholder="Example: 3000"
                    value={monthlyBill}
                    onChange={(e) =>
                      setMonthlyBill(e.target.value)
                    }
                  />

                </div>


                {/* Roof Area */}

                <div className="calculator-field">

                  <label htmlFor="roofArea">
                    Approximate Roof Area (sq.ft)
                  </label>

                  <input
                    id="roofArea"
                    type="number"
                    min="0"
                    placeholder="Example: 1000"
                    value={roofArea}
                    onChange={(e) =>
                      setRoofArea(e.target.value)
                    }
                  />

                </div>


                {/* Results */}

                <div className="calculator-results">

                  <div className="calculator-result">

                    <span>
                      Estimated Solar Capacity
                    </span>

                    <strong>
                      {monthlyBill
                        ? `${estimatedCapacity.toFixed(1)} kW`
                        : "—"}
                    </strong>

                  </div>


                  <div className="calculator-result">

                    <span>
                      Estimated Monthly Generation
                    </span>

                    <strong>
                      {monthlyBill
                        ? `${Math.round(
                            estimatedGeneration
                          )} kWh`
                        : "—"}
                    </strong>

                  </div>


                  <div className="calculator-result">

                    <span>
                      Indicative Monthly Savings
                    </span>

                    <strong>
                      {monthlyBill
                        ? `₹${estimatedSavings.toLocaleString(
                            "en-IN"
                          )}`
                        : "—"}
                    </strong>

                  </div>

                </div>


                <p className="calculator-disclaimer">
                  This calculator provides an indicative estimate only
                  and should not be treated as a guaranteed savings figure.
                </p>

              </div>

            </div>

          </ScrollReveal>

        </div>

      </section>


      {/* =========================================
          HOW IT WORKS
      ========================================= */}

      <section className="solar-savings-process">

        <div className="solar-savings-container">

          <ScrollReveal direction="up">

            <div className="solar-savings-section-heading">

              <span className="solar-savings-section-tag">
                HOW THE ESTIMATE WORKS
              </span>

              <h2>
                What Influences Solar Savings?
              </h2>

            </div>

          </ScrollReveal>


          <div className="solar-savings-process-grid">

            <ScrollReveal direction="up" delay={0}>

              <article>

                <span>01</span>

                <h3>
                  Electricity Usage
                </h3>

                <p>
                  Your electricity consumption helps determine the
                  potential size and output requirements of a system.
                </p>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={120}>

              <article>

                <span>02</span>

                <h3>
                  Solar Capacity
                </h3>

                <p>
                  The suitable system capacity depends on your energy
                  needs and available installation conditions.
                </p>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={240}>

              <article>

                <span>03</span>

                <h3>
                  Location &amp; Sunlight
                </h3>

                <p>
                  Location and available sunlight influence the amount
                  of energy a solar system can generate.
                </p>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={360}>

              <article>

                <span>04</span>

                <h3>
                  System Type
                </h3>

                <p>
                  On-grid, off-grid and hybrid systems can have
                  different operating and financial considerations.
                </p>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          IMPORTANT NOTE
      ========================================= */}

      <section className="solar-savings-note">

        <div className="solar-savings-container">

          <ScrollReveal direction="up">

            <div className="solar-savings-note-content">

              <span className="solar-savings-section-tag">
                IMPORTANT
              </span>

              <h2>
                Estimates Are Indicative
              </h2>

              <p>
                Solar savings shown on this website are indicative
                estimates only. Actual savings can vary depending on
                system design, electricity tariffs, usage patterns,
                location, installation conditions and other factors.
              </p>

            </div>

          </ScrollReveal>

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="solar-savings-cta">

        <div className="solar-savings-container">

          <ScrollReveal direction="up">

            <div className="solar-savings-cta-content">

              <span className="solar-savings-section-tag">
                READY TO EXPLORE SOLAR?
              </span>

              <h2>
                Get a Solar Solution Based on Your Needs
              </h2>

              <p>
                Share your requirements with Delta Enterprises
                and Solar Power Solution and take the next step
                towards understanding your solar options.
              </p>

              <Link
                to="/contact"
                className="solar-savings-cta-button"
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

export default SolarSavings;