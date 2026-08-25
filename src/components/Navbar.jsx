import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Sun, Moon } from "lucide-react";

import logo from "../assets/delta-logo.jpeg";
import { useTheme } from "../context/ThemeContext.jsx";

import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleThemeToggle = () => {
    toggleTheme();
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Solutions", path: "/solutions" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Solar Savings", path: "/solar-savings" },
    { name: "Why Delta Solar", path: "/why-delta-solar" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* =========================================
            LOGO
        ========================================= */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >

          <div className="navbar-logo-mark">

            <img
              src={logo}
              alt="Delta Enterprises"
            />

          </div>

          <div className="navbar-logo-text">

            <strong>
              DELTA ENTERPRISES
            </strong>

            <small>
              AND SOLAR POWER SOLUTION
            </small>

          </div>

        </Link>


        {/* =========================================
            NAVIGATION
        ========================================= */}

        <nav
          className={`navbar-links ${
            menuOpen ? "open" : ""
          }`}
        >

          {navItems.map((item) => (

            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-link ${
                  isActive ? "active" : ""
                }`
              }
              onClick={closeMenu}
            >
              {item.name}
            </NavLink>

          ))}


          {/* =========================================
              MOBILE THEME TOGGLE
          ========================================= */}

          <button
            type="button"
            className="theme-toggle mobile-theme-toggle"
            onClick={handleThemeToggle}
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
            title={
              theme === "light"
                ? "Dark Mode"
                : "Light Mode"
            }
          >

            {theme === "light" ? (
              <Moon size={18} />
            ) : (
              <Sun size={18} />
            )}

            <span>
              {theme === "light"
                ? "Dark Mode"
                : "Light Mode"}
            </span>

          </button>


          {/* =========================================
              MOBILE QUOTE
          ========================================= */}

          <Link
            to="/contact"
            className="mobile-quote-button"
            onClick={closeMenu}
          >
            Get a Free Quote
          </Link>

        </nav>


        {/* =========================================
            DESKTOP ACTIONS
        ========================================= */}

        <div className="navbar-actions">

          {/* Theme Toggle */}

          <button
            type="button"
            className="theme-toggle desktop-theme-toggle"
            onClick={handleThemeToggle}
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
            title={
              theme === "light"
                ? "Dark Mode"
                : "Light Mode"
            }
          >

            <span className="theme-toggle-icon">

              {theme === "light" ? (
                <Moon size={18} />
              ) : (
                <Sun size={18} />
              )}

            </span>

            <span className="theme-toggle-label">

              {theme === "light"
                ? "Dark"
                : "Light"}

            </span>

          </button>


          {/* Quote */}

          <Link
            to="/contact"
            className="navbar-cta"
          >
            Get a Free Quote
          </Link>

        </div>


        {/* =========================================
            MOBILE MENU
        ========================================= */}

        <button
          type="button"
          className={`menu-toggle ${
            menuOpen ? "active" : ""
          }`}
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >

          <span></span>
          <span></span>
          <span></span>

        </button>

      </div>

    </header>
  );
}

export default Navbar;