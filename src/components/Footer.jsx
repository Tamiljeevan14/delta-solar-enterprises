import { Link } from "react-router-dom";
import logo from "../assets/delta-logo.jpeg";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* =========================
            BRAND
        ========================= */}

        <div className="footer-brand">

          <Link to="/" className="footer-logo">

            <img
              src={logo}
              alt="Delta Enterprises and Solar Power Solution"
              className="footer-logo-image"
            />

            <span className="footer-brand-name">
              DELTA ENTERPRISES
              <small>AND SOLAR POWER SOLUTION</small>
            </span>

          </Link>

          <p>
            Reliable and customized solar energy solutions
            for homes, businesses, industries and agricultural
            applications.
          </p>

          <Link
            to="/contact"
            className="footer-quote-button"
          >
            Get a Free Quote
          </Link>

        </div>

        {/* =========================
            QUICK LINKS
        ========================= */}

        <div className="footer-column">

          <h4>Quick Links</h4>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/solutions">Solutions</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/solar-savings">Solar Savings</Link>
          <Link to="/why-delta-solar">Why Delta Solar</Link>
          <Link to="/contact">Contact</Link>

        </div>

        {/* =========================
            SOLAR SOLUTIONS
        ========================= */}

        <div className="footer-column">

          <h4>Solar Solutions</h4>

          <Link to="/solutions">
            Residential Solar
          </Link>

          <Link to="/solutions">
            Commercial Solar
          </Link>

          <Link to="/solutions">
            Industrial Solar
          </Link>

          <Link to="/solutions">
            Agricultural Solar
          </Link>

          <Link to="/solar-savings">
            Solar Savings
          </Link>

        </div>

        {/* =========================
            CONTACT
        ========================= */}

        <div className="footer-column footer-contact">

          <h4>Contact</h4>

          <a href="mailto:deltasolarsolutions94@gmail.com">
            deltasolarsolutions94@gmail.com
          </a>

          <p>
            Solar Power Solutions
          </p>

          <p>
            Consultation &amp; Project Enquiries
          </p>

          <Link to="/contact" className="footer-enquiry-link">
            Send an Enquiry →
          </Link>

        </div>

      </div>

      {/* =========================
          FOOTER BOTTOM
      ========================= */}

      <div className="footer-bottom">

        <p>
          © 2026 Delta Enterprises and Solar Power Solution.
          All Rights Reserved.
        </p>

        <p>
          Clean Energy. Smarter Future.
        </p>

      </div>

    </footer>
  );
}

export default Footer;