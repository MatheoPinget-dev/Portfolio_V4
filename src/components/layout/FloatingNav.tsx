import { useEffect, useRef, useState } from 'react';
import { MoreHorizontal, X } from 'lucide-react';
import { RollingText } from '@/components/ui/RollingText';
import { usePortfolio } from '@/context/PortfolioContext';

export function FloatingNav() {
  const { state, actions, meta } = usePortfolio();
  const { nav, skipToContent } = meta.t;
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const handleAnchor = (sectionId: string) => {
    setOpen(false);
    if (state.view !== 'home') {
      actions.navigateToView('home', sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuEntries = [
    {
      label: nav.about,
      tone: 'bg-[#FAF7F3] text-[#111111] hover:bg-white',
      onClick: () => handleAnchor('about'),
    },
    {
      label: nav.services,
      tone: 'bg-[#FAF7F3]/90 text-[#111111] hover:bg-white',
      onClick: () => handleAnchor('skills'),
    },
    {
      label: nav.projects,
      tone: 'bg-[#FAF7F3]/75 text-[#111111] hover:bg-white',
      onClick: () => {
        setOpen(false);
        actions.navigateToView('work');
      },
    },
    {
      label: nav.experience,
      tone: 'bg-[#FAF7F3]/60 text-[#111111] hover:bg-white',
      onClick: () => handleAnchor('experience'),
    },
    {
      label: nav.certifications,
      tone: 'bg-[#FAF7F3]/50 text-[#111111] hover:bg-white',
      onClick: () => handleAnchor('certifications'),
    },
    {
      label: nav.cv,
      tone: 'bg-[#FAF7F3]/40 text-[#111111] hover:bg-white',
      onClick: () => {
        setOpen(false);
        actions.navigateToView('cv');
      },
    },
    {
      label: nav.contact,
      tone: 'bg-[#FAF7F3]/30 text-[#111111] hover:bg-white',
      onClick: () => handleAnchor('contact'),
    },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-40 flex justify-center px-4">
      <a
        href="#main-content"
        className="pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-[#111111] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#FAF7F3]"
      >
        {skipToContent}
      </a>

      <div
        ref={containerRef}
        style={{ viewTransitionName: 'persistent-nav' }}
        className="pointer-events-auto w-[min(324px,calc(100vw-2rem))] rounded-[16px] bg-[#111111] text-[#FAF7F3] p-2 pl-4 shadow-[0_12px_32px_rgba(0,0,0,0.22)] border border-[#FAF7F3]/10"
      >
        <div className="flex items-center justify-between gap-2 min-h-[44px]">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              actions.navigateToView('home');
            }}
            className="text-[20px] font-semibold tracking-[-0.04em] text-[#FAF7F3] hover:opacity-80 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3] rounded-[6px] px-1"
          >
            {nav.brand}
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={actions.toggleLang}
              aria-label={nav.switchLang}
              className="inline-flex items-center justify-center min-h-[38px] px-2.5 rounded-[9px] border border-[#FAF7F3]/20 text-xs font-medium text-[#FAF7F3]/85 hover:border-[#FAF7F3]/50 hover:text-[#FAF7F3] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
            >
              {state.lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="floating-nav-menu"
              aria-label={open ? nav.menuClose : nav.menuOpen}
              className="inline-flex items-center justify-center w-11 h-[38px] rounded-[10px] bg-[#FAF7F3] text-[#111111] hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
            >
              {open ? <X size={17} aria-hidden="true" /> : <MoreHorizontal size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <nav
              id="floating-nav-menu"
              aria-label="Menu principal"
              aria-hidden={!open}
              className="mt-3 pb-2 pr-2 flex flex-col items-start gap-1.5"
            >
              {menuEntries.map((entry, idx) => (
                <button
                  key={entry.label}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={entry.onClick}
                  style={open ? { transitionDelay: `${idx * 35}ms` } : undefined}
                  className={`group min-h-[38px] px-4 py-1.5 rounded-[10px] text-sm font-medium tracking-[-0.02em] transition-[background-color,transform,opacity] duration-200 hover:translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3] ${
                    open ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
                  } ${entry.tone}`}
                >
                  <RollingText text={entry.label} />
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
