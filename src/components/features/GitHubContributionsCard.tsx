import { ArrowUpRight, BarChart3, ChevronDown, FolderGit2, Github } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import {
  GITHUB_FALLBACK_CONTRIBUTIONS,
  GITHUB_FALLBACK_STATS,
  GITHUB_FEATURED_REPOS,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  type GitHubContributionDay,
} from '@/data/github';

const LEVEL_COLORS: Record<GitHubContributionDay['level'], string> = {
  0: 'bg-[#EFECE6] border-[#111111]/[0.06]',
  1: 'bg-[#C9C5BC] border-[#111111]/10',
  2: 'bg-[#8A867E] border-[#111111]/15',
  3: 'bg-[#43413E] border-[#111111]/25',
  4: 'bg-[#111111] border-[#111111]',
};

interface WeekColumn {
  days: (GitHubContributionDay | null)[];
  monthLabel?: string;
}

function buildWeeks(days: GitHubContributionDay[], rangeMonths: 6 | 12, lang: 'fr' | 'en'): WeekColumn[] {
  const numWeeks = rangeMonths === 6 ? 26 : 52;
  const targetDays = numWeeks * 7;
  const slice = days.slice(-targetDays);
  if (slice.length === 0) return [];

  const monthFmt = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { month: 'short' });
  const weeks: WeekColumn[] = [];
  let lastMonth = -1;

  for (let i = 0; i < slice.length; i += 7) {
    const colDays: (GitHubContributionDay | null)[] = [];
    let colMonthLabel: string | undefined;

    for (let d = 0; d < 7; d++) {
      const item = slice[i + d] ?? null;
      colDays.push(item);
      if (item && d === 0) {
        const dt = new Date(`${item.date}T00:00:00`);
        const m = dt.getMonth();
        if (m !== lastMonth) {
          lastMonth = m;
          const rawLabel = monthFmt.format(dt).replace('.', '');
          colMonthLabel = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);
        }
      }
    }

    weeks.push({ days: colDays, monthLabel: colMonthLabel });
  }

  return weeks;
}

export function GitHubContributionsCard() {
  const { state } = usePortfolio();
  const isFr = state.lang === 'fr';

  const [contributions, setContributions] = useState<GitHubContributionDay[]>(GITHUB_FALLBACK_CONTRIBUTIONS);
  const [totalLastYear, setTotalLastYear] = useState<number>(GITHUB_FALLBACK_STATS.totalLastYear);
  const [rangeMonths, setRangeMonths] = useState<6 | 12>(6);
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(null);
  const [analysisOpen, setAnalysisOpen] = useState(false);

  // Live refresh from public GitHub contributions endpoint with silent fallback to bundled real snapshot
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { total?: { lastYear?: number }; contributions?: GitHubContributionDay[] } | null) => {
        if (data?.contributions?.length) {
          setContributions(data.contributions);
          if (typeof data.total?.lastYear === 'number') {
            setTotalLastYear(data.total.lastYear);
          }
        }
      })
      .catch(() => {
        // Keep bundled real snapshot cleanly if offline / CORS blocked
      });

    return () => controller.abort();
  }, []);

  const weeks = useMemo(
    () => buildWeeks(contributions, rangeMonths, state.lang),
    [contributions, rangeMonths, state.lang]
  );

  const longestStreak = useMemo(() => {
    let best = 0;
    let cur = 0;
    for (const d of contributions) {
      if (d.count > 0) {
        cur += 1;
        if (cur > best) best = cur;
      } else {
        cur = 0;
      }
    }
    return best;
  }, [contributions]);

  const activeDaysCount = useMemo(
    () => contributions.filter((d) => d.count > 0).length,
    [contributions]
  );

  const hoveredText = useMemo(() => {
    if (!hoveredDay) {
      return isFr
        ? `${totalLastYear} contributions sur les 12 derniers mois`
        : `${totalLastYear} contributions over the last 12 months`;
    }
    const formattedDate = new Intl.DateTimeFormat(isFr ? 'fr-FR' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(`${hoveredDay.date}T00:00:00`));
    const unit = hoveredDay.count === 1 ? 'contribution' : 'contributions';
    return `${hoveredDay.count} ${unit} · ${formattedDate}`;
  }, [hoveredDay, totalLastYear, isFr]);

  return (
    <article
      aria-label={isFr ? 'Activité GitHub' : 'GitHub Activity'}
      className="rounded-[20px] border border-[#111111]/12 bg-white/85 p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0"
    >
      {/* Card Header (dinq.me style) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-[10px] bg-[#111111] text-[#FAF7F3] flex items-center justify-center shrink-0">
            <Github size={19} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-[#111111] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded"
            >
              <span className="truncate">@{GITHUB_USERNAME}</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="text-[#111111]/50 group-hover:text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <p className="font-mono text-[11px] text-[#111111]/55 tabular-nums">
              {hoveredText}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label={isFr ? 'Période des contributions' : 'Contribution range'}
          className="inline-flex items-center p-0.5 rounded-[9px] bg-[#FAF7F3] border border-[#111111]/12 shrink-0"
        >
          {([6, 12] as const).map((m) => {
            const active = rangeMonths === m;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => setRangeMonths(m)}
                className={`px-2.5 py-1 rounded-[7px] font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  active
                    ? 'bg-[#111111] text-[#FAF7F3]'
                    : 'text-[#111111]/60 hover:text-[#111111]'
                }`}
              >
                {m}m
              </button>
            );
          })}
        </div>
      </div>

      {/* Monochrome Contribution Heatmap */}
      <div className="min-w-0 overflow-x-auto pb-1">
        <div className="inline-block min-w-full">
          {/* Month axis */}
          <div
            className="grid gap-[3px] mb-1.5"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(9px, 1fr))` }}
            aria-hidden="true"
          >
            {weeks.map((week, idx) => (
              <span
                key={idx}
                className="font-mono text-[10px] text-[#111111]/45 whitespace-nowrap leading-none"
              >
                {week.monthLabel ?? ''}
              </span>
            ))}
          </div>

          {/* 7-row week columns */}
          <div
            className="grid gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(9px, 1fr))` }}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                {week.days.map((day, dIdx) => {
                  if (!day) {
                    return <span key={dIdx} className="aspect-square rounded-[2.5px] bg-transparent" />;
                  }
                  return (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setHoveredDay(day)}
                      onFocus={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      aria-label={`${day.count} contributions · ${day.date}`}
                      className={`aspect-square w-full rounded-[2.5px] border transition-transform duration-150 hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111] ${LEVEL_COLORS[day.level]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Summary Box (dinq.me style) */}
      <div className="rounded-[12px] bg-[#FAF7F3] border border-[#111111]/10 p-4 text-sm leading-relaxed text-[#111111]/80">
        {isFr
          ? `${GITHUB_USERNAME} publie des PoC d’automatisation DevOps/IaC (HashiCorp Vault, Ansible, Docker homelab), des heuristiques Python et des architectures Cloud reproductibles.`
          : `${GITHUB_USERNAME} focuses on DevOps/IaC automation (HashiCorp Vault, Ansible, Docker homelab), Python optimization heuristics, and reproducible Cloud tooling.`}
      </div>

      {/* Expandable Analysis Drawer */}
      {analysisOpen && (
        <div className="rounded-[14px] border border-[#111111]/12 bg-[#FAF7F3] p-4 space-y-4">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-[10px] bg-white border border-[#111111]/10 p-2.5">
              <p className="font-mono text-lg font-semibold text-[#111111] tabular-nums">
                {GITHUB_FALLBACK_STATS.publicRepos}
              </p>
              <p className="text-[11px] text-[#111111]/60">
                {isFr ? 'Dépôts publics' : 'Public repos'}
              </p>
            </div>
            <div className="rounded-[10px] bg-white border border-[#111111]/10 p-2.5">
              <p className="font-mono text-lg font-semibold text-[#111111] tabular-nums">
                {activeDaysCount}j
              </p>
              <p className="text-[11px] text-[#111111]/60">
                {isFr ? 'Jours actifs' : 'Active days'}
              </p>
            </div>
            <div className="rounded-[10px] bg-white border border-[#111111]/10 p-2.5">
              <p className="font-mono text-lg font-semibold text-[#111111] tabular-nums">
                {longestStreak}j
              </p>
              <p className="text-[11px] text-[#111111]/60">
                {isFr ? 'Série max' : 'Max streak'}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#111111]/50">
              {isFr ? 'Dépôts publics vérifiés' : 'Verified public repositories'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {GITHUB_FEATURED_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[10px] bg-white border border-[#111111]/12 p-3 hover:border-[#111111] transition-colors flex flex-col justify-between gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] truncate">
                      <FolderGit2 size={13} aria-hidden="true" className="shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <ArrowUpRight size={12} aria-hidden="true" className="shrink-0 text-[#111111]/45 group-hover:text-[#111111]" />
                  </div>
                  <p className="text-[11px] text-[#111111]/65 line-clamp-2">
                    {isFr ? repo.descriptionFr : repo.descriptionEn}
                  </p>
                </a>
              ))}
            </div>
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
        <span>{isFr ? 'Analyse GitHub' : 'Analysis'}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-200 ${analysisOpen ? 'rotate-180' : ''}`}
        />
      </button>
    </article>
  );
}
