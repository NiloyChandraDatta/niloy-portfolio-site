import React from "react";
import { portfolio } from "../data/portfolio";

const CurrentFocus: React.FC = () => {
  return (
    <section className="py-10 sm:py-12 border-y border-slate-800/70">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-5xl grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-4 md:gap-10 items-center">
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-200">{portfolio.currentFocus.title}</h3>
        <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
          {portfolio.currentFocus.description}
        </p>
      </div>
    </section>
  );
};

export default CurrentFocus;
