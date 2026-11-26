import React from "react";
import { Mail, Briefcase, GraduationCap, Bike, Mountain, Landmark, UtensilsCrossed } from "lucide-react";
import { personalInfo, stats, education } from "../data/index.js";
import profileImg from "../assets/professional.jpeg";
import hobbyImg1 from "../assets/pic-hobby.jpeg";
import hobbyImg2 from "../assets/pic-hobby2.jpeg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-dark-800/40">
      <div className="section-container">
        {/* Section header */}
        <div className="mb-14">
          <div className="accent-line" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
            About Me
          </h2>
          <p className="text-slate-400">Who I am and what drives me</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left — photo + quick facts */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl shadow-black/40">
              <img
                src={profileImg}
                alt="Eswar Krishna Maganti"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display text-white font-bold text-lg">{personalInfo.name}</p>
                <p className="text-accent-400 text-sm">{personalInfo.title}</p>
              </div>
            </div>

            {/* Quick facts */}
            <div className="card flex flex-col gap-3">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Mail size={16} className="text-accent-500 flex-shrink-0" />
                {personalInfo.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <GraduationCap size={16} className="text-accent-500 flex-shrink-0" />
                <span>{education.institution}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Briefcase size={16} className="text-accent-500 flex-shrink-0" />
                Open to full-time & consulting roles
              </div>
            </div>
          </div>

          {/* Right — bio + stats */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <div>
              <h3 className="font-display text-xl font-semibold text-white mb-4">
                Building reliable infrastructure at scale
              </h3>
              <div className="text-slate-400 leading-relaxed space-y-4 text-[15px]">
                <p>
                  I'm a Senior DevOps Engineer with over 6 years of experience designing and managing
                  cloud-native, microservices-based infrastructure across AWS and large-scale on-prem
                  environments. Currently working at Capgemini on behalf of IBM Fabric Cloud, managing
                  Kubernetes clusters across 44 global data centers.
                </p>
                <p>
                  My expertise spans Kubernetes platform engineering, Infrastructure as Code with
                  Terraform, CI/CD pipeline architecture, and observability engineering. More recently
                  I've been building AI-powered self-healing infrastructure systems — integrating
                  LangGraph and LangChain to automate incident detection and remediation workflows.
                </p>
                <p>
                  I thrive at the intersection of platform reliability and developer experience —
                  building systems that are not just highly available, but genuinely pleasant to
                  operate and extend.
                </p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-dark-800 border border-dark-600 rounded-2xl p-5 text-center hover:border-accent-500/40 transition-colors"
                >
                  <div className="font-display text-3xl font-bold text-accent-400 mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs text-slate-400 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div className="card border-l-2 border-l-accent-500">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-accent-500/10 text-accent-400 flex-shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{education.degree}</p>
                  <p className="text-slate-400 text-sm mt-0.5">{education.institution}</p>
                  <p className="text-slate-500 text-xs mt-1">{education.period} · {education.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hobbies section */}
        <div className="mt-20">
          <div className="mb-10">
            <div className="accent-line" />
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
              Beyond the Terminal
            </h3>
            <p className="text-slate-400">What I get up to when I'm not pushing code</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Left column — both images stacked */}
            <div className="flex flex-col gap-6">
              {/* Hobby image 1 */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/40 group">
                <img
                  src={hobbyImg1}
                  alt="Bike riding"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/85 via-dark-900/20 to-transparent" />
                <div className="absolute bottom-5 left-5 flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-accent-500/20 backdrop-blur-sm text-accent-400">
                    <Bike size={18} />
                  </div>
                  <span className="font-display font-semibold text-white text-sm">Bike Riding</span>
                </div>
              </div>

              {/* Hobby image 2 */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/40 group">
                <img
                  src={hobbyImg2}
                  alt="Trekking and historical architecture"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/85 via-dark-900/20 to-transparent" />
                <div className="absolute bottom-5 left-5 flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-accent-500/20 backdrop-blur-sm text-accent-400">
                    <Mountain size={18} />
                  </div>
                  <span className="font-display font-semibold text-white text-sm">Trekking</span>
                </div>
              </div>
            </div>

            {/* Right column — description cards, vertically centred */}
            <div className="flex flex-col gap-4 justify-center h-full">
              <div className="card hover:border-accent-500/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-accent-500/10 text-accent-400 flex-shrink-0">
                    <Bike size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1">Bike Riding</p>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Nothing clears the mind like an open road. I love long-distance rides
                      that take me through scenic highways and remote landscapes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card hover:border-accent-500/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-accent-500/10 text-accent-400 flex-shrink-0">
                    <Mountain size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1">Trekking</p>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      From mountain trails to forest paths — trekking keeps me grounded
                      and reminds me that the best views require effort.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card hover:border-accent-500/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-accent-500/10 text-accent-400 flex-shrink-0">
                    <Landmark size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1">Historical Architecture</p>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      I'm fascinated by the craftsmanship of ancient structures — forts,
                      temples, and monuments that have stood the test of time.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card hover:border-accent-500/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-accent-500/10 text-accent-400 flex-shrink-0">
                    <UtensilsCrossed size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm mb-1">Cooking</p>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      When I'm free, the kitchen is my lab. I enjoy experimenting with
                      new recipes — there's something deeply satisfying about crafting
                      a meal from scratch.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
