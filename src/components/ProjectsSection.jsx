import React from "react";
import { ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "./icons.jsx";
import { projects } from "../data/index.js";

const ProjectCard = ({ project }) => (
  <div className="card group flex flex-col h-full">
    {/* Top */}
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-2">
        {project.featured && (
          <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent-500/15 text-accent-400 border border-accent-500/25">
            <Star size={10} fill="currentColor" />
            Featured
          </span>
        )}
      </div>
      <div className="flex gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-slate-400 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={16} />
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-slate-400 hover:text-white transition-colors"
            aria-label="Live demo"
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>
    </div>

    <h3 className="font-display font-bold text-white text-lg mb-3 group-hover:text-accent-300 transition-colors">
      {project.title}
    </h3>

    <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">
      {project.description}
    </p>

    {/* Tags */}
    <div className="flex flex-wrap gap-2 mt-auto">
      {project.tags.map((tag) => (
        <span key={tag} className="skill-chip">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const ProjectsSection = () => (
  <section id="projects" className="py-24">
    <div className="section-container">
      {/* Header */}
      <div className="mb-14">
        <div className="accent-line" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
          Projects
        </h2>
        <p className="text-slate-400">Things I've built and explored</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}

        {/* "More on GitHub" card */}
        <a
          href="https://github.com/eswarmaganti"
          target="_blank"
          rel="noopener noreferrer"
          className="card border-dashed flex flex-col items-center justify-center gap-3 text-center hover:border-accent-500/40 group min-h-[200px]"
        >
          <div className="p-4 rounded-full bg-dark-700 group-hover:bg-accent-500/10 transition-colors">
            <GithubIcon size={28} className="text-slate-400 group-hover:text-accent-400 transition-colors" />
          </div>
          <div>
            <p className="font-semibold text-slate-300 group-hover:text-white transition-colors">
              More on GitHub
            </p>
            <p className="text-xs text-slate-500 mt-1">github.com/eswarmaganti</p>
          </div>
        </a>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
