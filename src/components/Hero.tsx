import React from 'react';
import { 
  ArrowRight, 
  Terminal, 
  Github, 
  Linkedin, 
  Mail, 
  FileCode, 
  Code2, 
  Layers, 
  CheckCircle2, 
  Sparkles,
  MapPin
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-neutral-950 dark:bg-neutral-950 light:bg-white"
    >
      {/* Background Grid Pattern Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370f_1px,transparent_1px),linear-gradient(to_bottom,#1f29370f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Subtle Glow Accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/10 light:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Headline & Bio */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700">Available for Contract & Full-Time</span>
            <span className="text-neutral-600 dark:text-neutral-600 light:text-neutral-400">•</span>
            <span className="text-emerald-400 font-semibold">{PROFILE_DATA.location}</span>
          </div>

          {/* Main Display Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900 leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                {PROFILE_DATA.name}
              </span>
            </h1>
            <p className="text-xl sm:text-2xl font-mono text-neutral-300 dark:text-neutral-300 light:text-neutral-700 font-medium">
              {PROFILE_DATA.role}
            </p>
          </div>

          {/* Tagline & Summary */}
          <p className="text-base sm:text-lg text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-xl leading-relaxed">
            {PROFILE_DATA.tagline} Crafting end-to-end applications with modern TypeScript, scalable backend architectures, and performant UI systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              id="hero-view-projects-btn"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-neutral-950 font-bold text-sm hover:bg-emerald-400 active:scale-98 transition-all shadow-lg shadow-emerald-500/20"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-contact-btn"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-neutral-200 dark:text-neutral-200 light:text-neutral-800 font-semibold text-sm hover:border-emerald-500/60 hover:text-emerald-400 active:scale-98 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Links & Quick Proof */}
          <div className="flex items-center gap-4 pt-4 border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200">
            <div className="flex items-center gap-2">
              <a
                id="hero-github-link"
                href={PROFILE_DATA.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                id="hero-linkedin-link"
                href={PROFILE_DATA.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                id="hero-email-link"
                href={`mailto:${PROFILE_DATA.demoEmail}`}
                className="p-2.5 rounded-lg bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-neutral-300 dark:text-neutral-300 light:text-neutral-700 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                aria-label="Email Contact"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <div className="h-6 w-px bg-neutral-800 dark:bg-neutral-800 light:bg-neutral-300 mx-2" />

            <div className="text-xs font-mono text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
              <span>Primary Stack: </span>
              <span className="text-neutral-200 dark:text-neutral-200 light:text-neutral-900 font-semibold">
                React • Node.js • TypeScript • SQL
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Code Terminal Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-neutral-900 border border-neutral-800 dark:border-neutral-800 light:border-neutral-800 shadow-2xl overflow-hidden font-mono text-xs text-neutral-300">
            
            {/* Terminal Window Header */}
            <div className="px-4 py-3 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-950 border-b border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="text-[11px] text-neutral-400 font-mono flex items-center gap-1">
                <Terminal className="w-3 h-3 text-emerald-400" />
                <span>aarav@devbox:~/profile</span>
              </div>
              <div className="text-[10px] text-neutral-600">bash</div>
            </div>

            {/* Terminal Body */}
            <div className="p-5 space-y-3 font-mono leading-relaxed">
              <div>
                <span className="text-emerald-400 font-bold">$</span> cat developer_config.json
              </div>

              <div className="text-neutral-400 pl-2 space-y-1">
                <p>&#123;</p>
                <p className="pl-4">
                  <span className="text-emerald-300">&quot;developer&quot;</span>: <span className="text-amber-200">&quot;{PROFILE_DATA.name}&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-emerald-300">&quot;role&quot;</span>: <span className="text-amber-200">&quot;Full-Stack Engineer&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-emerald-300">&quot;location&quot;</span>: <span className="text-amber-200">&quot;{PROFILE_DATA.location}&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-emerald-300">&quot;coreStack&quot;</span>: [
                  <span className="text-amber-200">&quot;React&quot;</span>, 
                  <span className="text-amber-200">&quot;Node.js&quot;</span>, 
                  <span className="text-amber-200">&quot;TypeScript&quot;</span>, 
                  <span className="text-amber-200">&quot;PostgreSQL&quot;</span>
                  ],
                </p>
                <p className="pl-4">
                  <span className="text-emerald-300">&quot;status&quot;</span>: <span className="text-emerald-400">&quot;shipping_clean_code&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-emerald-300">&quot;uptime&quot;</span>: <span className="text-amber-200">&quot;99.9%&quot;</span>
                </p>
                <p>&#125;</p>
              </div>

              <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-400 space-y-1">
                <div className="flex items-center justify-between text-neutral-400">
                  <span>// Ready to architect robust solutions</span>
                  <span className="text-emerald-400 font-bold">STABLE</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 pt-1 text-emerald-400">
                <span className="font-bold">$</span>
                <span className="animate-pulse font-mono">system ready _</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
