import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Terminal, 
  CheckCircle2, 
  TrendingUp, 
  Layers, 
  Building2, 
  ArrowUpRight 
} from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200/80 bg-neutral-950 dark:bg-neutral-950 light:bg-white relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>// 04. Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
            Work Experience
          </h2>
          <p className="text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-2xl">
            Track record of shipping mission-critical web applications, scaling backends, and leading frontend architectural migrations.
          </p>
        </div>

        {/* Timeline / Experience List */}
        <div className="space-y-8 relative">
          
          {/* Vertical Guide Line */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-px bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-200" />

          {EXPERIENCE.map((exp, idx) => (
            <div
              key={exp.id}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              {/* Timeline marker for desktop */}
              <div className="hidden md:flex md:col-span-1 justify-center pt-5">
                <div className="w-4 h-4 rounded-full bg-neutral-950 dark:bg-neutral-950 light:bg-white border-2 border-emerald-400 flex items-center justify-center z-10">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
              </div>

              {/* Experience Card */}
              <div className="md:col-span-11 p-6 sm:p-8 rounded-2xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-50 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 shadow-xl space-y-5 hover:border-emerald-500/40 transition-colors">
                
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                        {exp.role}
                      </h3>
                      {exp.isCurrent && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                          CURRENT ROLE
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm font-mono text-emerald-400 font-semibold mt-1">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{exp.company}</span>
                      <span className="text-neutral-600">•</span>
                      <span className="text-neutral-400 font-normal">{exp.location}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 dark:bg-neutral-950 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-xs font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-700 self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-neutral-300 dark:text-neutral-300 light:text-neutral-700 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Responsibilities */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold">
                    Key Impact & Engineering Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Outcome Callout */}
                <div className="p-3.5 rounded-xl bg-emerald-950/20 dark:bg-emerald-950/20 light:bg-emerald-50/60 border border-emerald-800/30 dark:border-emerald-800/30 light:border-emerald-200 flex items-start gap-2.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-neutral-300 dark:text-neutral-300 light:text-neutral-800 font-mono">
                    <span className="font-bold text-emerald-400">Key Metric: </span>
                    <span>{exp.keyOutcome}</span>
                  </div>
                </div>

                {/* Tech Badges */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {exp.technologiesUsed.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded bg-neutral-950 dark:bg-neutral-950 light:bg-white text-[11px] font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-600 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
