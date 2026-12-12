
"use client";

import { useEffect, useState, type CSSProperties } from "react";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Lab", href: "#lab", id: "lab" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const resumeUrl = "/documents/Subhadip-Samanta-Resume.pdf";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Detect scroll position.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Highlight the currently visible section.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.15, 0.3, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close menu using Escape.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling while mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-navbar ${
        scrolled ? "navbar-scrolled" : ""
      } ${menuOpen ? "navbar-menu-open" : ""}`}
    >
      <div className="navbar-inner">
        {/* BRAND */}
        <a
          href="#home"
          className="navbar-brand"
          aria-label="Alpha Labs home"
          onClick={closeMenu}
        >
          <span className="navbar-logo">
            <img
              src="/images/logo.png"
              alt=""
              aria-hidden="true"
            />
          </span>

          <span className="navbar-brand-copy">
            <span className="navbar-brand-name">
              ALPHA LABS
            </span>
            <span className="navbar-brand-tagline">
              ENGINEERING THE FUTURE
            </span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="navbar-links"
          aria-label="Main navigation"
        >
          {navLinks.map((link, index) => (
            <a
              key={link.id}
              href={link.href}
              className={`navbar-link ${
                activeSection === link.id
                  ? "active"
                  : ""
              }`}
              style={
                {
                  "--link-index": index,
                } as CSSProperties
              }
            >
              {link.label}
              <span className="navbar-link-indicator" />
            </a>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="navbar-actions">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-resume-view"
          >
            VIEW CV
            <span>↗</span>
          </a>

          <a
            href={resumeUrl}
            download="Subhadip-Samanta-Resume.pdf"
            className="navbar-resume-download"
          >
            DOWNLOAD
            <span>↓</span>
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={`mobile-menu-button ${
            menuOpen ? "is-open" : ""
          }`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`mobile-nav-panel ${
          menuOpen ? "mobile-nav-visible" : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-nav-top">
          <span>ALPHA LABS / MENU</span>
          <span>001 — 007</span>
        </div>

        <nav
          className="mobile-nav-links"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link, index) => (
            <a
              key={link.id}
              href={link.href}
              className={`mobile-nav-link ${
                activeSection === link.id ? "active" : ""
              }`}
              onClick={closeMenu}
              style={
                {
                  "--link-index": index,
                } as CSSProperties
              }
            >
              <span className="mobile-nav-number">
                0{index + 1}
              </span>

              <span>{link.label}</span>

              <span className="mobile-nav-arrow">↗</span>
            </a>
          ))}
        </nav>

        <div className="mobile-nav-footer">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            VIEW RESUME ↗
          </a>

          <a
            href={resumeUrl}
            download="Subhadip-Samanta-Resume.pdf"
            onClick={closeMenu}
          >
            DOWNLOAD RESUME ↓
          </a>
        </div>

        <div className="mobile-nav-signature">
          <span>DESIGNED & BUILT BY</span>
          <strong>whiffCODE®</strong>
        </div>
      </div>
    </header>
  );
}
