import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";
import "./Home.css";

import heroImage from "../assets/hero.jpg";

function Home() {
  return (
    <main className="home-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="Solar Energy Solutions"
        description="Delta Enterprises & Solar Power Solution provides reliable and customized solar energy solutions for residential, commercial, industrial and agricultural applications."
        keywords="solar energy, solar power solution, solar installation, residential solar, commercial solar, industrial solar, agricultural solar, solar solutions, Delta Enterprises"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="home-hero">

        <div className="home-hero-glow home-hero-glow-one"></div>
        <div className="home-hero-glow home-hero-glow-two"></div>

        <div className="home-container">

          <div className="home-hero-grid">

            <ScrollReveal direction="left">

              <div className="home-hero-content">

                <div className="home-hero-label">
                  <span className="home-live-dot"></span>
                  SOLAR ENERGY & RENEWABLE SOLUTIONS
                </div>

                <h1>
                  Power Your Future.
                  <span>Think Solar.</span>
                </h1>

                <p>
                  Reliable, efficient and customized solar solutions
                  designed around your energy needs — from homes and
                  businesses to industrial and agricultural applications.
                </p>


                <div className="home-hero-actions">

                  <Link
                    to="/contact"
                    className="home-primary-button"
                  >
                    Get a Free Quote
                    <span>↗</span>
                  </Link>

                  <Link
                    to="/solutions"
                    className="home-secondary-button"
                  >
                    Explore Solutions
                  </Link>

                </div>


                {/* Hero mini stats */}

                <div className="home-hero-stats">

                  <div className="home-hero-stat">

                    <strong>
                      01
                    </strong>

                    <span>
                      Smart<br />
                      Solutions
                    </span>

                  </div>


                  <div className="home-hero-stat">

                    <strong>
                      02
                    </strong>

                    <span>
                      Clean<br />
                      Energy
                    </span>

                  </div>


                  <div className="home-hero-stat">

                    <strong>
                      03
                    </strong>

                    <span>
                      Long-Term<br />
                      Value
                    </span>

                  </div>

                </div>

              </div>

            </ScrollReveal>


            {/* =========================================
                HERO VISUAL
            ========================================= */}

            <ScrollReveal
              direction="right"
              delay={150}
            >

              <div className="home-hero-visual">

                <div className="home-image-frame">

                  <img
                    src={heroImage}
                    alt="Solar panels installed on a modern property"
                    className="home-hero-image"
                  />


                  <div className="home-image-overlay"></div>


                  {/* Top floating card */}

                  <div className="home-floating-card home-floating-top">

                    <span className="home-floating-icon">
                      ☀
                    </span>

                    <div>

                      <strong>
                        Clean Energy
                      </strong>

                      <small>
                        Powered by the Sun
                      </small>

                    </div>

                  </div>


                  {/* Bottom floating card */}

                  <div className="home-floating-card home-floating-bottom">

                    <span className="home-energy-ring">
                      ⚡
                    </span>

                    <div>

                      <strong>
                        Smart Power
                      </strong>

                      <small>
                        Built for Tomorrow
                      </small>

                    </div>

                  </div>


                  {/* Center solar mark */}

                  <div className="home-solar-mark">

                    <span>
                      ☀
                    </span>

                  </div>

                </div>

              </div>

            </ScrollReveal>

          </div>

        </div>


        {/* Bottom scroll indicator */}

        <div className="home-scroll-indicator">

          <span>
            SCROLL TO EXPLORE
          </span>

          <i></i>

        </div>

      </section>


      {/* =========================================
          ENERGY STATEMENT
      ========================================= */}

      <section className="home-energy-strip">

        <div className="home-container">

          <div className="home-energy-strip-inner">

            <div className="home-energy-intro">

              <span>
                WHY SOLAR
              </span>

              <strong>
                A smarter way to think about energy.
              </strong>

            </div>


            <div className="home-energy-points">

              <div>
                <strong>
                  CLEAN
                </strong>

                <span>
                  Renewable energy
                </span>
              </div>

              <div>
                <strong>
                  SMART
                </strong>

                <span>
                  Practical solutions
                </span>
              </div>

              <div>
                <strong>
                  FUTURE
                </strong>

                <span>
                  Sustainable power
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          WHY SOLAR
      ========================================= */}

      <section className="home-intro">

        <div className="home-container">

          <ScrollReveal direction="up">

            <div className="home-section-heading home-heading-wide">

              <span className="home-section-tag">
                WHY SOLAR
              </span>

              <h2>
                Energy should work
                <span>smarter for you.</span>
              </h2>

              <p>
                Solar energy can help properties reduce dependence
                on conventional electricity while supporting a cleaner,
                more sustainable energy future.
              </p>

            </div>

          </ScrollReveal>


          <div className="home-feature-grid">

            <ScrollReveal
              direction="up"
              delay={0}
            >

              <article className="home-feature-card">

                <div className="home-card-top">

                  <span className="home-feature-number">
                    01
                  </span>

                  <span className="home-card-arrow">
                    ↗
                  </span>

                </div>

                <h3>
                  Reliable
                </h3>

                <p>
                  Dependable solar solutions designed around
                  your property's actual energy requirements.
                </p>

                <Link to="/solutions">
                  Explore Solutions
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal
              direction="up"
              delay={120}
            >

              <article className="home-feature-card home-feature-featured">

                <div className="home-card-top">

                  <span className="home-feature-number">
                    02
                  </span>

                  <span className="home-card-arrow">
                    ↗
                  </span>

                </div>

                <h3>
                  Customized
                </h3>

                <p>
                  Solar systems planned according to your property,
                  energy usage and available space.
                </p>

                <Link to="/services">
                  View Services
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal
              direction="up"
              delay={240}
            >

              <article className="home-feature-card">

                <div className="home-card-top">

                  <span className="home-feature-number">
                    03
                  </span>

                  <span className="home-card-arrow">
                    ↗
                  </span>

                </div>

                <h3>
                  Sustainable
                </h3>

                <p>
                  Clean energy solutions that support long-term
                  sustainability and responsible energy usage.
                </p>

                <Link to="/why-delta-solar">
                  Why Delta Solar
                </Link>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          WHY DELTA
      ========================================= */}

      <section className="home-why">

        <div className="home-container">

          <div className="home-why-grid">

            <ScrollReveal direction="left">

              <div className="home-why-content">

                <div className="home-why-label">
                  <span>
                    DELTA SOLAR
                  </span>

                  <i></i>

                  <span>
                    OUR APPROACH
                  </span>
                </div>

                <h2>
                  Solar solutions
                  <span>built around you.</span>
                </h2>

                <p>
                  Every property has different energy requirements.
                  Our approach focuses on understanding those
                  requirements before exploring the right solar solution.
                </p>

                <Link
                  to="/about"
                  className="home-outline-link"
                >
                  Learn More About Us
                  <span>→</span>
                </Link>

              </div>

            </ScrollReveal>


            <div className="home-benefits">

              <ScrollReveal
                direction="right"
                delay={0}
              >

                <article className="home-benefit">

                  <span>
                    01
                  </span>

                  <div>

                    <h3>
                      Energy Efficiency
                    </h3>

                    <p>
                      Make better use of available solar energy
                      and support efficient electricity usage.
                    </p>

                  </div>

                  <b>
                    ↗
                  </b>

                </article>

              </ScrollReveal>


              <ScrollReveal
                direction="right"
                delay={120}
              >

                <article className="home-benefit">

                  <span>
                    02
                  </span>

                  <div>

                    <h3>
                      Flexible Solutions
                    </h3>

                    <p>
                      Solutions for residential, commercial,
                      industrial and agricultural applications.
                    </p>

                  </div>

                  <b>
                    ↗
                  </b>

                </article>

              </ScrollReveal>


              <ScrollReveal
                direction="right"
                delay={240}
              >

                <article className="home-benefit">

                  <span>
                    03
                  </span>

                  <div>

                    <h3>
                      Long-Term Value
                    </h3>

                    <p>
                      Solar energy can support long-term energy
                      planning and sustainability goals.
                    </p>

                  </div>

                  <b>
                    ↗
                  </b>

                </article>

              </ScrollReveal>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          SERVICES
      ========================================= */}

      <section className="home-services">

        <div className="home-container">

          <ScrollReveal direction="up">

            <div className="home-section-heading">

              <span className="home-section-tag">
                WHAT WE DO
              </span>

              <h2>
                Complete solar support.
              </h2>

              <p>
                From understanding your requirements to planning
                the right approach, we help simplify your solar journey.
              </p>

            </div>

          </ScrollReveal>


          <div className="home-services-grid">

            <ScrollReveal delay={0}>

              <article className="home-service-card">

                <span>
                  01
                </span>

                <div className="home-service-line"></div>

                <h3>
                  Solar Consultation
                </h3>

                <p>
                  Understand your energy requirements and explore
                  suitable solar options.
                </p>

                <Link to="/services">
                  Learn More →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal delay={100}>

              <article className="home-service-card">

                <span>
                  02
                </span>

                <div className="home-service-line"></div>

                <h3>
                  System Planning
                </h3>

                <p>
                  Solar solutions planned around your property,
                  available space and energy needs.
                </p>

                <Link to="/services">
                  Learn More →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal delay={200}>

              <article className="home-service-card">

                <span>
                  03
                </span>

                <div className="home-service-line"></div>

                <h3>
                  Project Support
                </h3>

                <p>
                  Support for residential, commercial, industrial
                  and agricultural solar requirements.
                </p>

                <Link to="/services">
                  Learn More →
                </Link>

              </article>

            </ScrollReveal>


            <ScrollReveal delay={300}>

              <article className="home-service-card">

                <span>
                  04
                </span>

                <div className="home-service-line"></div>

                <h3>
                  Solar Guidance
                </h3>

                <p>
                  Get practical guidance to understand your solar
                  options and next steps.
                </p>

                <Link to="/services">
                  Learn More →
                </Link>

              </article>

            </ScrollReveal>

          </div>


          <div className="home-centered-link">

            <Link
              to="/services"
              className="home-text-link"
            >
              View All Services
              <span>→</span>
            </Link>

          </div>

        </div>

      </section>


      {/* =========================================
          PROJECTS
      ========================================= */}

      <section className="home-projects">

        <div className="home-container">

          <ScrollReveal direction="up">

            <div className="home-project-heading-row">

              <div className="home-section-heading">

                <span className="home-section-tag">
                  SOLAR PROJECTS
                </span>

                <h2>
                  Built for different
                  <span>energy needs.</span>
                </h2>

                <p>
                  Explore the types of solar projects Delta Solar
                  Enterprises can support.
                </p>

              </div>

              <Link
                to="/projects"
                className="home-outline-link home-project-link"
              >
                Explore Projects
                <span>↗</span>
              </Link>

            </div>

          </ScrollReveal>


          <div className="home-project-grid">

            <ScrollReveal delay={0}>

              <article className="home-project-item">

                <div className="home-project-number">
                  01
                </div>

                <div>

                  <h3>
                    Residential
                  </h3>

                  <p>
                    Solar solutions for homes and residential properties.
                  </p>

                </div>

                <span className="home-project-arrow">
                  ↗
                </span>

              </article>

            </ScrollReveal>


            <ScrollReveal delay={100}>

              <article className="home-project-item">

                <div className="home-project-number">
                  02
                </div>

                <div>

                  <h3>
                    Commercial
                  </h3>

                  <p>
                    Solar solutions for commercial properties and businesses.
                  </p>

                </div>

                <span className="home-project-arrow">
                  ↗
                </span>

              </article>

            </ScrollReveal>


            <ScrollReveal delay={200}>

              <article className="home-project-item">

                <div className="home-project-number">
                  03
                </div>

                <div>

                  <h3>
                    Industrial
                  </h3>

                  <p>
                    Solar solutions for larger industrial operations.
                  </p>

                </div>

                <span className="home-project-arrow">
                  ↗
                </span>

              </article>

            </ScrollReveal>


            <ScrollReveal delay={300}>

              <article className="home-project-item">

                <div className="home-project-number">
                  04
                </div>

                <div>

                  <h3>
                    Agricultural
                  </h3>

                  <p>
                    Solar energy options for agricultural applications.
                  </p>

                </div>

                <span className="home-project-arrow">
                  ↗
                </span>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          SOLAR SAVINGS
      ========================================= */}

      <section className="home-savings">

        <div className="home-container">

          <div className="home-savings-grid">

            <ScrollReveal direction="left">

              <div className="home-savings-content">

                <span className="home-section-tag">
                  SOLAR SAVINGS
                </span>

                <h2>
                  Make your energy
                  <span>work smarter.</span>
                </h2>

                <p>
                  Solar can help you make better use of renewable
                  energy while supporting long-term electricity
                  planning.
                </p>

                <Link
                  to="/solar-savings"
                  className="home-outline-link"
                >
                  Explore Solar Savings
                  <span>→</span>
                </Link>

              </div>

            </ScrollReveal>


            <ScrollReveal
              direction="right"
              delay={150}
            >

              <div className="home-savings-card">

                <div className="home-savings-card-top">

                  <span>
                    CLEAN ENERGY
                  </span>

                  <strong>
                    ☀
                  </strong>

                </div>

                <div className="home-savings-orbit">

                  <div className="home-orbit-core">
                    ⚡
                  </div>

                </div>

                <div className="home-savings-card-bottom">

                  <strong>
                    Powered by sunlight.
                  </strong>

                  <p>
                    A cleaner approach to your property's
                    long-term energy needs.
                  </p>

                </div>

              </div>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="home-cta">

        <div className="home-cta-glow"></div>

        <div className="home-container">

          <ScrollReveal direction="up">

            <div className="home-cta-content">

              <span className="home-section-tag">
                TAKE THE NEXT STEP
              </span>

              <h2>
                Ready to explore
                <span>solar?</span>
              </h2>

              <p>
                Tell us about your property and energy requirements
                and take the first step towards a smarter energy future.
              </p>

              <Link
                to="/contact"
                className="home-cta-button"
              >
                Get a Free Quote
                <span>↗</span>
              </Link>

            </div>

          </ScrollReveal>

        </div>

      </section>

    </main>
  );
}

export default Home;