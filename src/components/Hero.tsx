import React, { useEffect, useState } from "react";

import { portfolio } from "../data/portfolio";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const section = event.currentTarget;
  const rect = section.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  section.style.setProperty("--cursor-x", `${x}px`);
  section.style.setProperty("--cursor-y", `${y}px`);
  section.style.setProperty("--portrait-x", `${((x / rect.width - 0.5) * 12).toFixed(1)}px`);
  section.style.setProperty("--portrait-y", `${((y / rect.height - 0.5) * 8).toFixed(1)}px`);
};

const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
  const section = event.currentTarget;
  section.style.removeProperty("--cursor-x");
  section.style.removeProperty("--cursor-y");
  section.style.removeProperty("--portrait-x");
  section.style.removeProperty("--portrait-y");
};

const Hero: React.FC = () => {
  const [visibleRole, setVisibleRole] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleRole(portfolio.role);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleRole(portfolio.role.slice(0, index));
      if (index >= portfolio.role.length) window.clearInterval(timer);
    }, 75);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} className="hero-surface min-h-[100svh] flex items-center justify-center pt-20 sm:pt-24 pb-6 sm:pb-10 md:pt-20 md:pb-0">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 flex flex-col lg:flex-row items-center gap-5 sm:gap-8 lg:gap-12">
        <div className="flex-1 min-w-0 text-center lg:text-left">
          <p className="section-kicker mb-3 sm:mb-5">CSE Student Software Developer</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.08] text-slate-100 mb-3 sm:mb-5">
            {portfolio.name}
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-blue-400 mb-4 sm:mb-5 md:mb-6">
            <span aria-label={portfolio.role}>
              <span aria-hidden="true">{visibleRole}</span>
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-xl mb-5 sm:mb-7 md:mb-8 mx-auto lg:mx-0 leading-relaxed">
            {portfolio.tagline}
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
            <a
              href="#projects"
              className="interactive-link bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-8 py-3 rounded-lg font-medium"
            >
              View Projects →
            </a>
            <a
              href="#contact"
              className="interactive-link border border-slate-700 hover:border-slate-500 text-slate-300 px-5 sm:px-8 py-3 rounded-lg font-medium"
            >
              Contact Me
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 mt-5 sm:mt-7 md:mt-8 pt-2">
            <a
              href={portfolio.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              <FaGithub size={18} />
              <span>GitHub</span>
            </a>
            <a
              href={portfolio.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm font-medium transition-colors"
            >
              <FaLinkedin size={18} className="text-blue-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${portfolio.socials.email}`}
              className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm font-medium transition-colors"
            >
              <FaEnvelope size={18} className="text-blue-400" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="flex-1 min-w-0 flex justify-center relative">
          <div className="portrait-frame relative w-56 h-64 sm:w-72 sm:h-80 lg:w-full lg:max-w-96 lg:h-[28rem]">
            <img
              src={`${import.meta.env.BASE_URL}profile.webp`}
              alt={portfolio.name}
              className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
