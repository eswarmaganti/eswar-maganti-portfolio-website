import React, { useState } from "react";
import { Mail, MapPin, Send, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons.jsx";
import { personalInfo } from "../data/index.js";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Hi Eswar,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const contacts = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: <Phone size={18} />,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: <MapPin size={18} />,
      label: "Location",
      value: personalInfo.location,
      href: null,
    },
    {
      icon: <GithubIcon size={18} />,
      label: "GitHub",
      value: "github.com/eswarmaganti",
      href: personalInfo.github,
    },
    {
      icon: <LinkedinIcon size={18} />,
      label: "LinkedIn",
      value: "linkedin.com/in/eswar-krishna-maganti",
      href: personalInfo.linkedin,
    },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="section-container">
        {/* Header */}
        <div className="mb-14">
          <div className="accent-line" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
            Get In Touch
          </h2>
          <p className="text-slate-400">
            Have a project or opportunity? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — info */}
          <div className="flex flex-col gap-6">
            <p className="text-slate-400 leading-relaxed text-[15px]">
              I'm currently open to new opportunities — full-time roles, consulting engagements,
              or interesting side projects. Whether you have a specific need in mind or just want
              to connect, feel free to reach out.
            </p>

            <div className="flex flex-col gap-3">
              {contacts.map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-dark-700 border border-dark-600 text-accent-500 flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">{c.label}</p>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm text-slate-300 hover:text-accent-400 transition-colors"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-300">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <form onSubmit={handleSubmit} className="card flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="bg-dark-700 border border-dark-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent-500/60 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="bg-dark-700 border border-dark-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent-500/60 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="bg-dark-700 border border-dark-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent-500/60 transition-colors resize-none"
              />
            </div>

            <button type="submit" className="btn-primary justify-center">
              <Send size={16} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
