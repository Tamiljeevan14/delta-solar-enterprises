import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";
import "./WhyDeltaSolar.css";

function WhyDeltaSolar() {
  return (
    <main className="why-delta-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="Why Choose Delta Solar"
        description="Discover why customers can choose Delta Enterprises & Solar Power Solution for practical, reliable and customer-focused solar energy solutions."
        keywords="why choose Delta Solar, Delta Solar, solar company, reliable solar solutions, solar energy company, solar support, solar installation, Delta Enterprises"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="why-delta-hero">
        <div className="why-delta-container">

          <ScrollReveal direction="up">

            <span className="why-delta-eyebrow">
              WHY DELTA SOLAR
            </span>

            <h1>
              Solar Solutions Built
              <span>Around Your Needs</span>
            </h1>

            <p>
              We focus on practical solar solutions, clear
              communication and dependable support throughout
              your solar journey.
            </p>

          </ScrollReveal>

        </div>
      </section>


      {/* =========================================
          WHY CHOOSE US
      ========================================= */}

      <section className="why-delta-benefits">

        <div className="why-delta-container">

          <ScrollReveal direction="up">

            <div className="why-delta-section-heading">

              <span className="why-delta-section-tag">
                WHY CHOOSE US
              </span>

              <h2>
                What Makes Delta Solar Different
              </h2>

              <p>
                Our approach is centred around understanding your
                requirements and helping you make informed solar
                decisions.
              </p>

            </div>

          </ScrollReveal>


          <div className="why-delta-grid">

            {/* 01 */}

            <ScrollReveal direction="up" delay={0}>

              <article className="why-delta-card">

                <span>01</span>

                <h3>
                  Customer Focused
                </h3>

                <p>
                  We begin by understanding your energy needs,
                  property and expectations before recommending
                  a suitable approach.
                </p>

              </article>

            </ScrollReveal>


            {/* 02 */}

            <ScrollReveal direction="up" delay={100}>

              <article className="why-delta-card">

                <span>02</span>

                <h3>
                  Practical Solutions
                </h3>

                <p>
                  We focus on solutions that are practical for
                  your property, usage requirements and intended
                  application.
                </p>

              </article>

            </ScrollReveal>


            {/* 03 */}

            <ScrollReveal direction="up" delay={200}>

              <article className="why-delta-card">

                <span>03</span>

                <h3>
                  Clear Process
                </h3>

                <p>
                  From consultation to installation and support,
                  we aim to keep the solar journey simple and
                  easy to understand.
                </p>

              </article>

            </ScrollReveal>


            {/* 04 */}

            <ScrollReveal direction="up" delay={300}>

              <article className="why-delta-card">

                <span>04</span>

                <h3>
                  Reliable Support
                </h3>

                <p>
                  Our relationship does not end with installation.
                  We remain available to support your requirements
                  after the project.
                </p>

              </article>

            </ScrollReveal>


            {/* 05 */}

            <ScrollReveal direction="up" delay={400}>

              <article className="why-delta-card">

                <span>05</span>

                <h3>
                  Clean Energy Focus
                </h3>

                <p>
                  We help customers explore cleaner energy options
                  that can contribute towards a more sustainable
                  future.
                </p>

              </article>

            </ScrollReveal>


            {/* 06 */}

            <ScrollReveal direction="up" delay={500}>

              <article className="why-delta-card">

                <span>06</span>

                <h3>
                  Long-Term Thinking
                </h3>

                <p>
                  We consider the broader energy requirements of
                  your property rather than focusing only on the
                  initial installation.
                </p>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          OUR COMMITMENT
      ========================================= */}

      <section className="why-delta-commitment">

        <div className="why-delta-container">

          <div className="why-delta-commitment-grid">

            <ScrollReveal direction="left">

              <div className="why-delta-commitment-content">

                <span className="why-delta-section-tag">
                  OUR COMMITMENT
                </span>

                <h2>
                  Making Your Solar Journey Simpler
                </h2>

                <p>
                  Choosing solar is an important decision. Our goal
                  is to provide clear information, practical guidance
                  and support so that customers can move forward with
                  greater confidence.
                </p>

                <p>
                  Every property and energy requirement is different.
                  That is why we focus on understanding the individual
                  requirement before exploring the right solution.
                </p>

              </div>

            </ScrollReveal>


            <ScrollReveal direction="right" delay={150}>

              <div className="why-delta-commitment-highlight">

                <span className="why-delta-highlight-number">
                  01
                </span>

                <h3>
                  Understand.
                </h3>

                <h3>
                  Plan.
                </h3>

                <h3>
                  Deliver.
                </h3>

              </div>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="why-delta-cta">

        <div className="why-delta-container">

          <ScrollReveal direction="up">

            <div className="why-delta-cta-content">

              <span className="why-delta-section-tag">
                TAKE THE NEXT STEP
              </span>

              <h2>
                Ready to Explore Solar?
              </h2>

              <p>
                Tell us about your property and energy requirements
                and explore how Delta Enterprises and Solar Power
                Solution can help.
              </p>

              <Link
                to="/contact"
                className="why-delta-cta-button"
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

export default WhyDeltaSolar;