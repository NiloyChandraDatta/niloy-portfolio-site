import React from "react";
import { portfolio } from "../data/portfolio";

const About: React.FC = () => {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-5xl">
        <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-5 md:gap-12 items-start">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">About Me</h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed border-l border-blue-500/40 pl-5 sm:pl-7">
            {portfolio.about}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
