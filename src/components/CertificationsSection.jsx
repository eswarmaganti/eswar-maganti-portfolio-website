import React from "react";
import { Award, BadgeCheck } from "lucide-react";
import { certifications, awards } from "../data/index.js";

const colorMap = {
  accent: "bg-accent-500/10 border-accent-500/30 text-accent-400",
  emerald: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
  violet: "bg-violet-500/10 border-violet-500/30 text-violet-400",
  orange: "bg-orange-500/10 border-orange-500/30 text-orange-400",
};

const CertificationsSection = () => (
  <section id="certifications" className="py-24 bg-dark-800/40">
    <div className="section-container">
      {/* Header */}
      <div className="mb-14">
        <div className="accent-line" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
          Certifications & Awards
        </h2>
        <p className="text-slate-400">Recognition and professional credentials</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Certifications */}
        <div>
          <h3 className="flex items-center gap-2 font-display font-semibold text-white mb-6 text-lg">
            <BadgeCheck size={20} className="text-accent-500" />
            Certifications
          </h3>
          <div className="flex flex-col gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className={`card border flex items-start gap-4 ${colorMap[cert.color]}`}
              >
                <div className={`p-2.5 rounded-xl border flex-shrink-0 ${colorMap[cert.color]}`}>
                  <BadgeCheck size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{cert.title}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{cert.issuer}</p>
                  <p className="text-slate-500 text-xs mt-1">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div>
          <h3 className="flex items-center gap-2 font-display font-semibold text-white mb-6 text-lg">
            <Award size={20} className="text-accent-500" />
            Awards & Recognition
          </h3>
          <div className="flex flex-col gap-4">
            {awards.map((award) => (
              <div
                key={award.title}
                className="card flex items-start gap-4"
              >
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex-shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{award.title}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{award.org}</p>
                  <p className="text-slate-500 text-xs mt-1">{award.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CertificationsSection;
