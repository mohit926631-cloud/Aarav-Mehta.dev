import React, { useState } from 'react';
import { 
  Code2, 
  Server, 
  Terminal, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Database, 
  Cpu, 
  Search,
  Check
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Frontend' | 'Backend'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = SKILL_CATEGORIES.map(cat => {
    const isFrontend = cat.category.toLowerCase().includes('frontend');
    const isBackend = cat.category.toLowerCase().includes('backend');

    if (selectedFilter === 'Frontend' && !isFrontend) return null;
    if (selectedFilter === 'Backend' && !isBackend) return null;

    const filteredSkills = cat.skills.filter(s => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
      );
    });

    if (filteredSkills.length === 0) return null;

    return {
      ...cat,
      skills: filteredSkills
    };
  }).filter(Boolean);

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200/80 bg-neutral-950 dark:bg-neutral-950 light:bg-white relative"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>// 02. Technical Arsenal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
            Skills & Competencies
          </h2>
          <p className="text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-600 max-w-2xl">
            A comprehensive inventory of production-tested technologies, architectural methodologies, and toolchains.
          </p>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="inline-flex p-1 rounded-xl bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200">
            {(['All', 'Frontend', 'Backend'] as const).map((filter) => (
              <button
                key={filter}
                id={`skills-filter-${filter.toLowerCase()}`}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all ${
                  selectedFilter === filter
                    ? 'bg-emerald-500 text-neutral-950 font-semibold shadow-sm'
                    : 'text-neutral-400 dark:text-neutral-400 light:text-neutral-600 hover:text-neutral-200'
                }`}
              >
                {filter === 'All' ? 'All Skills' : `${filter} Stack`}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="skills-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. React, SQL)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-900 dark:bg-neutral-900 light:bg-neutral-100 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 text-xs font-mono text-neutral-200 dark:text-neutral-200 light:text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-emerald-500/80 transition-colors"
            />
          </div>

        </div>

        {/* Categories and Skill Cards */}
        <div className="space-y-10">
          {filteredCategories.map((categoryGroup, catIdx) => {
            if (!categoryGroup) return null;
            const isFrontend = categoryGroup.category.includes('Frontend');

            return (
              <div key={catIdx} className="space-y-4">
                
                {/* Category Title */}
                <div className="flex items-center gap-2.5 pb-2 border-b border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {isFrontend ? <Code2 className="w-4 h-4" /> : <Server className="w-4 h-4" />}
                  </div>
                  <h3 className="text-lg font-bold font-mono text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
                    {categoryGroup.category}
                  </h3>
                  <span className="text-xs font-mono text-neutral-500">
                    ({categoryGroup.skills.length} core competencies)
                  </span>
                </div>

                {/* Grid of Skill Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {categoryGroup.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-5 rounded-2xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-neutral-50 border border-neutral-800 dark:border-neutral-800 light:border-neutral-200 hover:border-emerald-500/50 hover:shadow-lg transition-all flex flex-col justify-between group"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <h4 className="font-bold text-sm text-neutral-100 dark:text-neutral-100 light:text-neutral-900 group-hover:text-emerald-400 transition-colors">
                            {skill.name}
                          </h4>
                          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {skill.level}
                          </span>
                        </div>

                        <p className="text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 leading-relaxed">
                          {skill.description}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="pt-4 mt-3 border-t border-neutral-800/60 dark:border-neutral-800/60 light:border-neutral-200 flex flex-wrap gap-1.5">
                        {skill.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-950 dark:bg-neutral-950 light:bg-white text-neutral-400 dark:text-neutral-400 light:text-neutral-600 border border-neutral-800 dark:border-neutral-800 light:border-neutral-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
