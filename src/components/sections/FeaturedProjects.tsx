import { useMemo, useState } from 'react';
import { ProjectStickyShowcase } from '@/components/features/ProjectStickyShowcase';
import { ArrowButtonLight } from '@/components/ui/ArrowLink';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { usePortfolio } from '@/context/PortfolioContext';
import { PROJECTS } from '@/data/projects';

type ShowcaseScope = 'featured' | 'all' | 'pro' | 'personal' | 'school';

export function FeaturedProjects() {
  const { state, actions, meta } = usePortfolio();
  const { featured, work } = meta.t;
  const isFr = state.lang === 'fr';
  const [scope, setScope] = useState<ShowcaseScope>('featured');

  const visibleProjects = useMemo(() => {
    if (scope === 'featured') return meta.featuredProjects;
    if (scope === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categoryKey === scope);
  }, [scope, meta.featuredProjects]);

  const scopeTabs: { id: ShowcaseScope; label: string; count: number }[] = [
    { id: 'featured', label: isFr ? 'Sélection' : 'Curated', count: meta.featuredProjects.length },
    { id: 'all', label: work.categories.all, count: PROJECTS.length },
    { id: 'pro', label: work.categories.pro, count: meta.categoryCounts.pro },
    { id: 'personal', label: work.categories.personal, count: meta.categoryCounts.personal },
    { id: 'school', label: work.categories.school, count: meta.categoryCounts.school },
  ];

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#FAF7F3]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <BlurReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-[0.98] tracking-[-0.02em] text-[#111111]">
              {featured.titleLine1}
              <br />
              {featured.titleLine2}
            </h2>

            <ArrowButtonLight
              label={`${featured.viewAll} (${PROJECTS.length})`}
              onClick={() => actions.navigateToView('work')}
            />
          </div>

          <div
            role="group"
            aria-label={isFr ? 'Filtrer les projets affichés' : 'Filter showcased projects'}
            className="flex flex-wrap gap-2 pb-10 mb-10 border-b border-[#111111]/12"
          >
            {scopeTabs.map((tab) => {
              const active = scope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setScope(tab.id)}
                  className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-[10px] border text-xs sm:text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                    active
                      ? 'bg-[#111111] border-[#111111] text-[#FAF7F3]'
                      : 'bg-white/70 border-[#111111]/15 text-[#111111]/80 hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#FAF7F3]/70' : 'text-[#111111]/45'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </BlurReveal>

        <ProjectStickyShowcase projects={visibleProjects} />

        {scope === 'featured' && (
          <div className="mt-14 pt-8 border-t border-[#111111]/12 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#111111]/65">
              {isFr
                ? `Affichage des ${meta.featuredProjects.length} études phares sur ${PROJECTS.length} réalisations.`
                : `Showing ${meta.featuredProjects.length} curated case studies out of ${PROJECTS.length} shipped projects.`}
            </p>
            <button
              type="button"
              onClick={() => setScope('all')}
              className="px-4 py-2 rounded-[10px] border border-[#111111]/20 bg-white text-xs font-semibold uppercase tracking-[0.12em] text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F3] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              {isFr ? `Déplier les ${PROJECTS.length} projets ici` : `Expand all ${PROJECTS.length} projects here`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
