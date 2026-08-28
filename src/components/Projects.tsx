import React, { useState } from 'react';
import { 
  Terminal, 
  ExternalLink, 
  Github, 
  Code2, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  Eye,
  FileCode2,
  Check
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectCardVisual } from './ProjectCardVisual';
import { ProjectDetailModal } from './ProjectDetailModal';
import { SourceCodeModal } from './SourceCodeModal';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Full-Stack' | 'Frontend' | 'Backend / CLI'>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [activeSourceProject, setActiveSourceProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter(project => {
    if (selectedCategory === 'All') return true;
    return project.category === selectedCategory;
  });

  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200/80 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50/40 relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>// 03. Featured Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
            Selected Projects
          </h2>
          <p className="text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-2xl">
            Real-world systems engineered with focus on reliability, reactive performance, and clean codebases. Click any project for case study details or source code inspection.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Full-Stack', 'Frontend', 'Backend / CLI'] as const).map((category) => (
            <button
              key={category}
              id={`projects-filter-${category.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-emerald-500 text-neutral-950 font-bold shadow-md shadow-emerald-500/10'
                  : 'bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-neutral-400 dark:text-neutral-400 light:text-neutral-600 hover:text-white dark:hover:text-white light:hover:text-black'
              }`}
            >
              {category === 'All' ? 'All Projects' : category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 overflow-hidden hover:border-emerald-500/50 hover:shadow-2xl transition-all duration-200 flex flex-col justify-between group"
            >
              {/* Card Top / Visual */}
              <div>
                {/* Visual Preview Header */}
                <div className="p-4 bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
                  <ProjectCardVisual project={project} />
                </div>

                {/* Project Info */}
                <div className="p-6 space-y-4">
                  
                  {/* Badges */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                      {project.category}
                    </span>
                    {project.isFeatured && (
                      <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-1">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Description Snippet */}
                  <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-6 pt-0 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200 mt-4 flex items-center justify-between gap-2">
                
                <button
                  id={`project-details-btn-${project.id}`}
                  onClick={() => setActiveModalProject(project)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-neutral-950 font-mono text-xs font-bold transition-all border border-emerald-500/20"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Case Study</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    id={`project-source-btn-${project.id}`}
                    onClick={() => setActiveSourceProject(project)}
                    className="p-2 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 transition-colors"
                    title="Inspect Source Code"
                    aria-label="Inspect Source Code"
                  >
                    <Code2 className="w-4 h-4" />
                  </button>

                  {project.githubUrl && (
                    <a
                      id={`project-github-btn-${project.id}`}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 transition-colors"
                      title="GitHub Repository"
                      aria-label="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      {activeModalProject && (
        <ProjectDetailModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
          onOpenSourceModal={(proj) => setActiveSourceProject(proj)}
        />
      )}

      {/* Source Code Inspector Modal */}
      {activeSourceProject && (
        <SourceCodeModal
          project={activeSourceProject}
          onClose={() => setActiveSourceProject(null)}
        />
      )}

    </section>
  );
};
