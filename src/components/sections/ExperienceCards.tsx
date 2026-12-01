import { GitHubContributionsCard } from '@/components/features/GitHubContributionsCard';
import { LinkedInCareerCard } from '@/components/features/LinkedInCareerCard';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { usePortfolio } from '@/context/PortfolioContext';

export function ExperienceCards() {
  const { meta } = usePortfolio();
  const { experience } = meta.t;

  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#FAF7F3]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <BlurReveal>
          <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-none tracking-[-0.02em] text-[#111111] mb-12 sm:mb-14">
            {experience.title}
          </h2>
        </BlurReveal>

        {/* Dinq.me-inspired LinkedIn Career Curve + GitHub Contributions Bento Row */}
        <BlurReveal delay={60}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <LinkedInCareerCard />
            <GitHubContributionsCard />
          </div>
        </BlurReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {experience.work.map((job, idx) => (
            <BlurReveal key={`${job.company}-${job.period}`} delay={idx * 90} className="h-full">
              <article className="slant-card h-full bg-[#111111] text-[#FAF7F3] rounded-[20px] p-6 sm:p-7 min-h-[330px] flex flex-col justify-between gap-8">
                <p className="text-[17px] leading-[1.45] tracking-[-0.02em] text-[#FAF7F3]/95">
                  {job.highlight}
                </p>

                <div className="flex items-center gap-3.5 pt-2">
                  {job.company.startsWith('Orange') ? (
                    <img
                      src="/images/orange-logo.png"
                      alt="Orange"
                      width={44}
                      height={44}
                      className="w-11 h-11 rounded-[10px] object-cover shrink-0 border border-[#FAF7F3]/20"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-full bg-[#FAF7F3]/12 border border-[#FAF7F3]/20 flex items-center justify-center text-xs font-semibold tracking-wider text-[#FAF7F3] shrink-0"
                    >
                      {job.monogram}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-medium leading-tight tracking-[-0.02em] text-[#FAF7F3] truncate">
                      {job.company}
                    </h3>
                    <p className="text-[13px] font-light leading-tight tracking-[-0.02em] text-[#FAF7F3]/65 mt-0.5 tabular-nums">
                      {job.role} · {job.period}
                    </p>
                  </div>
                </div>
              </article>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
