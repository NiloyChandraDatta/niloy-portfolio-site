import React from "react";
import { portfolio } from "../data/portfolio";
import SkillIcon from "./SkillIcon";

const skillGroups = [
  { title: "Languages", items: portfolio.skills.languages },
  { title: "Frontend", items: portfolio.skills.frontend },
  { title: "Backend", items: portfolio.skills.backend },
  { title: "Tools & Platforms", items: portfolio.skills.tools }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-14 md:py-20 bg-slate-900/50">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-5xl">
        <div className="mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">My Skills</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="minimal-card minimal-card-lift p-5 sm:p-8"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-slate-200 mb-4 sm:mb-6 flex items-center gap-2.5">
                <span className="w-6 h-px bg-blue-500"></span>
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {group.items.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 bg-slate-800/50 border border-slate-700/40 text-slate-200 px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium"
                  >
                    <SkillIcon name={skill} size={18} className="shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
