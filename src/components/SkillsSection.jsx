import React, { useState } from "react";
import { skillGroups } from "../data/index.js";

const SkillsSection = () => {
  const [active, setActive] = useState(null);

  return (
    <section id="skills" className="py-24">
      <div className="section-container">
        {/* Header */}
        <div className="mb-14">
          <div className="accent-line" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
            Technical Skills
          </h2>
          <p className="text-slate-400">Technologies and tools I work with</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className={`card cursor-default transition-all duration-300 ${
                active === group.category ? "border-accent-500/60 shadow-lg shadow-accent-500/5" : ""
              }`}
              onMouseEnter={() => setActive(group.category)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="font-display font-semibold text-white text-sm">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
