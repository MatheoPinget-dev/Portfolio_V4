import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';
import { CERTIFICATIONS } from '@/data/certifications';
import { PROFILE, SOCIALS } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { SKILLS_DATA } from '@/data/skills';

interface HistoryEntry {
  id: number;
  cmd: string;
  output: ReactNode;
}

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'experience', 'certs', 'contact', 'work', 'clear'] as const;

export function InteractiveTerminal() {
  const { state, actions, meta } = usePortfolio();
  const { terminal, bio, experience } = meta.t;
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState('');
  const nextIdRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const clean = rawCmd.trim().toLowerCase();
    if (!clean) return;

    if (clean === 'clear') {
      setHistory([]);
      return;
    }

    let output: ReactNode;

    switch (clean) {
      case 'help':
        output = (
          <div className="grid sm:grid-cols-[120px_1fr] gap-y-1.5 gap-x-4 text-xs sm:text-sm">
            {Object.entries(terminal.commands).map(([key, desc]) => (
              <div key={key} className="contents">
                <span className="text-[#FAF7F3] font-semibold">{key}</span>
                <span className="text-[#FAF7F3]/65">{desc}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'about':
        output = (
          <div className="space-y-1.5 text-xs sm:text-sm text-[#FAF7F3] border-l-2 border-[#FAF7F3]/40 pl-3">
            <p className="font-semibold">UID: {PROFILE.name}</p>
            <p className="text-[#FAF7F3]/75">{bio.boldIntro}</p>
            <p className="text-[#FAF7F3]/55">
              {PROFILE.location} · {PROFILE.email}
            </p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2 text-xs">
            {SKILLS_DATA.map((cat) => (
              <div key={cat.id} className="flex flex-col sm:flex-row sm:gap-3">
                <span className="text-[#FAF7F3] font-semibold sm:w-44 shrink-0">
                  [{cat.id}] {cat.title}
                </span>
                <span className="text-[#FAF7F3]/70">{cat.skills.join(' · ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-1.5 text-xs">
            {PROJECTS.slice(0, 6).map((proj, idx) => (
              <div key={proj.slug} className="flex flex-wrap items-baseline gap-2">
                <span className="text-[#FAF7F3]/50 tabular-nums">0{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => actions.openProject(proj.slug)}
                  className="text-[#FAF7F3] underline underline-offset-4 hover:opacity-80 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FAF7F3]"
                >
                  {proj[state.lang].title}
                </button>
                <span className="text-[#FAF7F3]/55">({proj[state.lang].categoryLabel})</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'experience':
        output = (
          <div className="space-y-2 text-xs">
            {experience.work.map((job) => (
              <div key={`${job.company}-${job.period}`} className="border-l border-[#FAF7F3]/25 pl-3">
                <span className="text-[#FAF7F3]/60 tabular-nums">{job.period}</span>{' '}
                <span className="text-[#FAF7F3] font-semibold">{job.role}</span>{' '}
                <span className="text-[#FAF7F3]/60">@ {job.company}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'certs':
        output = (
          <div className="space-y-1 text-xs">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.name} className="flex flex-wrap gap-2">
                <span className="text-[#FAF7F3] font-semibold">{cert.shortCode}</span>
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FAF7F3]/90 underline underline-offset-4 hover:text-white"
                  >
                    {cert.name}
                  </a>
                ) : (
                  <span className="text-[#FAF7F3]/85">{cert.name}</span>
                )}
                <span className="text-[#FAF7F3]/50 tabular-nums">({cert.date})</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1.5 text-xs sm:text-sm">
            <p>
              <span className="text-[#FAF7F3]/55">EMAIL: </span>
              <a href={`mailto:${PROFILE.email}`} className="text-[#FAF7F3] underline">
                {PROFILE.email}
              </a>
            </p>
            <p className="tabular-nums">
              <span className="text-[#FAF7F3]/55">TEL: </span>
              <span className="text-[#FAF7F3]">{PROFILE.phone}</span>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7F3] underline"
                >
                  {s.name}
                </a>
              ))}
              <a
                href={PROFILE.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FAF7F3] underline"
              >
                Cal.com
              </a>
            </div>
          </div>
        );
        break;

      case 'work':
        actions.navigateToView('work');
        output = <span className="text-[#FAF7F3] text-xs">Opening projects view…</span>;
        break;

      default:
        output = (
          <span className="text-xs text-[#FAF7F3]/75">
            Command not found: <code className="text-[#FAF7F3]">{clean}</code>. Type{' '}
            <code className="text-[#FAF7F3] font-semibold">help</code>.
          </span>
        );
    }

    const id = nextIdRef.current++;
    setHistory((prev) => [...prev, { id, cmd: clean, output }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <div className="bg-[#111111] text-[#FAF7F3] rounded-[20px] overflow-hidden font-mono">
      <div className="px-5 py-3 border-b border-[#FAF7F3]/15 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-[#FAF7F3]/80">
          <TerminalIcon size={14} aria-hidden="true" />
          <span translate="no">visitor@matheo-pinget — zsh</span>
        </div>
        <span className="text-[11px] text-[#FAF7F3]/50">CLI</span>
      </div>

      <div
        ref={logRef}
        onClick={() => inputRef.current?.focus()}
        aria-live="polite"
        className="h-[320px] overflow-y-auto p-5 sm:p-6 space-y-4 text-sm"
      >
        <p className="text-xs text-[#FAF7F3]/55">{terminal.promptHint}</p>

        {history.map((entry) => (
          <div key={entry.id} className="space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <span className="text-[#FAF7F3]/55">➜</span>
              <span className="text-[#FAF7F3]/55">~</span>
              <span className="text-[#FAF7F3] font-medium">{entry.cmd}</span>
            </div>
            <div className="pl-4">{entry.output}</div>
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span aria-hidden="true" className="text-[#FAF7F3]/55">
            ➜
          </span>
          <span aria-hidden="true" className="text-[#FAF7F3]/55">
            ~
          </span>
          <label htmlFor="terminal-command-input" className="sr-only">
            {terminal.inputLabel}
          </label>
          <input
            id="terminal-command-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help…"
            spellCheck={false}
            autoComplete="off"
            className="flex-1 min-w-0 bg-transparent text-sm text-[#FAF7F3] caret-[#FAF7F3] placeholder:text-[#FAF7F3]/35 focus:outline-none"
          />
        </form>
      </div>

      <div
        role="group"
        aria-label={terminal.quickCommandsLabel}
        className="px-5 py-3.5 border-t border-[#FAF7F3]/15 flex flex-wrap gap-2"
      >
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="min-h-[36px] px-3 py-1 rounded-[8px] border border-[#FAF7F3]/20 text-xs font-mono text-[#FAF7F3]/85 hover:bg-[#FAF7F3] hover:text-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F3]"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
