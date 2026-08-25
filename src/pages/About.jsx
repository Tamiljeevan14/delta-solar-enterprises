import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="About Us"
        description="Learn about Delta Enterprises & Solar Power Solution and our approach to reliable, practical and customized solar energy solutions for different energy requirements."
        keywords="about Delta Enterprises, about Delta Solar, solar company, solar energy solutions, solar power solution, renewable energy, Delta Enterprises"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="about-hero">
        <div className="about-container">

          <ScrollReveal direction="up">

            <span className="about-eyebrow">
              ABOUT US
            </span>

            <h1>
              Building a Smarter
              <span>Solar Energy Future</span>
            </h1>

            <p>
              Delta Enterprises and Solar Power Solution focuses on
              practical, reliable and customized solar energy
              solutions for different energy requirements.
            </p>

          </ScrollReveal>

        </div>
      </section>


      {/* =========================================
          INTRO
      ========================================= */}

      <section className="about-intro">

        <div className="about-container">

          <div className="about-grid">

            <ScrollReveal direction="left">

              <div className="about-content">

                <span className="about-section-tag">
                  WHO WE ARE
                </span>

                <h2>
                  Making Solar Energy Easier to Understand
                </h2>

                <p>
                  Solar energy is becoming an important part of the
                  transition towards cleaner and more sustainable
                  power. We aim to help customers understand their
                  solar options and make informed decisions.
                </p>

                <p>
                  From residential properties to commercial,
                  industrial and agricultural applications, our
                  approach focuses on understanding the individual
                  energy requirements of each project.
                </p>

              </div>

            </ScrollReveal>


            <ScrollReveal direction="right" delay={150}>

              <div className="about-highlight">

                <span>
                  ☀
                </span>

                <h3>
                  Clean Energy
                </h3>

                <p>
                  Helping customers explore renewable energy
                  solutions that support a cleaner and more
                  sustainable future.
                </p>

              </div>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          OUR APPROACH
      ========================================= */}

      <section className="about-approach">

        <div className="about-container">

          <ScrollReveal direction="up">

            <div className="about-section-heading">

              <span className="about-section-tag">
                OUR APPROACH
              </span>

              <h2>
                Simple. Practical. Customer Focused.
              </h2>

              <p>
                We believe every solar project should begin with
                understanding the customer's actual energy needs.
              </p>

            </div>

          </ScrollReveal>


          <div className="about-approach-grid">

            <ScrollReveal direction="up" delay={0}>

              <article className="about-approach-card">

                <span>
                  01
                </span>

                <h3>
                  Understand
                </h3>

                <p>
                  We start by understanding your property,
                  electricity requirements and goals.
                </p>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={120}>

              <article className="about-approach-card">

                <span>
                  02
                </span>

                <h3>
                  Plan
                </h3>

                <p>
                  We explore suitable solar options based on
                  your application and available requirements.
                </p>

              </article>

            </ScrollReveal>


            <ScrollReveal direction="up" delay={240}>

              <article className="about-approach-card">

                <span>
                  03
                </span>

                <h3>
                  Support
                </h3>

                <p>
                  We provide practical guidance throughout your
                  solar project journey.
                </p>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          MISSION
      ========================================= */}

      <section className="about-mission">

        <div className="about-container">

          <ScrollReveal direction="up">

            <div className="about-mission-content">

              <span className="about-section-tag">
                OUR MISSION
              </span>

              <h2>
                Supporting a Cleaner Energy Future
              </h2>

              <p>
                Our goal is to make solar energy solutions more
                accessible, understandable and practical for
                customers across different sectors.
              </p>


              {/* CTA */}

              <div className="about-cta">

                <h3>
                  Ready to Explore Solar?
                </h3>

                <p>
                  Tell us about your energy requirements and
                  explore the next step.
                </p>

                <Link
                  to="/contact"
                  className="about-cta-button"
                >
                  Get a Free Quote
                </Link>

              </div>

            </div>

          </ScrollReveal>

        </div>

      </section>

    </main>
  );
}

export default About;