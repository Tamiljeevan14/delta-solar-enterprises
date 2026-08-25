import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";
import "./Services.css";

function Services() {
  return (
    <main className="services-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="Solar Services"
        description="Explore solar consultation, site assessment, system planning, project support, solar guidance and energy planning services from Delta Enterprises & Solar Power Solution."
        keywords="solar services, solar consultation, solar site assessment, solar system planning, solar project support, solar guidance, energy planning, solar installation"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="services-hero">

        <div className="services-container">

          <ScrollReveal direction="up">

            <span className="services-eyebrow">
              OUR SERVICES
            </span>

            <h1>
              Complete Solar Support
              <span>From Planning to Project</span>
            </h1>

            <p>
              Explore practical solar services designed to support
              your energy requirements from initial consultation
              through project planning and implementation.
            </p>

          </ScrollReveal>

        </div>

      </section>


      {/* =========================================
          SERVICES OVERVIEW
      ========================================= */}

      <section className="services-overview">

        <div className="services-container">

          <ScrollReveal direction="up">

            <div className="services-section-heading">

              <span className="services-section-tag">
                WHAT WE DO
              </span>

              <h2>
                Solar Services Built Around Your Needs
              </h2>

              <p>
                Every solar project has different requirements.
                Our services focus on understanding your needs
                and helping you explore the right approach.
              </p>

            </div>

          </ScrollReveal>


          <div className="services-grid">

            {/* Service 01 */}

            <ScrollReveal direction="up" delay={0}>

              <article className="service-card">

                <span className="service-number">
                  01
                </span>

                <h3>
                  Solar Consultation
                </h3>

                <p>
                  Discuss your electricity requirements, property
                  type and solar goals to understand suitable options.
                </p>

              </article>

            </ScrollReveal>


            {/* Service 02 */}

            <ScrollReveal direction="up" delay={100}>

              <article className="service-card">

                <span className="service-number">
                  02
                </span>

                <h3>
                  Site Assessment
                </h3>

                <p>
                  Understand available installation space and
                  important site conditions before planning a system.
                </p>

              </article>

            </ScrollReveal>


            {/* Service 03 */}

            <ScrollReveal direction="up" delay={200}>

              <article className="service-card">

                <span className="service-number">
                  03
                </span>

                <h3>
                  System Planning
                </h3>

                <p>
                  Explore a solar system approach based on your
                  property's energy requirements and application.
                </p>

              </article>

            </ScrollReveal>


            {/* Service 04 */}

            <ScrollReveal direction="up" delay={300}>

              <article className="service-card">

                <span className="service-number">
                  04
                </span>

                <h3>
                  Project Support
                </h3>

                <p>
                  Get practical support and guidance throughout
                  the different stages of your solar project.
                </p>

              </article>

            </ScrollReveal>


            {/* Service 05 */}

            <ScrollReveal direction="up" delay={400}>

              <article className="service-card">

                <span className="service-number">
                  05
                </span>

                <h3>
                  Solar Guidance
                </h3>

                <p>
                  Understand solar options, system types and
                  important considerations before making decisions.
                </p>

              </article>

            </ScrollReveal>


            {/* Service 06 */}

            <ScrollReveal direction="up" delay={500}>

              <article className="service-card">

                <span className="service-number">
                  06
                </span>

                <h3>
                  Energy Planning
                </h3>

                <p>
                  Explore renewable energy options that align
                  with your property's long-term energy goals.
                </p>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          PROCESS
      ========================================= */}

      <section className="services-process">

        <div className="services-container">

          <ScrollReveal direction="up">

            <div className="services-section-heading">

              <span className="services-section-tag">
                OUR APPROACH
              </span>

              <h2>
                A Simple Solar Journey
              </h2>

              <p>
                We keep the process straightforward so you can
                understand your options before moving forward.
              </p>

            </div>

          </ScrollReveal>


          <div className="services-process-grid">

            {/* Step 01 */}

            <ScrollReveal direction="up" delay={0}>

              <article className="services-process-step">

                <span>
                  STEP 01
                </span>

                <h3>
                  Understand
                </h3>

                <p>
                  Tell us about your property, electricity usage
                  and solar requirements.
                </p>

              </article>

            </ScrollReveal>


            {/* Step 02 */}

            <ScrollReveal direction="up" delay={120}>

              <article className="services-process-step">

                <span>
                  STEP 02
                </span>

                <h3>
                  Assess
                </h3>

                <p>
                  Review the property and important requirements
                  for a suitable solar approach.
                </p>

              </article>

            </ScrollReveal>


            {/* Step 03 */}

            <ScrollReveal direction="up" delay={240}>

              <article className="services-process-step">

                <span>
                  STEP 03
                </span>

                <h3>
                  Plan
                </h3>

                <p>
                  Explore system options based on your energy
                  needs and project requirements.
                </p>

              </article>

            </ScrollReveal>


            {/* Step 04 */}

            <ScrollReveal direction="up" delay={360}>

              <article className="services-process-step">

                <span>
                  STEP 04
                </span>

                <h3>
                  Move Forward
                </h3>

                <p>
                  Once the requirements are clear, proceed with
                  the next stage of your solar project.
                </p>

              </article>

            </ScrollReveal>

          </div>

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="services-cta">

        <div className="services-container">

          <ScrollReveal direction="up">

            <div className="services-cta-content">

              <span className="services-section-tag">
                GET STARTED
              </span>

              <h2>
                Ready to Explore Solar?
              </h2>

              <p>
                Share your requirements and let us help you
                understand the next step for your solar project.
              </p>

              <Link
                to="/contact"
                className="services-cta-button"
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

export default Services;