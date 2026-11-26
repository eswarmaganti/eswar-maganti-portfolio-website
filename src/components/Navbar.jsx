import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Menu, X, Download } from "lucide-react";
import { GithubIcon } from "./icons.jsx";
import { personalInfo } from "../data/index.js";

const navLinks = [
  { label: "About", to: "about" },
  { label: "Skills", to: "skills" },
  { label: "Experience", to: "experience" },
  { label: "Projects", to: "projects" },
  { label: "Certifications", to: "certifications" },
  { label: "Contact", to: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark-900/95 backdrop-blur-md border-b border-dark-700/50 shadow-xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="section-container">
        <nav className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            to="hero"
            smooth
            duration={500}
            className="cursor-pointer font-display font-bold text-lg text-white hover:text-accent-400 transition-colors"
          >
            M<span className="text-accent-500">E</span>K
            <span className="text-accent-500">.</span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-70}
                  spy
                  activeClass="text-accent-400"
                  className="cursor-pointer px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-dark-700/50"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.resume}
              download
              className="hidden md:inline-flex items-center gap-2 bg-accent-600 hover:bg-accent-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-accent-500/25"
            >
              <Download size={15} />
              Resume
            </a>
            <button
              className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-dark-700/50 transition-colors"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark-900/98 backdrop-blur-md border-t border-dark-700/50">
          <ul className="section-container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-70}
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer block px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-dark-700/60 rounded-xl transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={personalInfo.resume}
                download
                className="btn-primary w-full justify-center text-sm py-2.5"
              >
                <Download size={15} />
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
