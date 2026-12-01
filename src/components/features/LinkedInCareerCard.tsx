import { ArrowUpRight, BarChart3, ChevronDown, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { SOCIALS } from '@/data/profile';

interface CareerNode {
  id: string;
  year: string;
  monogram: string;
  logo?: string;
  x: number;
  y: number;
  company: string;
  location: string;
  roleFr: string;
  roleEn: string;
  periodFr: string;
  periodEn: string;
  summaryFr: string;
  summaryEn: string;
}

const CAREER_NODES: CareerNode[] = [
  {
    id: 'iut1',
    year: '2021',
    monogram: 'IUT',
    x: 52,
    y: 122,
    company: 'IUT1 Grenoble',
    location: 'Grenoble, France',
    roleFr: 'Licence Réseaux & Télécoms',
    roleEn: 'Bachelor in Networks & Telecoms',
    periodFr: '2021 – 2024 · Formation',
    periodEn: '2021 – 2024 · Degree',
    summaryFr: 'Fondations systèmes Linux/Windows, routage IP, sécurité réseau et administration télécoms.',
    summaryEn: 'Linux/Windows system foundations, IP routing, network security, and telecom administration.',
  },
  {
    id: 'orange',
    year: '2022',
    monogram: 'OG',
    logo: '/images/orange-logo.png',
    x: 146,
    y: 142,
    company: 'Orange',
    location: 'France',
    roleFr: 'Technicien Réseau',
    roleEn: 'Network Technician',
    periodFr: '2022 – 2024 · Alternance',
    periodEn: '2022 – 2024 · Apprenticeship',
    summaryFr: 'Configuration routeurs/switches/pare-feux et outillage Python de diagnostic fibre optique.',
    summaryEn: 'Enterprise router, switch & firewall deployments plus Python optical-fiber diagnostics.',
  },
  {
    id: 'insa',
    year: '2024',
    monogram: 'IN',
    x: 240,
    y: 92,
    company: 'Labo DISP · INSA Lyon',
    location: 'Lyon, France',
    roleFr: 'Stagiaire Recherche Opérationnelle',
    roleEn: 'Operations Research Intern',
    periodFr: '2024 · Stage Recherche',
    periodEn: '2024 · Research',
    summaryFr: 'Heuristiques Python (Gloutonne + Tabou, Beam Search) sur entrepôts automatisés double profondeur.',
    summaryEn: 'Python optimization heuristics (Greedy + Tabu, Beam Search) on double-deep automated warehouses.',
  },
  {
    id: 'ob',
    year: '2024–27',
    monogram: 'OB',
    logo: '/images/orange-logo.png',
    x: 334,
    y: 66,
    company: 'Orange Business · CESI',
    location: 'Lyon, France',
    roleFr: 'Ingénieur DevOps',
    roleEn: 'DevOps Engineer',
    periodFr: '2024 – 2027 · Alternance',
    periodEn: '2024 – 2027 · Apprenticeship',
    summaryFr: 'Terraform, Ansible, GitLab CI, HashiCorp Vault et automatisation Cloud (démantèlement 1h → 7m).',
    summaryEn: 'Terraform, Ansible, GitLab CI, HashiCorp Vault & Cloud automation (VM unbuild 1h → 7m).',
  },
  {
    id: 'or-ro',
    year: '2026',
    monogram: 'OR',
    logo: '/images/orange-logo.png',
    x: 428,
    y: 42,
    company: 'Orange Innovation Romania',
    location: 'Bucarest, Roumanie',
    roleFr: 'Ingénieur DevOps Cloud',
    roleEn: 'Cloud DevOps Engineer',
    periodFr: 'Août – Oct. 2026 · Mobilité',
    periodEn: 'Aug – Oct 2026 · Mobility',
    summaryFr: 'GCP (VPC, PSC), bascules BGP 205s → 35s, streaming mémoire Cloud Run et exports BigQuery.',
    summaryEn: 'GCP (VPC, PSC), BGP failover cut 205s → 35s, Cloud Run in-memory streaming & BigQuery.',
  },
];

const TRAJECTORY_SPLITS = [
  {
    pct: 35,
    labelFr: 'Réseaux & Systèmes',
    labelEn: 'Networks & Systems',
    years: '2021–2024',
    bg: 'bg-[#EFECE6] text-[#111111]',
  },
  {
    pct: 15,
    labelFr: 'Recherche & Algo',
    labelEn: 'OR & Algorithms',
    years: '2024',
    bg: 'bg-[#D6D2C9] text-[#111111]',
  },
  {
    pct: 50,
    labelFr: 'Cloud, IaC & DevOps',
    labelEn: 'Cloud, IaC & DevOps',
    years: '2024–2027',
    bg: 'bg-[#111111] text-[#FAF7F3]',
  },
] as const;

export function LinkedInCareerCard() {
  const { state, actions } = usePortfolio();
  const isFr = state.lang === 'fr';
  const [selectedIdx, setSelectedIdx] = useState(3); // Default to Orange Business · CESI
  const [analysisOpen, setAnalysisOpen] = useState(false);

  const linkedinUrl =
    SOCIALS.find((s) => s.icon === 'linkedin')?.url ??
    'https://www.linkedin.com/in/matheo-pinget-8a60252a9/';

  const activeNode = CAREER_NODES[selectedIdx] ?? CAREER_NODES[3];

  return (
    <article
      aria-label={isFr ? 'Trajectoire LinkedIn & Carrière' : 'LinkedIn Career Trajectory'}
      className="rounded-[20px] border border-[#111111]/12 bg-white/85 p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0"
    >
      {/* Header (dinq.me LinkedIn card style) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-[10px] bg-[#111111] text-[#FAF7F3] flex items-center justify-center shrink-0">
            <Linkedin size={18} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-[#111111] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded"
            >
              <span>in/matheo-pinget</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="text-[#111111]/50 group-hover:text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <p className="font-mono text-[11px] text-[#111111]/55">
              {isFr ? 'Cliquez un jalon du parcours' : 'Click any career milestone'}
            </p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-[8px] border border-[#111111]/12 bg-[#FAF7F3] font-mono text-[11px] text-[#111111]/75 tabular-nums">
          2021 → 2027
        </span>
      </div>

      {/* Career Trajectory Curve SVG (inspired by dinq.me/elonfeng) */}
      <div className="relative rounded-[14px] border border-[#111111]/10 bg-[#FAF7F3] px-3 pt-4 pb-3">
        <svg viewBox="0 0 480 184" className="w-full h-44 overflow-visible" role="img" aria-label={isFr ? 'Courbe d’évolution de carrière' : 'Career progression curve'}>
          <defs>
            <linearGradient id="careerAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#111111" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#111111" stopOpacity="0.01" />
            </linearGradient>
            {CAREER_NODES.filter((n) => n.logo).map((n) => (
              <clipPath key={`clip-${n.id}`} id={`clip-${n.id}`}>
                <circle cx={n.x} cy={n.y} r="13.5" />
              </clipPath>
            ))}
          </defs>

          {/* Dashed vertical reference lines + year labels */}
          {CAREER_NODES.map((node) => (
            <g key={node.id}>
              <line
                x1={node.x}
                y1="14"
                x2={node.x}
                y2="156"
                stroke="#111111"
                strokeOpacity="0.14"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={node.x}
                y="174"
                textAnchor="middle"
                className="font-mono text-[10px] fill-[#111111]/55 tabular-nums"
              >
                {node.year}
              </text>
            </g>
          ))}

          {/* Area under career curve */}
          <path
            d="M 52 122 C 99 132, 100 142, 146 142 C 193 142, 193 92, 240 92 C 287 92, 287 66, 334 66 C 381 66, 381 42, 428 42 L 428 156 L 52 156 Z"
            fill="url(#careerAreaGrad)"
          />

          {/* Smooth bezier career trajectory curve */}
          <path
            d="M 52 122 C 99 132, 100 142, 146 142 C 193 142, 193 92, 240 92 C 287 92, 287 66, 334 66 C 381 66, 381 42, 428 42"
            fill="none"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Interactive milestone nodes */}
          {CAREER_NODES.map((node, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.year} — ${node.company}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIdx(idx);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {isSelected && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="21"
                    fill="#111111"
                    fillOpacity="0.1"
                  />
                )}
                {node.logo ? (
                  <>
                    <image
                      href={node.logo}
                      x={node.x - 13.5}
                      y={node.y - 13.5}
                      width="27"
                      height="27"
                      clipPath={`url(#clip-${node.id})`}
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? '15.5' : '13.5'}
                      fill="none"
                      stroke="#111111"
                      strokeWidth={isSelected ? '2.5' : '1.4'}
                    />
                  </>
                ) : (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? '15.5' : '13.5'}
                      fill={isSelected ? '#111111' : '#FFFFFF'}
                      stroke="#111111"
                      strokeWidth={isSelected ? '2' : '1.4'}
                    />
                    <text
                      x={node.x}
                      y={node.y + 3.5}
                      textAnchor="middle"
                      className={`font-mono text-[9.5px] font-semibold select-none ${
                        isSelected ? 'fill-[#FAF7F3]' : 'fill-[#111111]'
                      }`}
                    >
                      {node.monogram}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Milestone Detail Box */}
      <div
        key={activeNode.id}
        className="animate-sticky-panel-in rounded-[12px] bg-[#FAF7F3] border border-[#111111]/10 p-4 space-y-1.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#111111]/55 tabular-nums">
            {isFr ? activeNode.periodFr : activeNode.periodEn} · {activeNode.location}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[#111111]">
            {activeNode.logo && (
              <img
                src={activeNode.logo}
                alt="Orange"
                width={18}
                height={18}
                className="h-[18px] w-[18px] rounded-[4px] object-cover shrink-0"
              />
            )}
            <span>{activeNode.company}</span>
          </span>
        </div>
        <h3 className="text-base font-semibold tracking-[-0.02em] text-[#111111]">
          {isFr ? activeNode.roleFr : activeNode.roleEn}
        </h3>
        <p className="text-sm leading-relaxed text-[#111111]/75">
          {isFr ? activeNode.summaryFr : activeNode.summaryEn}
        </p>
      </div>

      {/* Expandable Career Trajectory Breakdown (dinq.me segmented bar) */}
      {analysisOpen && (
        <div className="rounded-[14px] border border-[#111111]/12 bg-[#FAF7F3] p-4 space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#111111]/55">
              {isFr ? 'Répartition de trajectoire' : 'Career Trajectory Breakdown'}
            </p>
            <button
              type="button"
              onClick={() => actions.navigateToView('cv')}
              className="font-mono text-[11px] text-[#111111] underline underline-offset-4 hover:opacity-75"
            >
              {isFr ? 'Ouvrir le CV →' : 'Open Resume →'}
            </button>
          </div>

          <div className="flex w-full h-11 rounded-[10px] overflow-hidden border border-[#111111]/15">
            {TRAJECTORY_SPLITS.map((seg) => (
              <div
                key={seg.labelEn}
                style={{ width: `${seg.pct}%` }}
                className={`${seg.bg} px-2 flex items-center justify-center border-r last:border-r-0 border-[#111111]/15`}
              >
                <span className="font-mono text-xs font-semibold tabular-nums">{seg.pct}%</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {TRAJECTORY_SPLITS.map((seg) => (
              <div key={seg.labelEn} className="text-xs">
                <p className="font-medium text-[#111111]">{isFr ? seg.labelFr : seg.labelEn}</p>
                <p className="font-mono text-[11px] text-[#111111]/55 tabular-nums">{seg.years}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Analysis Button (dinq.me pattern) */}
      <button
        type="button"
        aria-expanded={analysisOpen}
        onClick={() => setAnalysisOpen((prev) => !prev)}
        className="w-full min-h-[42px] px-4 py-2 rounded-[10px] border border-[#111111]/15 bg-[#FAF7F3] hover:bg-[#111111] hover:text-[#FAF7F3] text-xs font-medium text-[#111111] inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
      >
        <BarChart3 size={14} aria-hidden="true" />
        <span>{isFr ? 'Analyse Carrière' : 'Analysis'}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-200 ${analysisOpen ? 'rotate-180' : ''}`}
        />
      </button>
    </article>
  );
}
