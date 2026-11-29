import React from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { Project } from '../../data/portfolioData';

interface RelatedProjectsProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const RelatedProjects: React.FC<RelatedProjectsProps> = ({
  projects,
  onSelectProject,
}) => {
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="service-related-projects-heading" className="space-y-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
          <h3
            id="service-related-projects-heading"
            className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white"
          >
            SELECTED WORK
          </h3>
        </div>
        <span className="text-[11px] font-mono text-gray-400">
          {projects.length} {projects.length === 1 ? 'Project' : 'Projects'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group glass-panel-card flex flex-col text-left rounded-2xl overflow-hidden transition-all duration-300 hover:border-red-500/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/70 border-b border-white/[0.07]">
              {(project.poster || project.images?.[0]) ? (
                <img
                  src={project.poster ?? project.images?.[0]}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-gray-500">
                  No preview
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
              />
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 border border-white/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-200 backdrop-blur-md">
                <Layers className="w-2.5 h-2.5 text-red-400" />
                {project.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
              <div>
                <h4 className="text-sm leading-snug text-white group-hover:text-red-300 transition-colors line-clamp-2">
                  {project.title}
                </h4>
                <p className="mt-1.5 text-xs text-gray-400 leading-relaxed line-clamp-2">
                  {project.subtitle || project.description || ''}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                <span className="truncate text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  {project.tags?.[0] ?? 'Engineering'}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-red-400 group-hover:text-red-300 shrink-0">
                  View Project
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
