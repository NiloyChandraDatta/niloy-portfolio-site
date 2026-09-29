import React from "react";
import { portfolio } from "../data/portfolio";
import SkillIcon from "./SkillIcon";

const CurrentlyLearning: React.FC = () => {
  return (
    <section className="py-14 md:py-20">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-5xl">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100 mb-8">Currently Learning</h2>
        <div className="flex flex-wrap gap-3 sm:gap-4">
          {portfolio.currentlyLearning.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 sm:gap-3 border border-slate-700/60 px-4 sm:px-6 py-3 rounded-full text-slate-200 text-sm sm:text-base font-medium"
            >
              <SkillIcon name={item} size={22} className="shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurrentlyLearning;
