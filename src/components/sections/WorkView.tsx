import { ArrowLeft, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectStickyShowcase } from '@/components/features/ProjectStickyShowcase';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { usePortfolio } from '@/context/PortfolioContext';
import type { ProjectCategoryKey } from '@/types';

const CATEGORY_ORDER: ProjectCategoryKey[] = ['all', 'pro', 'personal', 'school'];

export function WorkView() {
  const { state, actions, meta } = usePortfolio();
  const { work } = meta.t;
  const isFr = state.lang === 'fr';
  const [searchQuery, setSearchQuery] = useState('');

  const displayedProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return meta.filteredProjects;
    return meta.filteredProjects.filter((project) => {
      const loc = project[state.lang];
      return (
        loc.title.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [meta.filteredProjects, searchQuery, state.lang]);

  return (
    <section className="pt-28 sm:pt-32 pb-24 bg-[#FAF7F3]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => actions.navigateToView('home')}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#111111]/15 bg-[#FAF7F3] text-sm font-medium text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F3] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{work.backHome}</span>
          </button>

          <span className="font-mono text-xs text-[#111111]/55 tabular-nums">
            {displayedProjects.length} / {meta.categoryCounts.all}{' '}
            {isFr ? 'projets' : 'projects'}
          </span>
        </div>

        <BlurReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div className="max-w-2xl space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-[84px] font-semibold leading-[0.95] tracking-[-0.025em] text-[#111111]">
                {work.titleLine1}
                <br />
                {work.titleLine2}
              </h1>
              <p className="text-base sm:text-[18px] leading-[1.45] tracking-[-0.02em] text-[#111111]/75">
                {work.description}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-12 border-b border-[#111111]/12">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORY_ORDER.map((catKey) => {
                const isActive = state.category === catKey;
                const count = meta.categoryCounts[catKey];
                return (
                  <button
                    key={catKey}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => actions.setCategory(catKey)}
                    className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-[10px] border text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                      isActive
                        ? 'bg-[#111111] border-[#111111] text-[#FAF7F3]'
                        : 'bg-white/70 border-[#111111]/18 text-[#111111] hover:border-[#111111]'
                    }`}
                  >
                    <span>{work.categories[catKey]}</span>
                    <span
                      className={`font-mono tabular-nums text-xs ${
                        isActive ? 'text-[#FAF7F3]/70' : 'text-[#111111]/50'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={15}
                aria-hidden="true"
                className="text-[#111111]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isFr ? 'Filtrer par stack ou titre…' : 'Filter by stack or title…'}
                aria-label={isFr ? 'Filtrer les projets' : 'Filter projects'}
                className="w-full min-h-[42px] pl-10 pr-4 rounded-[10px] bg-white border border-[#111111]/18 text-sm text-[#111111] placeholder:text-[#111111]/45 focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>
        </BlurReveal>

        <ProjectStickyShowcase projects={displayedProjects} />
      </div>
    </section>
  );
}
