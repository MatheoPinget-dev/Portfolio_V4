import { useState, type CSSProperties } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';

type StackFilter = 'all' | 'cloud' | 'cicd' | 'sec' | 'data';

interface TechChip {
  name: string;
  cat: Exclude<StackFilter, 'all'>;
}

const TECH_ROWS: TechChip[][] = [
  [
    { name: 'Terraform', cat: 'cloud' },
    { name: 'GitLab CI', cat: 'cicd' },
    { name: 'HashiCorp Vault', cat: 'sec' },
    { name: 'Python', cat: 'data' },
    { name: 'AWS', cat: 'cloud' },
    { name: 'GitOps', cat: 'cicd' },
  ],
  [
    { name: 'Ansible', cat: 'cicd' },
    { name: 'CyberArk', cat: 'sec' },
    { name: 'GCP', cat: 'cloud' },
    { name: 'Prometheus', cat: 'data' },
    { name: 'CrowdSec', cat: 'sec' },
    { name: 'Docker', cat: 'cloud' },
  ],
  [
    { name: 'Azure', cat: 'cloud' },
    { name: 'Grafana', cat: 'data' },
    { name: 'Tailscale', cat: 'sec' },
    { name: 'Bash', cat: 'cicd' },
    { name: 'Proxmox VE', cat: 'cloud' },
    { name: 'TypeScript', cat: 'data' },
  ],
  [
    { name: 'Cloudflare Zero Trust', cat: 'sec' },
    { name: 'Traefik', cat: 'cloud' },
    { name: 'n8n', cat: 'cicd' },
    { name: 'Apache Spark', cat: 'data' },
    { name: 'pfSense', cat: 'sec' },
    { name: 'Ollama', cat: 'data' },
  ],
];

const ROW_DURATIONS = ['46s', '52s', '44s', '50s'] as const;

export function DailyStack() {
  const { state } = usePortfolio();
  const isFr = state.lang === 'fr';
  const [stackFilter, setStackFilter] = useState<StackFilter>('all');

  const filters: { id: StackFilter; label: string }[] = [
    { id: 'all', label: isFr ? 'Tout' : 'All' },
    { id: 'cloud', label: 'Cloud & IaC' },
    { id: 'cicd', label: 'CI/CD' },
    { id: 'sec', label: isFr ? 'Sécurité' : 'Security' },
    { id: 'data', label: 'Obs. & Data' },
  ];

  const renderChip = (chip: TechChip, key: string) => {
    const isHighlighted = stackFilter !== 'all' && chip.cat === stackFilter;
    const isDimmed = stackFilter !== 'all' && chip.cat !== stackFilter;

    return (
      <span
        key={key}
        translate="no"
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border font-mono text-xs whitespace-nowrap shrink-0 transition-[opacity,border-color,background-color,color] duration-300 ${
          isDimmed
            ? 'opacity-40 border-[#111111]/12 bg-[#FAF7F3] text-[#111111]/70'
            : isHighlighted
            ? 'opacity-100 border-[#111111] bg-[#111111] text-[#FAF7F3] shadow-sm'
            : 'opacity-100 border-[#111111]/15 bg-[#FAF7F3] text-[#111111]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full shrink-0 ${
            isHighlighted ? 'bg-[#FAF7F3]' : 'bg-[#111111]/45'
          }`}
        />
        <span>{chip.name}</span>
      </span>
    );
  };

  return (
    <div
      id="daily-stack"
      className="mt-14 min-w-0 overflow-hidden rounded-[20px] border border-[#111111]/12 bg-white/80 p-6 sm:p-9"
    >
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5">
        <div className="space-y-1.5 min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#111111]/50">
            {isFr ? 'STACK QUOTIDIENNE' : 'DAILY DRIVERS'}
          </p>
          <h3 className="text-2xl sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111111]">
            {isFr
              ? 'Les outils derrière chaque infrastructure livrée'
              : 'The stack behind everything I ship'}
          </h3>
        </div>

        <div
          role="group"
          aria-label={isFr ? 'Filtrer la stack quotidienne' : 'Filter daily stack'}
          className="flex flex-wrap xl:flex-nowrap items-center gap-1.5 shrink-0"
        >
          {filters.map((tab) => {
            const active = stackFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStackFilter(tab.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-[10px] font-mono text-xs border transition-[background-color,color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  active
                    ? 'bg-[#111111] text-[#FAF7F3] border-[#111111]'
                    : 'bg-[#FAF7F3] text-[#111111]/70 border-[#111111]/15 hover:border-[#111111]/45 hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-row alternating seamless infinite marquee (each half >= 3x row so width > 2x container) */}
      <div className="mt-7 space-y-2 marquee-group overflow-hidden">
        {TECH_ROWS.map((row, rIdx) => {
          const reversed = rIdx % 2 === 1;
          const halfItems = [...row, ...row, ...row];
          const trackStyle = { '--marquee-duration': ROW_DURATIONS[rIdx] } as CSSProperties;

          return (
            <div key={rIdx} className="marquee-mask py-1">
              <div
                style={trackStyle}
                className={reversed ? 'animate-tech-row-reverse' : 'animate-tech-row'}
              >
                <div className="marquee-half">
                  {halfItems.map((chip, cIdx) => renderChip(chip, `a-${rIdx}-${cIdx}`))}
                </div>
                <div className="marquee-half" aria-hidden="true">
                  {halfItems.map((chip, cIdx) => renderChip(chip, `b-${rIdx}-${cIdx}`))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
