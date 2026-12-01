import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  FolderGit2,
  Layers,
  X,
  ZoomIn,
} from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { PROJECTS } from '@/data/projects';

const CLOSE_ANIMATION_MS = 220;

export function ProjectModal() {
  const { state, actions, meta } = usePortfolio();
  const project = meta.selectedProject;
  const { modal } = meta.t.work;

  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [switchDir, setSwitchDir] = useState<'open' | 'next' | 'prev'>('open');
  const [prevSlug, setPrevSlug] = useState<string | undefined>(project?.slug);
  const closeTimerRef = useRef<number | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  if (prevSlug !== project?.slug) {
    setPrevSlug(project?.slug);
    setIsClosing(false);
    setLightboxImage(null);
  }

  const requestClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsClosing(false);
      setSwitchDir('open');
      actions.closeProject();
    }, CLOSE_ANIMATION_MS);
  }, [isClosing, actions]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.slug === project.slug) : -1;
  const prevProject = currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  const goToSibling = useCallback(
    (slug: string | undefined, dir: 'next' | 'prev') => {
      if (!slug || isClosing) return;
      setLightboxImage(null);
      setSwitchDir(dir);
      actions.openProject(slug);
      scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [isClosing, actions]
  );

  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, [project?.slug]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          requestClose();
        }
      } else if (!lightboxImage && e.key === 'ArrowLeft' && prevProject) {
        goToSibling(prevProject.slug, 'prev');
      } else if (!lightboxImage && e.key === 'ArrowRight' && nextProject) {
        goToSibling(nextProject.slug, 'next');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, lightboxImage, prevProject, nextProject, goToSibling, requestClose]);

  if (!project) return null;

  const localized = project[state.lang];
  const prevLabel = state.lang === 'fr' ? 'Précédent' : 'Previous';
  const nextLabel = state.lang === 'fr' ? 'Suivant' : 'Next';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <button
        type="button"
        aria-label={modal.close}
        onClick={requestClose}
        className={`fixed inset-0 bg-black/75 cursor-default focus:outline-none ${
          isClosing ? 'modal-backdrop-exit' : 'modal-backdrop-enter'
        }`}
      />

      <div
        className={`relative z-10 w-full max-w-5xl max-h-[90vh] bg-[#FAF7F3] text-[#111111] border border-[#111111]/15 rounded-[20px] overflow-hidden flex flex-col shadow-[0_24px_64px_rgba(0,0,0,0.35)] ${
          isClosing ? 'modal-sheet-exit' : 'modal-sheet-enter'
        }`}
      >
        <div key={`hero-${project.slug}`} className="relative h-52 sm:h-72 shrink-0 bg-[#111111] overflow-hidden">
          <img
            src={project.image}
            alt={localized.title}
            width={1200}
            height={640}
            className="w-full h-full object-cover modal-hero-settle"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent"
          />

          {/* Top navigation strip: Prev / Index / Next + Close */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 rounded-[10px] bg-[#111111]/75 backdrop-blur-md border border-[#FAF7F3]/20 p-1">
              <button
                type="button"
                onClick={() => goToSibling(prevProject?.slug, 'prev')}
                aria-label={prevLabel}
                className="inline-flex items-center justify-center h-8 w-8 rounded-[7px] text-[#FAF7F3] hover:bg-[#FAF7F3]/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-[11px] tabular-nums text-[#FAF7F3]/85">
                {String(currentIdx + 1).padStart(2, '0')} / {PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={() => goToSibling(nextProject?.slug, 'next')}
                aria-label={nextLabel}
                className="inline-flex items-center justify-center h-8 w-8 rounded-[7px] text-[#FAF7F3] hover:bg-[#FAF7F3]/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={requestClose}
              aria-label={modal.close}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-[10px] bg-[#FAF7F3] text-[#111111] hover:bg-white transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="modal-stagger-1 absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-8 sm:right-8">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[#FAF7F3] text-[#111111] text-xs font-medium">
                {localized.categoryLabel}
              </span>
              {project.impact && (
                <span className="px-3 py-1 rounded-full border border-[#FAF7F3]/35 bg-[#111111]/80 text-[#FAF7F3] font-mono text-xs tabular-nums">
                  {project.impact}
                </span>
              )}
            </div>
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#FAF7F3]"
            >
              {localized.title}
            </h2>
          </div>
        </div>

        <div
          key={`body-${project.slug}`}
          ref={scrollBodyRef}
          className={`flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-8 ${
            switchDir === 'next' ? 'modal-switch-next' : switchDir === 'prev' ? 'modal-switch-prev' : ''
          }`}
        >
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 min-w-0 space-y-7 modal-stagger-2">
              <section className="space-y-2.5">
                <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[1.6px] text-[#111111]/55">
                  <Activity size={14} aria-hidden="true" />
                  <span>{modal.context}</span>
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#111111]/85">
                  {localized.context}
                </p>
              </section>

              <section className="space-y-2.5">
                <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[1.6px] text-[#111111]/55">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{modal.objective}</span>
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#111111]/85 whitespace-pre-line">
                  {localized.objective}
                </p>
              </section>

              {localized.features.length > 0 && (
                <section className="space-y-3">
                  <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[1.6px] text-[#111111]/55">
                    <Cpu size={14} aria-hidden="true" />
                    <span>{modal.features}</span>
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {localized.features.map((feature) => (
                      <li
                        key={feature}
                        className="p-3.5 rounded-[12px] border border-[#111111]/12 bg-white/70 text-sm text-[#111111] flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#111111] shrink-0"
                        />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {localized.competencies.length > 0 && (
                <section className="space-y-3">
                  <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[1.6px] text-[#111111]/55">
                    <Layers size={14} aria-hidden="true" />
                    <span>{modal.competencies}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {localized.competencies.map((comp) => (
                      <span
                        key={comp}
                        className="px-3 py-1.5 rounded-[8px] border border-[#111111]/15 bg-white/70 text-xs sm:text-sm text-[#111111]"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {project.gallery && project.gallery.length > 0 && (
                <section className="space-y-3 pt-4 border-t border-[#111111]/12">
                  <h3 className="text-xs font-semibold uppercase tracking-[1.6px] text-[#111111]/55">
                    {modal.gallery}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {project.gallery.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setLightboxImage(imgUrl)}
                        aria-label={`${modal.zoomImage} ${idx + 1}`}
                        className="group relative aspect-video rounded-[12px] border border-[#111111]/12 bg-white overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                      >
                        <img
                          src={imgUrl}
                          alt={`${localized.title} diagram ${idx + 1}`}
                          width={640}
                          height={360}
                          loading="lazy"
                          className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#111111] text-[#FAF7F3] opacity-85 group-hover:opacity-100"
                        >
                          <ZoomIn size={14} />
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4 min-w-0 space-y-5 modal-stagger-3">
              <div className="p-5 rounded-[14px] border border-[#111111]/12 bg-white/75 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[1.6px] text-[#111111]/55">
                  {modal.stack}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      translate="no"
                      className="px-2.5 py-1 rounded-[6px] border border-[#111111]/15 bg-[#FAF7F3] font-mono text-xs text-[#111111]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {localized.results.length > 0 && (
                <div className="p-5 rounded-[14px] bg-[#111111] text-[#FAF7F3] space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[1.6px] text-[#FAF7F3]/60">
                    {modal.results}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#FAF7F3]/95">
                    {localized.results.map((result) => (
                      <li key={result} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={15}
                          aria-hidden="true"
                          className="text-[#FAF7F3] mt-0.5 shrink-0"
                        />
                        <span className="leading-relaxed tabular-nums">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(project.githubUrl || project.demoUrl || (localized.deliverables?.length ?? 0) > 0) && (
                <div className="flex flex-col gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[10px] bg-[#111111] text-[#FAF7F3] text-sm font-medium hover:bg-black transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      <FolderGit2 size={16} aria-hidden="true" />
                      <span>{modal.code}</span>
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[10px] border border-[#111111]/20 bg-white text-[#111111] text-sm font-medium hover:border-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>{modal.demo}</span>
                    </a>
                  )}

                  {localized.deliverables?.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[10px] border border-[#111111]/20 bg-white text-[#111111] text-sm font-medium hover:border-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      <Download size={16} aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modal.zoomImage}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95"
        >
          <button
            type="button"
            aria-label={modal.closeLightbox}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 cursor-default focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label={modal.closeLightbox}
            className="fixed top-4 right-4 z-20 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[10px] bg-[#FAF7F3] text-[#111111] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <img
            src={lightboxImage}
            alt={localized.title}
            className="lightbox-enter relative z-10 max-w-full max-h-[90vh] object-contain rounded-[12px]"
          />
        </div>
      )}
    </div>
  );
}
