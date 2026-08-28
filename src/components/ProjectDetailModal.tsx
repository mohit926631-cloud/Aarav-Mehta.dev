import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Github, 
  Code2, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  FileCode, 
  Cpu, 
  Copy, 
  Check,
  Terminal,
  Activity,
  ShoppingCart
} from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenSourceModal: (project: Project) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ 
  project, 
  onClose,
  onOpenSourceModal
}) => {
  if (!project) return null;

  return (
    <div
      id="project-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="project-detail-modal-content"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-200 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                {project.category}
              </span>
              {project.isFeatured && (
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  Featured Case Study
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-neutral-100 tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm font-mono text-emerald-400">
              {project.tagline}
            </p>
          </div>

          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800/80 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Narrative Description */}
        <div className="space-y-4 text-sm leading-relaxed text-neutral-300">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold mb-1">
              Overview
            </h4>
            <p>{project.description}</p>
          </div>

          {/* Problem Solved & My Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800/80 space-y-1">
              <h5 className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Problem Statement</span>
              </h5>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {project.problemSolved}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800/80 space-y-1">
              <h5 className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>My Responsibilities</span>
              </h5>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {project.myRole}
              </p>
            </div>
          </div>

          {/* Architecture Overview */}
          <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800/80 space-y-1.5">
            <h5 className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>System & Data Architecture</span>
            </h5>
            <p className="text-xs text-neutral-400 leading-relaxed">
              {project.architectureOverview}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold">
              Key Capabilities Delivered
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Challenges & Solutions */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold">
              Key Engineering Hurdles Overcome
            </h4>
            <div className="space-y-1.5">
              {project.challenges.map((ch, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-neutral-950/80 border border-neutral-800 text-xs text-neutral-400 flex items-start gap-2">
                  <span className="font-mono text-emerald-400 font-bold">#{idx + 1}</span>
                  <span className="leading-relaxed">{ch}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold">
              Technologies Utilized
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-neutral-950 text-neutral-300 border border-neutral-800 text-xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
          
          <button
            id="view-source-snippets-btn"
            onClick={() => {
              onClose();
              onOpenSourceModal(project);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-800 text-neutral-200 hover:bg-neutral-700 hover:text-white font-mono text-xs font-semibold transition-colors"
          >
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span>Inspect Source Snippets ({project.codeSnippets.length})</span>
          </button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                id="modal-github-link"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-emerald-400 hover:border-emerald-500/50 text-xs font-mono transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            )}

            <button
              id="close-modal-bottom-btn"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-neutral-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
            >
              Close Case Study
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
