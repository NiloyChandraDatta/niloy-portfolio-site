import React from "react";
import { portfolio } from "../data/portfolio";

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-14 md:py-20 bg-slate-900/50">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-4xl">
        <div className="mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">
            Experience
          </h2>
        </div>

        <div className="space-y-8 relative before:hidden sm:before:block before:absolute before:inset-0 before:left-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500/50 before:via-slate-700 before:to-transparent">
          {portfolio.experience.map((exp, index) => {
            const isPresent = exp.duration.toLowerCase().includes("present");

            return (
              <div
                key={index}
                className="relative flex items-start gap-4 sm:gap-8 group"
              >

                <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 shadow-md shrink-0 z-10">
                  <span className={`w-3 h-3 rounded-full ${isPresent ? "bg-blue-500" : "bg-slate-500"}`}></span>
                </div>

                <div className="minimal-card flex-1 min-w-0 p-4 sm:p-6 md:p-8">
                  <div className="flex flex-col items-start gap-2 mb-4">
                    <span className="text-blue-400 font-semibold text-sm tracking-wide">
                      {exp.company}
                    </span>
                    {isPresent ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                        {exp.duration}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500 font-medium tracking-wider uppercase">
                        {exp.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-slate-100 mb-3">
                    {exp.role}
                  </h3>

                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
