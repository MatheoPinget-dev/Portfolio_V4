import { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ArrowLinkLight } from '@/components/ui/ArrowLink';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { usePortfolio } from '@/context/PortfolioContext';
import { CERTIFICATIONS } from '@/data/certifications';
import { PROFILE } from '@/data/profile';

export function CertificationsSection() {
  const { meta } = usePortfolio();
  const { certificationsSection } = meta.t;
  const [failedBadges, setFailedBadges] = useState<Record<string, boolean>>({});

  return (
    <section id="certifications" className="py-20 sm:py-28 bg-[#FAF7F3]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <BlurReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-none tracking-[-0.02em] text-[#111111]">
                {certificationsSection.title}
              </h2>
              <p className="text-base sm:text-[18px] leading-[1.45] tracking-[-0.02em] text-[#111111]/70">
                {certificationsSection.subtitle}
              </p>
            </div>

            <ArrowLinkLight
              label={certificationsSection.verifyAll}
              href={PROFILE.credlyUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
          </div>
        </BlurReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTIFICATIONS.map((cert, idx) => {
            const hasFailed = failedBadges[cert.shortCode];
            return (
              <BlurReveal key={cert.shortCode} delay={(idx % 4) * 60} className="h-full">
                <a
                  href={PROFILE.credlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full min-h-[248px] rounded-[18px] border border-[#111111]/12 bg-white/75 p-6 flex flex-col justify-between gap-5 transition-[border-color,background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#111111] hover:bg-white hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="h-16 w-16 rounded-[12px] border border-[#111111]/10 bg-[#FAF7F3] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                      {cert.badgeUrl && !hasFailed ? (
                        <img
                          src={cert.badgeUrl}
                          alt={cert.name}
                          width={56}
                          height={56}
                          loading="eager"
                          decoding="async"
                          onError={() =>
                            setFailedBadges((prev) => ({ ...prev, [cert.shortCode]: true }))
                          }
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <ShieldCheck size={28} className="text-[#111111]" aria-hidden="true" />
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] border border-[#111111]/12 bg-[#FAF7F3] font-mono text-[11px] font-medium text-[#111111]">
                      {cert.shortCode}
                      <ArrowUpRight
                        size={12}
                        aria-hidden="true"
                        className="text-[#111111]/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]"
                      />
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#111111]/55 tabular-nums">
                      {cert.issuer}
                    </p>
                    <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#111111]">
                      {cert.name}
                    </h3>
                    <p className="text-xs font-mono text-[#111111]/55 tabular-nums pt-0.5">
                      {cert.date}
                    </p>
                  </div>
                </a>
              </BlurReveal>
            );
          })}

          <BlurReveal delay={180} className="h-full">
            <a
              href={PROFILE.credlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full min-h-[248px] rounded-[18px] bg-[#111111] text-[#FAF7F3] p-6 flex flex-col justify-between gap-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#FAF7F3]/60">
                  {certificationsSection.credlySummaryLabel}
                </span>
                <span className="h-9 w-9 rounded-[9px] bg-[#FAF7F3] text-[#111111] inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-3xl font-semibold tracking-[-0.02em] text-[#FAF7F3] tabular-nums">
                  {certificationsSection.credlySummaryCount}
                </p>
                <p className="text-sm leading-relaxed text-[#FAF7F3]/75">
                  {certificationsSection.credlySummaryDesc}
                </p>
              </div>
            </a>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
