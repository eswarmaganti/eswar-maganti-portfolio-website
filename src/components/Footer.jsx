import React from "react";
import { Link } from "react-scroll";
import { Mail, ArrowUp, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons.jsx";
import { personalInfo } from "../data/index.js";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-dark-700 bg-dark-900">
      <div className="section-container py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <Link
              to="hero"
              smooth
              duration={500}
              className="cursor-pointer font-display font-bold text-xl text-white hover:text-accent-400 transition-colors"
            >
              M<span className="text-accent-500">E</span>K
              <span className="text-accent-500">.</span>
            </Link>
            <p className="text-slate-500 text-xs mt-1">Senior DevOps Engineer · Bangalore</p>
          </div>

          {/* Social */}
          <div className="flex gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-dark-800 border border-dark-700 text-slate-400 hover:text-white hover:border-accent-500/40 transition-all duration-200"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-dark-800 border border-dark-700 text-slate-400 hover:text-white hover:border-accent-500/40 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-xl bg-dark-800 border border-dark-700 text-slate-400 hover:text-white hover:border-accent-500/40 transition-all duration-200"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Back to top */}
          <Link to="hero" smooth duration={500}>
            <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-accent-400 transition-colors group">
              Back to top
              <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-dark-800 text-center">
          <p className="text-slate-600 text-xs">
            © {year} Eswar Krishna Maganti. Built with{" "}
            <Heart size={10} className="inline text-accent-500 mx-0.5" fill="currentColor" />
            using React &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
