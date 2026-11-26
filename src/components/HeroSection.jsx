import React from "react";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { Mail, Download, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons.jsx";
import { personalInfo } from "../data/index.js";
import profileImg from "../assets/profile.jpeg";

const sequence = personalInfo.titles.flatMap((t) => [t, 2000]);

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent-600/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent-800/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-dark-800/80 blur-2xl" />
      </div>

      <div className="section-container relative z-10 w-full pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div className="animate-fade-up">
            {/* Greeting */}
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 text-accent-400 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
              Available for opportunities
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4">
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">
                Eswar
              </span>
            </h1>

            {/* Typewriter */}
            <div className="text-xl md:text-2xl font-medium text-slate-300 mb-6 h-8">
              <TypeAnimation
                sequence={sequence}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>

            <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-lg">
              {personalInfo.summary.slice(0, 200)}...
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a href={personalInfo.resume} download className="btn-primary">
                <Download size={17} />
                Download Resume
              </a>
              <Link to="contact" smooth duration={500} offset={-70}>
                <button className="btn-outline">Let's Connect</button>
              </Link>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <span className="text-slate-500 text-sm">Find me on</span>
              <div className="flex gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-dark-700 border border-dark-600 text-slate-400 hover:text-white hover:border-accent-500/50 transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-dark-700 border border-dark-600 text-slate-400 hover:text-white hover:border-accent-500/50 transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2.5 rounded-xl bg-dark-700 border border-dark-600 text-slate-400 hover:text-white hover:border-accent-500/50 transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right — photo with orbiting icons */}
          <div className="flex justify-center lg:justify-end animate-fade-in">
            {/*
              Layout: a 480×480 square that acts as the orbit stage.
              The profile image sits absolutely centred inside it (240px radius from centre).
              Two invisible orbit rings (divs) spin; each icon sits at the
              right edge of its ring so it travels in a perfect circle.
              A counter-rotate on the icon wrapper keeps the icon upright.
            */}
            <div className="relative w-[500px] h-[500px] md:w-[560px] md:h-[560px] flex-shrink-0">

              {/* ── Glow behind image ── */}
              <div className="absolute inset-[60px] rounded-[2rem] bg-gradient-to-br from-accent-500/40 to-accent-700/20 blur-3xl pointer-events-none" />

              {/* ── Visible orbit track rings ── */}
              <div className="absolute inset-[30px] rounded-full border border-dashed border-accent-500/15 pointer-events-none" />
              <div className="absolute inset-[0px] rounded-full border border-dashed border-accent-500/10 pointer-events-none" />

              {/* ── Profile image — square, face-forward, blends into bg ── */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden z-10">
                {/* Photo — zoomed in so face fills the frame */}
                <img
                  src={profileImg}
                  alt="Eswar Krishna Maganti"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 10%" }}
                />
                {/* Radial vignette — fades white edges into the dark background */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "radial-gradient(circle, transparent 42%, rgba(15,15,26,0.6) 65%, #0f0f1a 100%)",
                  }}
                />
              </div>

              {/*
                ── INNER ORBIT  (radius ≈ 155px, 6 icons, 25s CW) ──
                6 icons evenly spaced at 60° each.
              */}
              {[
                /* [angleDeg, label, color, svgPath] */
                [0,   "Docker",     "#2496ED", "M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.186.186 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z"],
                [60,  "Kubernetes", "#326CE5", "M10.204 14.35l.007.01-.999 2.413a5.171 5.171 0 01-2.075-2.597l2.578-.437.004.005zm-.833-2.129l-2.597-.45a5.197 5.197 0 01-.019-.969l2.602.428-.003.003.017.988zm1.891-3.491a5.165 5.165 0 00-1.085.33l.001.001-1.587-2.047a5.123 5.123 0 012.971-1.03l-.3 2.746zm2.513 0l-.3-2.75a5.123 5.123 0 012.97 1.03l-1.588 2.047a5.159 5.159 0 00-1.082-.327zm1.489 1.556l2.597-.45a5.197 5.197 0 01.019.969l-2.602.428.003.003-.017-.95zm-.562 1.302l2.578.44a5.171 5.171 0 01-2.075 2.597l-.999-2.413.007-.01-.511-.614zm-1.927 2.19l.5 2.542a5.171 5.171 0 01-2.956 0l.5-2.541.978.0zm2.154-10.01C8.137 3.768 3.768 8.137 3.768 13.5c0 5.363 4.369 9.732 9.732 9.732 5.363 0 9.732-4.369 9.732-9.732 0-5.363-4.369-9.732-9.732-9.732zm0 1.3a8.433 8.433 0 110 16.864 8.433 8.433 0 010-16.864z"],
                [120, "Terraform",  "#7B42BC", "M15.57 2.737L9.166 6.308v7.166l6.404-3.572V2.737zm.75 10.395l6.405-3.57V2.395L16.32 5.966v7.166zM2 2.395v7.166l6.416 3.572V5.966L2 2.395zm7.166 14.1l6.404 3.572V13.9l-6.404-3.572v6.166z"],
                [180, "AWS",        "#FF9900", "M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.375 6.18 6.18 0 01-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 01-.28.104.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 011.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.063-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 01-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 01.32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 01.311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 01-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 01-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 01-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 00.415-.758.777.777 0 00-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 01-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 01.24.2.43.43 0 01.071.263v.375c0 .168-.064.256-.184.256a.83.83 0 01-.303-.096 3.652 3.652 0 00-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.743.167-1.157.167z"],
                [240, "GitHub",     "#e2e8f0", "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"],
                [300, "Python",     "#3776AB", "M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.4 3.345-3.4h5.76s3.236.052 3.236-3.128V3.128S18.28 0 11.914 0zm-3.2 1.809a1.04 1.04 0 011.043 1.04 1.04 1.04 0 01-1.043 1.04A1.04 1.04 0 018.67 2.849a1.04 1.04 0 011.043-1.04zm4.157 22.182c6.096 0 5.716-2.656 5.716-2.656l-.007-2.752h-5.814v-.826h8.12S24 18.202 24 12.022c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.4-3.345 3.4h-5.76s-3.236-.052-3.236 3.128v5.406s-.491 3.128 5.875 3.128zm3.2-1.809a1.04 1.04 0 01-1.043-1.04 1.04 1.04 0 011.043-1.04 1.04 1.04 0 011.043 1.04 1.04 1.04 0 01-1.043 1.04z"],
              ].map(([angle, label, color, path]) => (
                <div
                  key={label}
                  title={label}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 0,
                    height: 0,
                    animation: `orbitCW 25s linear infinite`,
                    animationDelay: `${-angle / 360 * 25}s`,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "-18px",
                      left: "185px",
                      animation: `counterCW 25s linear infinite`,
                      animationDelay: `${-angle / 360 * 25}s`,
                    }}
                    className="p-2 rounded-xl bg-dark-800 border border-dark-600 shadow-lg hover:scale-110 transition-transform"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={color} aria-label={label}>
                      <path d={path} />
                    </svg>
                  </div>
                </div>
              ))}

              {/*
                ── OUTER ORBIT  (radius ≈ 200px, 5 icons, 35s CW) ──
              */}
              {[
                [0,   "Python",     "#3776AB", "M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.4 3.345-3.4h5.76s3.236.052 3.236-3.128V3.128S18.28 0 11.914 0zm-3.2 1.809a1.04 1.04 0 011.043 1.04 1.04 1.04 0 01-1.043 1.04A1.04 1.04 0 018.67 2.849a1.04 1.04 0 011.043-1.04zm4.157 22.182c6.096 0 5.716-2.656 5.716-2.656l-.007-2.752h-5.814v-.826h8.12S24 18.202 24 12.022c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.4-3.345 3.4h-5.76s-3.236-.052-3.236 3.128v5.406s-.491 3.128 5.875 3.128zm3.2-1.809a1.04 1.04 0 01-1.043-1.04 1.04 1.04 0 011.043-1.04 1.04 1.04 0 011.043 1.04 1.04 1.04 0 01-1.043 1.04z"],
                [72,  "Ansible",    "#EE0000", "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.146 5.144l5.09 13.09-4.002-1.927-2.555-6.517zm-1.047.979L6.3 17.871h2.11l.84-2.142 3.584 1.728z"],
                [144, "ArgoCD",     "#EF7B4D", "M11.9 3C7.46 3 3.86 6.47 3.86 10.78c0 2.14.9 4.07 2.35 5.47l-.83 4.74 4.37-2.1c.69.17 1.41.26 2.15.26 4.44 0 8.04-3.47 8.04-7.78C20.04 6.47 16.44 3 11.9 3zm0 1.6c3.56 0 6.44 2.77 6.44 6.18s-2.88 6.18-6.44 6.18c-.62 0-1.22-.08-1.79-.23l-2.86 1.38.54-3.1A6.04 6.04 0 015.46 10.78C5.46 7.37 8.34 4.6 11.9 4.6zm0 2.1a4.08 4.08 0 100 8.16 4.08 4.08 0 000-8.16zm0 1.6a2.48 2.48 0 110 4.96 2.48 2.48 0 010-4.96z"],
                [216, "Golang",     "#00ACD7", "M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .058.035.035.07l-.093.28c-.023.047-.082.07-.117.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.191 2.22.013.934.654 1.706 1.577 1.835.795.105 1.46-.175 1.986-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.411.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.63.41 1.075.959 1.356 1.648.07.105.023.164-.117.2zm3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.11-1.147-1.736-2.198-1.52-1.03.21-1.683.912-1.9 1.95-.184.829.27 1.683 1.075 1.986.63.233 1.239.152 1.8-.195.746-.465 1.122-1.133 1.257-1.834z"],
                [288, "Prometheus", "#E6522C", "M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 2.182a9.818 9.818 0 110 19.636A9.818 9.818 0 0112 2.182zm0 2.91a6.908 6.908 0 00-6.909 6.908A6.908 6.908 0 0012 18.908 6.908 6.908 0 0018.909 12 6.908 6.908 0 0012 5.09zM9.272 7.636h5.456v5.455H9.272z"],
              ].map(([angle, label, color, path]) => (
                <div
                  key={label}
                  title={label}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 0,
                    height: 0,
                    animation: `orbitCCW 35s linear infinite`,
                    animationDelay: `${-angle / 360 * 35}s`,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "-18px",
                      left: "240px",
                      animation: `counterCCW 35s linear infinite`,
                      animationDelay: `${-angle / 360 * 35}s`,
                    }}
                    className="p-2 rounded-xl bg-dark-800 border border-dark-600 shadow-lg hover:scale-110 transition-transform"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={color} aria-label={label}>
                      <path d={path} />
                    </svg>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16">
          <Link to="about" smooth duration={500} offset={-70} className="cursor-pointer flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors">
            <span className="text-xs font-medium tracking-widest uppercase">Scroll down</span>
            <ArrowDown size={18} className="animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
