import React, { useState } from "react";
import { MapPin, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { experiences } from "../data/index.js";

const ExperienceCard = ({ exp, index }) => {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div className="relative flex gap-6">
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className={`w-4 h-4 rounded-full border-2 mt-1.5 flex-shrink-0 z-10 ${
            exp.current
              ? "bg-accent-500 border-accent-400 shadow-lg shadow-accent-500/50"
              : "bg-dark-700 border-dark-500"
          }`}
        />
        {index < experiences.length - 1 && (
          <div className="w-px flex-1 bg-dark-600 mt-1 min-h-[40px]" />
        )}
      </div>

      {/* Card */}
      <div className="flex-1 pb-10">
        <div className="card">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="font-display font-bold text-white text-base">
                  {exp.role}
                </h3>
                {exp.current && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent-500/15 text-accent-400 border border-accent-500/25">
                    Current
                  </span>
                )}
              </div>
              <p className="text-accent-400 font-medium text-sm">{exp.company}</p>
              {exp.client && (
                <p className="text-slate-500 text-xs mt-0.5">{exp.client}</p>
              )}
            </div>
            <div className="flex flex-col items-end gap-1 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <Calendar size={12} />
                {exp.period}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={12} />
                {exp.location}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div
            className={`overflow-hidden transition-all duration-300 ${
              expanded ? "max-h-[1000px]" : "max-h-0"
            }`}
          >
            <ul className="mt-4 space-y-2.5 border-t border-dark-600 pt-4">
              {exp.highlights.map((h, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-400">
                  <span className="text-accent-500 flex-shrink-0 mt-0.5">▸</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => setExpanded((e) => !e)}
            className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 hover:text-accent-400 transition-colors"
          >
            {expanded ? (
              <>
                <ChevronUp size={14} /> Show less
              </>
            ) : (
              <>
                <ChevronDown size={14} /> Show details
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-dark-800/40">
      <div className="section-container">
        {/* Header */}
        <div className="mb-14">
          <div className="accent-line" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
            Work Experience
          </h2>
          <p className="text-slate-400">My professional journey</p>
        </div>

        <div className="max-w-3xl">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
