import "./FinalCTA.css";

const FinalCTA = () => {
  return (
    <section className="final-cta">
      <div className="final-cta-container">

        <div className="final-cta-content">
          <span className="final-cta-tag">
            Start Your Solar Journey
          </span>

          <h2 className="final-cta-title">
            Ready to Make the Switch to Solar?
          </h2>

          <p className="final-cta-description">
            Explore the right solar solution for your home or business
            and take the next step toward cleaner, smarter energy.
          </p>

          <div className="final-cta-actions">
            <a href="#contact" className="final-cta-primary">
              Get a Free Quote
            </a>

            <a href="#contact" className="final-cta-secondary">
              Talk to a Solar Expert
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;