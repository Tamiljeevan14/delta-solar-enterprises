import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";
import "./Solutions.css";

function Solutions() {
  return (
    <main className="solutions-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="Solar Solutions"
        description="Explore residential, commercial, industrial, agricultural, on-grid, off-grid and hybrid solar energy solutions from Delta Enterprises & Solar Power Solution."
        keywords="solar solutions, residential solar, commercial solar, industrial solar, agricultural solar, on-grid solar, off-grid solar, hybrid solar, battery solar, Delta Solar"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="solutions-hero">
        <div className="solutions-container">

          <ScrollReveal direction="up">

            <span className="solutions-eyebrow">
              SOLAR SOLUTIONS
            </span>

            <h1>
              Solar Solutions for
              <span>Every Energy Need</span>
            </h1>

            <p>
              Explore solar energy solutions designed for homes,
              businesses, industries and agricultural applications.
            </p>

          </ScrollReveal>

        </div>
      </section>


      {/* =========================================
          SOLUTIONS OVERVIEW
      ========================================= */}

      <section className="solutions-overview">

        <div className="solutions-container">

          <ScrollReveal direction="up">

            <div className="solutions-section-heading">

              <span className="solutions-section-tag">
                OUR SOLUTIONS
              </span>

              <h2>
                Choose the Right Solar Solution
              </h2>

              <p>
                Different properties have different energy
                requirements. Explore solutions based on your
                application and energy needs.
              </p>

            </div>

          </ScrollReveal>


          {/* =========================================
              SOLUTION CARDS
          ========================================= */}

          <div className="solutions-grid">

            <ScrollReveal direction="up" delay={0}>

              <article className="solution-card">

                <span className="solution-number">
                  01
                </span>

                <h3>
                  Residential Solar
                </h3>

                <p>
                  Solar solutions designed to help homes reduce
                  their dependence on conventional electricity
                  and move towards cleaner energy.
                </p>

                <Link
                  to="/contact"
                  className="solution-link"
                >
                  Explore Solution →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={100}>

              <article className="solution-card">

                <span className="solution-number">
                  02
                </span>

                <h3>
                  Commercial Solar
                </h3>

                <p>
                  Solar energy solutions for commercial properties
                  looking to manage energy usage and support
                  long-term sustainability.
                </p>

                <Link
                  to="/contact"
                  className="solution-link"
                >
                  Explore Solution →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={200}>

              <article className="solution-card">

                <span className="solution-number">
                  03
                </span>

                <h3>
                  Industrial Solar
                </h3>

                <p>
                  Solar solutions designed around the energy
                  requirements of industrial facilities and
                  larger operations.
                </p>

                <Link
                  to="/contact"
                  className="solution-link"
                >
                  Explore Solution →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={300}>

              <article className="solution-card">

                <span className="solution-number">
                  04
                </span>

                <h3>
                  Agricultural Solar
                </h3>

                <p>
                  Solar energy options for agricultural applications,
                  helping support energy requirements in farming
                  environments.
                </p>

                <Link
                  to="/contact"
                  className="solution-link"
                >
                  Explore Solution →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={400}>

              <article className="solution-card">

                <span className="solution-number">
                  05
                </span>

                <h3>
                  On-Grid Solar
                </h3>

                <p>
                  Grid-connected solar systems designed for
                  properties that remain connected to the
                  electricity grid.
                </p>

                <Link
                  to="/contact"
                  className="solution-link"
                >
                  Explore Solution →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={500}>

              <article className="solution-card">

                <span className="solution-number">
                  06
                </span>

                <h3>
                  Off-Grid Solar
                </h3>

                <p>
                  Solar solutions designed for applications that
                  require greater energy independence from the
                  conventional grid.
                </p>

                <Link
                  to="/contact"
                  className="solution-link"
                >
                  Explore Solution →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={600}>

              <article className="solution-card">

                <span className="solution-number">
                  07
                </span>

                <h3>
                  Hybrid Solar &amp; Battery
                </h3>

                <p>
                  Solar and battery-based solutions designed to
                  combine renewable generation with energy storage.
                </p>

                <Link
                  to="/contact"
                  className="solution-link"
                >
                  Explore Solution →
                </Link>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="solutions-cta">

        <div className="solutions-container">

          <ScrollReveal direction="up">

            <div className="solutions-cta-content">

              <span className="solutions-section-tag">
                GET STARTED
              </span>

              <h2>
                Not Sure Which Solution Fits You?
              </h2>

              <p>
                Share your requirements and explore a solar
                solution based on your property and energy needs.
              </p>

              <Link
                to="/contact"
                className="solutions-cta-button"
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

export default Solutions;