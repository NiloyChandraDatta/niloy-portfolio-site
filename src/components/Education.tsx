import React from "react";
import { portfolio } from "../data/portfolio";

const Education: React.FC = () => {
  return (
    <section id="education" className="py-14 md:py-20">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-4xl">
        <div className="mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">Education</h2>
        </div>

        <div className="border-t border-slate-800">
          {portfolio.education.map((item, index) => (
            <div key={index} className="grid sm:grid-cols-[5rem_minmax(0,1fr)] gap-2 sm:gap-6 border-b border-slate-800 py-6 sm:py-8">
              <p className="text-sm font-semibold tracking-wider text-blue-400">{item.duration}</p>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-5">
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-100">{item.degree}</h3>
                  {item.institution && <p className="text-slate-400 mt-1">{item.institution}</p>}
                </div>
                {item.result && <p className="shrink-0 text-sm text-slate-300 font-medium">{item.result}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
