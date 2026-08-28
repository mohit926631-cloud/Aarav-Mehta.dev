import React from 'react';
import { 
  Code2, 
  Database, 
  Cpu, 
  CheckCircle2, 
  MapPin, 
  Terminal, 
  BookOpen, 
  Sparkles,
  Award,
  Layers
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200/80 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50/50 relative"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>// 01. Background & Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
            About Me
          </h2>
          <p className="text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-2xl">
            Passionate about transforming complex product requirements into resilient, elegant, and maintainable software systems.
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative Story */}
          <div className="lg:col-span-7 space-y-6 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed text-sm sm:text-base">
            
            {PROFILE_DATA.bio.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}

            {/* Core Values / Engineering Principles */}
            <div className="pt-4 space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Core Engineering Philosophy
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                
                <div className="p-3.5 rounded-xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
                  <div className="flex items-center gap-2 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Performance First</span>
                  </div>
                  <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-1 leading-normal">
                    Prioritizing bundle optimization, fast rendering, and minimal latency.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
                  <div className="flex items-center gap-2 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Architectural Rigor</span>
                  </div>
                  <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-1 leading-normal">
                    Strict TypeScript typing, modular decoupling, and clear database schemas.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
                  <div className="flex items-center gap-2 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Accessible UI/UX</span>
                  </div>
                  <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-1 leading-normal">
                    Semantic HTML structures adhering strictly to WCAG 2.1 AA standards.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
                  <div className="flex items-center gap-2 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Reliable API Design</span>
                  </div>
                  <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-1 leading-normal">
                    Defensive input validation, clear error boundaries, and idempotent endpoints.
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Quick Stats & Tech Highlights Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Highlights Bento Card */}
            <div className="p-6 rounded-2xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs font-bold text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
                    Developer Quick Stats
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Active
                </span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {PROFILE_DATA.stats.map((stat, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50 border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200"
                  >
                    <div className="text-2xl font-bold font-mono text-emerald-400">
                      {stat.value}
                    </div>
                    <div className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Location & Details List */}
              <div className="pt-2 border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 space-y-2.5 text-xs font-mono">
                
                <div className="flex items-center justify-between text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                  <span className="text-neutral-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Location:</span>
                  </span>
                  <span className="font-semibold">{PROFILE_DATA.location}</span>
                </div>

                <div className="flex items-center justify-between text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                  <span className="text-neutral-500 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Focus Area:</span>
                  </span>
                  <span className="font-semibold">Full-Stack Web Engineering</span>
                </div>

                <div className="flex items-center justify-between text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
                  <span className="text-neutral-500 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Experience Level:</span>
                  </span>
                  <span className="font-semibold">Mid-Senior Engineer (4+ Yrs)</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
