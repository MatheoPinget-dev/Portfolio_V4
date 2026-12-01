import { Fragment } from 'react';
import { DailyStack } from '@/components/sections/DailyStack';
import { BlurReveal } from '@/components/ui/BlurReveal';
import { usePortfolio } from '@/context/PortfolioContext';

export function ServicesList() {
  const { meta } = usePortfolio();
  const { services } = meta.t;

  return (
    <section id="skills" className="py-20 sm:py-28 bg-[#FAF7F3]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <BlurReveal>
          <h2 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold leading-none tracking-[-0.02em] text-[#111111] mb-10 sm:mb-14">
            {services.title}
          </h2>
        </BlurReveal>

        <div className="border-t border-[#111111]/12">
          {services.rows.map((row, idx) => (
            <BlurReveal key={row.title} delay={idx * 65}>
              <div className="group border-b border-[#111111]/12 py-7 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-3 transition-[border-color] duration-200 hover:border-[#111111]/45">
                <div className="flex items-baseline gap-4 min-w-0">
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#111111]/40 tabular-nums shrink-0"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-2xl sm:text-[32px] font-medium leading-[1.2] tracking-[-0.02em] text-[#111111] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:translate-x-1.5">
                    {row.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-[18px] font-normal tracking-[-0.02em] text-[#111111]/55 group-hover:text-[#111111] transition-colors duration-200 pl-7 lg:pl-0">
                  {row.items.map((item, itemIdx) => (
                    <Fragment key={item}>
                      <span>{item}</span>
                      {itemIdx < row.items.length - 1 && (
                        <span aria-hidden="true" className="text-[#111111]/30">
                          •
                        </span>
                      )}
                    </Fragment>
                  ))}
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>

        <BlurReveal delay={160}>
          <DailyStack />
        </BlurReveal>
      </div>
    </section>
  );
}
