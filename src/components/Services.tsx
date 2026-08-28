import React from 'react';
import { 
  Layers, 
  Layout, 
  Database, 
  ArrowRight, 
  Check, 
  Terminal, 
  Code2, 
  Sparkles,
  ShieldCheck 
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200/80 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50/40 relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>// 05. Offerings & Consultation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
            Services & Expertise
          </h2>
          <p className="text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-2xl">
            Specialized engineering services for early-stage products, production migrations, and high-performance frontend builds.
          </p>
        </div>

        {/* 3-Column Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="p-6 sm:p-8 rounded-2xl bg-neutral-900/90 dark:bg-neutral-900/90 light:bg-white border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 hover:border-emerald-500/50 hover:shadow-xl transition-all duration-200 flex flex-col justify-between space-y-6 group"
            >
              
              <div className="space-y-4">
                
                {/* Icon & Category */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-105 transition-transform">
                    {getIcon(srv.iconName)}
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 text-neutral-400 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300">
                    SERVICE TIER
                  </span>
                </div>

                {/* Title & Short Description */}
                <div>
                  <h3 className="text-xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-emerald-400 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 mt-2 leading-relaxed">
                    {srv.shortDesc}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="space-y-2 pt-2 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-300 dark:text-neutral-300 light:text-neutral-700 font-bold">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {srv.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Ideal For */}
                <div className="p-3 rounded-xl bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-neutral-50 border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600">
                  <span className="font-bold text-neutral-300 dark:text-neutral-300 light:text-neutral-800 block font-mono text-[11px] mb-0.5">
                    Best Suited For:
                  </span>
                  <span>{srv.idealFor}</span>
                </div>

              </div>

              {/* Action Button: Inquire for this service */}
              <div className="pt-4 border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200">
                <button
                  id={`service-inquire-btn-${srv.id}`}
                  onClick={() => onSelectService(srv.title)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-100 hover:bg-emerald-500 hover:text-neutral-950 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300 text-neutral-200 dark:text-neutral-200 light:text-neutral-800 text-xs font-mono font-bold transition-all duration-150"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
