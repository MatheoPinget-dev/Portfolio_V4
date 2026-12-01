import { BlurReveal } from '@/components/ui/BlurReveal';
import { RollingText } from '@/components/ui/RollingText';
import { usePortfolio } from '@/context/PortfolioContext';
import { PROFILE } from '@/data/profile';

export function Footer() {
  const { state, actions, meta } = usePortfolio();
  const { footer } = meta.t;

  const scrollToSection = (sectionId: string) => {
    if (state.view !== 'home') {
      actions.navigateToView('home', sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#111111] text-[#FAF7F3] pt-20 sm:pt-28 overflow-hidden">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1.02fr)_minmax(0,1fr)] gap-10 lg:gap-10 pb-16 sm:pb-24">
          <div className="md:col-span-2 lg:col-span-1 min-w-0">
            <BlurReveal>
              <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[0.98] tracking-[-0.025em] text-[#FAF7F3]">
                {footer.headlineLine1}
                <br />
                {footer.headlineLine2}
                <br />
                {footer.headlineLine3}
              </h2>
            </BlurReveal>
          </div>

          <div className="min-w-0 space-y-5">
            <BlurReveal delay={80}>
              <h4 className="text-xl sm:text-[24px] font-medium tracking-[-0.02em] text-[#FAF7F3]">
                {footer.quickLinksTitle}
              </h4>
            </BlurReveal>
            <BlurReveal delay={140}>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => actions.navigateToView('home')}
                  className="group min-h-[38px] px-4 py-1.5 rounded-[8px] bg-[#FAF7F3] text-[#111111] text-sm font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
                >
                  <RollingText text={footer.links.home} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="group min-h-[38px] px-4 py-1.5 rounded-[8px] bg-[#FAF7F3]/90 text-[#111111] text-sm font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
                >
                  <RollingText text={footer.links.about} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('skills')}
                  className="group min-h-[38px] px-4 py-1.5 rounded-[8px] bg-[#FAF7F3]/75 text-[#111111] text-sm font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
                >
                  <RollingText text={footer.links.services} />
                </button>
                <button
                  type="button"
                  onClick={() => actions.navigateToView('work')}
                  className="group min-h-[38px] px-4 py-1.5 rounded-[8px] bg-[#FAF7F3]/60 text-[#111111] text-sm font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
                >
                  <RollingText text={footer.links.work} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('certifications')}
                  className="group min-h-[38px] px-4 py-1.5 rounded-[8px] bg-[#FAF7F3]/50 text-[#111111] text-sm font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
                >
                  <RollingText text={footer.links.certifications} />
                </button>
                <button
                  type="button"
                  onClick={() => actions.navigateToView('cv')}
                  className="group min-h-[38px] px-4 py-1.5 rounded-[8px] bg-[#FAF7F3]/40 text-[#111111] text-sm font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
                >
                  <RollingText text={footer.links.cv} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="group min-h-[38px] px-4 py-1.5 rounded-[8px] bg-[#FAF7F3]/35 text-[#111111] text-sm font-medium hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
                >
                  <RollingText text={footer.links.contact} />
                </button>
              </div>
            </BlurReveal>
          </div>

          <div className="min-w-0 space-y-4">
            <BlurReveal delay={160}>
              <h4 className="text-xl sm:text-[24px] font-medium tracking-[-0.02em] text-[#FAF7F3]">
                {footer.contactTitle}
              </h4>
              <div className="mt-4 space-y-2 text-[17px] tracking-[-0.02em] text-[#FAF7F3]/90">
                <p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3] rounded-[4px]"
                  >
                    {PROFILE.email}
                  </a>
                </p>
                <p className="text-sm text-[#FAF7F3]/65 tabular-nums">{PROFILE.phone}</p>
                <p className="text-sm text-[#FAF7F3]/65 sm:whitespace-nowrap">{PROFILE.location}</p>
              </div>
            </BlurReveal>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="w-full overflow-hidden select-none pt-2">
        <p className="font-bold text-[clamp(4.5rem,21vw,340px)] leading-[0.82] tracking-[-0.04em] text-[#FAF7F3]/10 text-center whitespace-nowrap">
          {footer.watermark}
        </p>
      </div>
    </footer>
  );
}
