import React from 'react';
import { Terminal, Github, Linkedin, Mail, ArrowUp, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-800 dark:border-neutral-800 light:border-neutral-200 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50 text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
      
      {/* Sitevia Demo Banner */}
      <div className="bg-emerald-950/40 border-b border-emerald-800/30 px-4 py-3 text-center">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-medium text-[11px]">
            <ShieldCheck className="w-3 h-3" />
            Live Portfolio Demo
          </span>
          <span className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700">
            This website is a demonstration portfolio crafted by <strong>Sitevia</strong> showcasing full-stack capabilities.
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Col 1: Identity */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 font-mono text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-bold text-lg">
              <span className="text-emerald-400">&lt;</span>
              <span>{PROFILE_DATA.name}</span>
              <span className="text-emerald-400">/&gt;</span>
            </div>
            <p className="text-sm text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-md leading-relaxed">
              Full-Stack Developer based in {PROFILE_DATA.location}. Focused on building high-performance web systems, resilient backend APIs, and intuitive user interfaces.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                id="footer-github-link"
                href={PROFILE_DATA.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                id="footer-linkedin-link"
                href={PROFILE_DATA.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                id="footer-email-link"
                href={`mailto:${PROFILE_DATA.demoEmail}`}
                className="p-2 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <a href="#about" className="hover:text-emerald-400 transition-colors">
                  // 01. About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-emerald-400 transition-colors">
                  // 02. Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-emerald-400 transition-colors">
                  // 03. Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-emerald-400 transition-colors">
                  // 04. Experience
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  // 05. Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400 transition-colors">
                  // 06. Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Tech Stack & Architecture */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
              Tech Stack
            </h4>
            <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-relaxed">
              Engineered with React 19, TypeScript, Tailwind CSS, and custom interactive system simulations.
            </p>
            <div className="pt-2">
              <button
                id="footer-back-to-top-btn"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-200 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-xs font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-800 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 border-t border-neutral-900 dark:border-neutral-900 light:border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-neutral-500">
            &copy; {new Date().getFullYear()} Aarav Mehta. Sitevia Demo Project. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-neutral-500 font-mono text-[11px]">
            <span>Designed & Engineered for Production</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
