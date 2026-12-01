import { ArrowRight, ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import type { Project } from '@/types';

interface ProjectStickyShowcaseProps {
  projects: Project[];
  emptyMessage?: string;
}

export function ProjectStickyShowcase({ projects, emptyMessage }: ProjectStickyShowcaseProps) {
  const { state, actions, meta } = usePortfolio();
  const isFr = state.lang === 'fr';
  const { openDetails, modal } = meta.t.work;

  const [activeIdx, setActiveIdx] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const slugsKey = projects.map((p) => p.slug).join('|');
  const [prevSlugsKey, setPrevSlugsKey] = useState(slugsKey);
  if (prevSlugsKey !== slugsKey) {
    setPrevSlugsKey(slugsKey);
    setActiveIdx(0);
  }

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, projects.length);
  }, [slugsKey, projects.length]);

  useEffect(() => {
    if (projects.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-sticky-idx');
            if (idxAttr !== null) {
              setActiveIdx(Number(idxAttr));
            }
          }
        }
      },
      {
        rootMargin: '-30% 0px -48% 0px',
        threshold: 0.08,
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [slugsKey, projects.length]);

  if (projects.length === 0) {
    return (
      <div className="rounded-[20px] border border-[#111111]/12 bg-white/70 p-12 text-center text-base text-[#111111]/65">
        {emptyMessage ?? (isFr ? 'Aucun projet correspondant.' : 'No matching projects.')}
      </div>
    );
  }

  const currentProject = projects[Math.min(activeIdx, projects.length - 1)] ?? projects[0];
  const currentLoc = currentProject[state.lang];
  const openCaseLabel = isFr ? 'Lire l’étude de cas' : 'Read case study';

  const jumpToCard = (idx: number) => {
    setActiveIdx(idx);
    cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left Scrolling Cards */}
      <div className="lg:col-span-7 space-y-10 lg:space-y-14 min-w-0">
        {projects.map((project, idx) => {
          const loc = project[state.lang];
          const isCurrent = idx === activeIdx;

          return (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-sticky-idx={idx}
              className="space-y-4"
            >
              <button
                type="button"
                onClick={() => actions.openProject(project.slug)}
                aria-label={`${loc.title} — ${openDetails}`}
                className={`group w-full text-left rounded-[22px] bg-[#111111] p-6 sm:p-8 border transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  isCurrent
                    ? 'border-[#111111] shadow-[0_24px_48px_rgba(17,17,17,0.18)]'
                    : 'border-[#111111]/15 shadow-[0_12px_28px_rgba(17,17,17,0.10)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FAF7F3]/55">
                      <span className="tabular-nums">
                        {String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                      </span>
                      <span>·</span>
                      <span>{loc.categoryLabel}</span>
                    </div>
                    <p className="text-sm sm:text-base font-normal text-[#FAF7F3]/90 max-w-xl leading-snug">
                      {loc.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="h-9 w-9 rounded-[9px] bg-[#FAF7F3]/10 border border-[#FAF7F3]/15 text-[#FAF7F3] inline-flex items-center justify-center shrink-0 transition-[transform,background-color,color] duration-300 group-hover:bg-[#FAF7F3] group-hover:text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                {/* Elevated Paper/Studio Preview Frame */}
                <div className="mt-6 rounded-[14px] overflow-hidden border border-[#FAF7F3]/15 bg-[#1b1b1d] shadow-2xl translate-y-1.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                  <div className="flex items-center justify-between px-3.5 py-2 bg-[#161618] border-b border-[#FAF7F3]/10">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[#FAF7F3]/35" />
                      <span className="h-2 w-2 rounded-full bg-[#FAF7F3]/20" />
                      <span className="h-2 w-2 rounded-full bg-[#FAF7F3]/20" />
                    </div>
                    {project.impact && (
                      <span className="px-2 py-0.5 rounded bg-[#FAF7F3]/10 font-mono text-[10px] text-[#FAF7F3] tabular-nums">
                        {project.impact}
                      </span>
                    )}
                  </div>
                  <img
                    src={project.image}
                    alt={loc.title}
                    width={960}
                    height={600}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </button>

              {/* Mobile inline summary (< lg) */}
              <div className="lg:hidden rounded-[16px] p-5 bg-white/80 border border-[#111111]/12 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                    {loc.title}
                  </h3>
                  {project.impact && (
                    <span className="font-mono text-xs text-[#111111]/70 tabular-nums shrink-0">
                      {project.impact}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#111111]/70 leading-relaxed">{loc.description}</p>
                <button
                  type="button"
                  onClick={() => actions.openProject(project.slug)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]"
                >
                  <span>{openCaseLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Sticky Synchronized Details Panel (desktop lg+) */}
      <div className="hidden lg:block lg:col-span-5 sticky top-28 min-w-0">
        <div className="flex items-start gap-5">
          {/* Vertical clickable progress rail */}
          <div
            className="flex flex-col items-center gap-1.5 pt-2 shrink-0"
            aria-label={isFr ? 'Progression des projets' : 'Project progress'}
          >
            {projects.map((p, idx) => {
              const isActive = idx === activeIdx;
              const isMany = projects.length > 8;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => jumpToCard(idx)}
                  aria-label={`${isFr ? 'Aller à' : 'Go to'} ${p[state.lang].title}`}
                  className={`w-1 rounded-full transition-[height,background-color,opacity] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                    isActive
                      ? `${isMany ? 'h-5' : 'h-8'} bg-[#111111] opacity-100`
                      : `${isMany ? 'h-1.5' : 'h-3'} bg-[#111111]/25 hover:bg-[#111111]/60`
                  }`}
                />
              );
            })}
          </div>

          <div
            key={currentProject.slug}
            className="animate-sticky-panel-in min-w-0 flex-1 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#111111]/55">
                {currentLoc.categoryLabel}
              </span>
              {currentProject.impact && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#111111] text-[#FAF7F3] font-mono text-[11px] font-medium tabular-nums">
                  {currentProject.impact}
                </span>
              )}
              <span className="ml-auto font-mono text-[11px] text-[#111111]/45 tabular-nums">
                {String(Math.min(activeIdx + 1, projects.length)).padStart(2, '0')} /{' '}
                {String(projects.length).padStart(2, '0')}
              </span>
            </div>

            <h3 className="text-[32px] xl:text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#111111]">
              {currentLoc.title}
            </h3>

            <p className="text-[15px] text-[#111111]/75 leading-relaxed">{currentLoc.description}</p>

            {/* Key highlighted features */}
            <ul className="space-y-2.5 pt-1">
              {currentLoc.features.slice(0, 4).map((feat) => (
                <li
                  key={feat}
                  className="text-sm text-[#111111]/80 flex items-start gap-2.5 leading-relaxed"
                >
                  <span aria-hidden="true" className="mt-0.5 shrink-0 text-xs text-[#111111]">
                    ✦
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Stack pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentProject.tags.slice(0, 6).map((tag) => (
                <span
                  key={tag}
                  translate="no"
                  className="px-2.5 py-1 rounded-[6px] border border-[#111111]/15 bg-white font-mono text-[11px] text-[#111111]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => actions.openProject(currentProject.slug)}
                className="px-4 py-2.5 rounded-[10px] bg-[#111111] text-[#FAF7F3] text-xs font-semibold inline-flex items-center gap-2 hover:bg-black transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>{openCaseLabel}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>

              {currentProject.demoUrl && (
                <a
                  href={currentProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-[10px] border border-[#111111]/20 bg-white text-xs font-medium text-[#111111] hover:border-[#111111] inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>{modal.demo}</span>
                </a>
              )}

              {currentProject.githubUrl && (
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-[10px] border border-[#111111]/20 bg-white text-xs font-medium text-[#111111] hover:border-[#111111] inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  <FolderGit2 size={14} aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
