import { Link } from "react-router-dom";
import "./Hero.css";
import solarHero from "../assets/hero.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* HERO CONTENT */}
        <div className="hero-content">

          <span className="hero-eyebrow">
            SOLAR ENERGY & RENEWABLE SOLUTIONS
          </span>

          <h1>
            Power Your Future
            <span>with Clean Solar Energy</span>
          </h1>

          <p className="hero-description">
            Reliable, efficient and customized solar solutions
            designed to reduce energy costs and build a cleaner,
            more sustainable future.
          </p>

          <div className="hero-actions">

            <Link
              to="/contact"
              className="hero-primary-button"
            >
              Get a Free Quote
            </Link>

            <Link
              to="/contact"
              className="hero-secondary-button"
            >
              Talk to a Solar Expert
            </Link>

          </div>

          <div className="hero-trust">

            <div>
              <strong>Reliable</strong>
              <span>Solar Solutions</span>
            </div>

            <div>
              <strong>Custom</strong>
              <span>Energy Systems</span>
            </div>

            <div>
              <strong>Clean</strong>
              <span>Future Focused</span>
            </div>

          </div>

        </div>

        {/* HERO IMAGE */}
        <div className="hero-visual">

          <img
            src={solarHero}
            alt="Solar panels generating clean energy"
            className="hero-image"
          />

          <div className="energy-badge">
            <span className="energy-icon">☀</span>

            <div>
              <strong>Clean Energy</strong>
              <small>Built for Tomorrow</small>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;