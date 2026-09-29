import React from "react";
import { portfolio } from "../data/portfolio";

const ResearchInterest: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-900/50">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100 mb-7 md:mb-8">Research Interest</h2>
        <p className="max-w-4xl border-l border-blue-500/40 pl-5 sm:pl-7 text-lg sm:text-xl md:text-2xl text-slate-300 leading-relaxed">
          {portfolio.researchInterest}
        </p>
      </div>
    </section>
  );
};

export default ResearchInterest;
