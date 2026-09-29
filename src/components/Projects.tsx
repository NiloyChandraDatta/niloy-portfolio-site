import React from "react";
import { portfolio } from "../data/portfolio";
import SkillIcon from "./SkillIcon";

const cardClassName =
  "minimal-card minimal-card-lift p-5 sm:p-6 flex flex-col group";

const TechTags: React.FC<{ techStack: string[]; className?: string }> = ({ techStack, className = "" }) => (
  <div className={`flex flex-wrap gap-2 ${className}`}>
    {techStack.map((tech) => (
      <span
        key={tech}
        className="flex items-center gap-1.5 text-xs font-medium text-slate-300 bg-slate-800/40 border border-slate-700/40 px-2.5 py-1 rounded-md"
      >
        <SkillIcon name={tech} size={13} className="shrink-0" />
        <span>{tech}</span>
      </span>
    ))}
  </div>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-14 md:py-20">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-6xl">
        <div className="mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">Featured Projects</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {portfolio.projects.map((project) => (
            <div key={project.title} className={cardClassName}>
              <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              <TechTags techStack={project.techStack} className="mb-6" />

              <div className="mt-auto border-t border-slate-800 pt-4">
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-400 transition-colors hover:text-slate-100 focus-visible:underline"
                >
                  Source Code →
                </a>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-100 mt-14 md:mt-20 mb-8 md:mb-10">
          Academic Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {portfolio.academicProjects.map((project) => (
            <div key={project.title} className={cardClassName}>
              <p className="text-blue-400 text-xs font-bold tracking-wider uppercase mb-2">{project.course}</p>
              <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{project.description}</p>
              <TechTags techStack={project.techStack} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
