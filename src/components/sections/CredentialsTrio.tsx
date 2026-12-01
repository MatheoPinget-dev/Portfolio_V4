import { ArrowButtonDark } from '@/components/ui/ArrowLink';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { usePortfolio } from '@/context/PortfolioContext';
import { PROFILE } from '@/data/profile';

export function CredentialsTrio() {
  const { actions, meta } = usePortfolio();
  const { credentials } = meta.t;

  return (
    <section id="credentials" className="py-20 sm:py-28 bg-[#FAF7F3]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <BlurReveal>
          <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-none tracking-[-0.02em] text-[#111111] mb-12 sm:mb-14">
            {credentials.title}
          </h2>
        </BlurReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <BlurReveal delay={0} className="h-full">
            <a
              href={PROFILE.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-full min-h-[420px] rounded-[20px] overflow-hidden bg-[#111111] p-7 flex flex-col justify-end text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <img
                src="/images/voyage.jpg"
                alt={credentials.certCardTitle}
                width={640}
                height={480}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-45 transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grayscale-0 group-hover:opacity-65 group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/70 to-[#111111]/25"
              />
              <div className="relative z-10 space-y-2.5">
                <p className="text-sm font-normal tracking-[-0.02em] text-[#FAF7F3]/75 tabular-nums">
                  {credentials.certCardMeta}
                </p>
                <h3 className="text-2xl sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#FAF7F3]">
                  {credentials.certCardTitle}
                </h3>
                <p className="text-[15px] leading-[1.45] tracking-[-0.02em] text-[#FAF7F3]/80">
                  {credentials.certCardDesc}
                </p>
              </div>
            </a>
          </BlurReveal>

          <BlurReveal delay={90} className="h-full">
            <button
              type="button"
              onClick={() => actions.navigateToView('cv')}
              className="group relative w-full h-full min-h-[420px] rounded-[20px] overflow-hidden bg-[#111111] p-7 flex flex-col justify-end text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <img
                src="/images/randonee.jpg"
                alt={credentials.eduCardTitle}
                width={640}
                height={480}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grayscale-0 group-hover:opacity-70 group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/70 to-[#111111]/25"
              />
              <div className="relative z-10 space-y-2.5">
                <p className="text-sm font-normal tracking-[-0.02em] text-[#FAF7F3]/75 tabular-nums">
                  {credentials.eduCardMeta}
                </p>
                <h3 className="text-2xl sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#FAF7F3]">
                  {credentials.eduCardTitle}
                </h3>
                <p className="text-[15px] leading-[1.45] tracking-[-0.02em] text-[#FAF7F3]/80">
                  {credentials.eduCardDesc}
                </p>
              </div>
            </button>
          </BlurReveal>

          <BlurReveal delay={180} className="h-full">
            <div className="h-full min-h-[420px] rounded-[20px] bg-[#111111] p-7 sm:p-8 flex flex-col justify-between gap-8">
              <p className="text-3xl sm:text-[38px] font-normal leading-[1.14] tracking-[-0.02em] text-[#FAF7F3]">
                {credentials.ctaStatement}
              </p>
              <div>
                <ArrowButtonDark
                  label={credentials.ctaButton}
                  onClick={() => actions.navigateToView('cv')}
                />
              </div>
            </div>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
