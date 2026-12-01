import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Download,
  ExternalLink,
  FileCode2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { InteractiveTerminal } from '@/components/features/InteractiveTerminal';
import { usePortfolio } from '@/context/PortfolioContext';
import { CERTIFICATIONS } from '@/data/certifications';
import { PROFILE, SOCIALS } from '@/data/profile';
import { SKILLS_DATA } from '@/data/skills';
import type { Certification, Lang } from '@/types';
import { downloadCvLatex } from '@/utils/cvLatex';

function CertBadge({ cert }: { cert: Certification }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!cert.badgeUrl && cert.shortCode === 'TOEIC') {
    return (
      <div className="w-10 h-10 shrink-0 rounded-[8px] border border-[#111111]/12 bg-[#FAF7F3] flex flex-col items-center justify-center leading-none text-[#111111]">
        <span className="font-mono text-xs font-bold">B2</span>
        <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-[#111111]/60">
          ETS
        </span>
      </div>
    );
  }

  if (!cert.badgeUrl || imgFailed) {
    return (
      <div className="w-10 h-10 shrink-0 rounded-[8px] border border-[#111111]/12 bg-[#FAF7F3] flex items-center justify-center text-[#111111]">
        <ShieldCheck size={18} aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="w-10 h-10 shrink-0 rounded-[8px] border border-[#111111]/10 bg-white p-1 flex items-center justify-center">
      <img
        src={cert.badgeUrl}
        alt={cert.name}
        width={40}
        height={40}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export function CVView() {
  const { state, actions, meta } = usePortfolio();
  const { cv, bio, experience, passions, terminal } = meta.t;
  const [generatingLang, setGeneratingLang] = useState<Lang | null>(null);

  const handleDownloadPdf = async (targetLang: Lang) => {
    if (generatingLang !== null) return;
    setGeneratingLang(targetLang);
    try {
      const { downloadCvPdf } = await import('@/utils/cvPdf');
      downloadCvPdf(targetLang);
    } finally {
      setGeneratingLang(null);
    }
  };

  const handleDownloadTex = () => {
    downloadCvLatex(state.lang);
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF7F3]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => actions.navigateToView('home')}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#111111]/15 bg-[#FAF7F3] text-sm font-medium text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F3] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{cv.back}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={generatingLang !== null}
              onClick={() => void handleDownloadPdf('fr')}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] bg-[#111111] text-[#FAF7F3] text-sm font-medium hover:bg-black disabled:opacity-60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <Download size={15} aria-hidden="true" />
              <span>{generatingLang === 'fr' ? cv.generatingPdf : cv.downloadFr}</span>
            </button>
            <button
              type="button"
              disabled={generatingLang !== null}
              onClick={() => void handleDownloadPdf('en')}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#111111]/20 bg-white text-[#111111] text-sm font-medium hover:border-[#111111] disabled:opacity-60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <Download size={15} aria-hidden="true" />
              <span>{generatingLang === 'en' ? cv.generatingPdf : cv.downloadEn}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTex}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#111111]/20 bg-white text-[#111111] text-sm font-medium hover:border-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <FileCode2 size={15} aria-hidden="true" />
              <span>{cv.downloadTex}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#111111]/20 bg-white text-[#111111] text-sm font-medium hover:border-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              <Printer size={15} aria-hidden="true" />
              <span>{cv.print}</span>
            </button>
          </div>
        </div>

        <div className="rounded-[20px] bg-[#111111] text-[#FAF7F3] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            width={96}
            height={96}
            className="w-24 h-24 rounded-[14px] object-cover shrink-0 border border-[#FAF7F3]/15"
          />
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[2px] text-[#FAF7F3]/60">
              {cv.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#FAF7F3]">
              {cv.title}
            </h1>
            <p className="text-sm sm:text-base text-[#FAF7F3]/75">{cv.subtitle}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 min-w-0 space-y-8">
            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 sm:p-8 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                {cv.sections.profile}
              </h2>
              <p className="text-lg font-semibold text-[#111111] tracking-[-0.02em]">
                {bio.boldIntro}
              </p>
              <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed">
                {bio.paragraph1} {bio.paragraph2}
              </p>
            </section>

            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 sm:p-8 space-y-6">
              <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                {cv.sections.experience}
              </h2>
              <div className="space-y-6">
                {experience.work.map((job) => (
                  <div
                    key={`${job.company}-${job.period}`}
                    className="pb-6 border-b border-[#111111]/12 last:border-b-0 last:pb-0 space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className="text-lg font-semibold text-[#111111]">{job.role}</h3>
                      <span className="font-mono text-xs text-[#111111]/60 tabular-nums">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#111111]/80">{job.company}</p>
                    <ul className="space-y-1.5 pt-1">
                      {job.description.map((desc) => (
                        <li key={desc} className="flex items-start gap-2.5 text-sm text-[#111111]/75">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#111111] shrink-0"
                          />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 sm:p-8 space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                {cv.sections.education}
              </h2>
              <div className="space-y-4">
                {experience.education.map((edu) => (
                  <div
                    key={`${edu.degree}-${edu.period}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-4 border-b border-[#111111]/12 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-[#111111]">{edu.degree}</h3>
                      <p className="text-sm text-[#111111]/70">{edu.school}</p>
                    </div>
                    <span className="font-mono text-xs text-[#111111]/60 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                  {terminal.eyebrow}
                </h2>
                <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
                  {terminal.title}
                </p>
              </div>
              <InteractiveTerminal />
            </section>
          </div>

          <aside className="lg:col-span-4 min-w-0 space-y-6">
            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                {cv.sections.contact}
              </h2>
              <div className="space-y-2.5 text-sm text-[#111111]/85">
                <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-2 hover:underline">
                  <Mail size={14} aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <p className="flex items-center gap-2 font-mono text-xs tabular-nums">
                  <Phone size={14} aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-[8px] border border-[#111111]/15 bg-[#FAF7F3] text-xs font-medium text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F3] transition-colors duration-150"
                  >
                    {s.icon === 'github' ? (
                      <Github size={14} aria-hidden="true" />
                    ) : (
                      <Linkedin size={14} aria-hidden="true" />
                    )}
                    <span>{s.name}</span>
                  </a>
                ))}
              </div>
            </section>

            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                  {cv.sections.certifications}
                </h2>
                <a
                  href={PROFILE.credlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#111111] underline"
                >
                  <span>{cv.credly}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((cert) => {
                  const rowInner = (
                    <>
                      <CertBadge cert={cert} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#111111] leading-snug group-hover:underline">
                          {cert.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#111111]/60 tabular-nums">
                          {cert.issuer} · {cert.date}
                        </p>
                      </div>
                      {cert.credentialUrl && (
                        <ExternalLink
                          size={13}
                          aria-hidden="true"
                          className="shrink-0 text-[#111111]/40 group-hover:text-[#111111] transition-colors"
                        />
                      )}
                    </>
                  );

                  return (
                    <li
                      key={cert.name}
                      className="pb-3 border-b border-[#111111]/10 last:border-b-0 last:pb-0"
                    >
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                        >
                          {rowInner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-3">{rowInner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                {cv.sections.skills}
              </h2>
              <div className="space-y-3">
                {SKILLS_DATA.map((cat) => (
                  <div key={cat.id}>
                    <h3 className="text-xs font-semibold text-[#111111] mb-1">{cat.title}</h3>
                    <p className="text-xs font-mono text-[#111111]/70 leading-relaxed">
                      {cat.skills.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                {cv.sections.languages}
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#111111]">{cv.sections.langFr}</span>
                  <span className="font-mono text-xs text-[#111111]/65">{cv.sections.langNative}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#111111]">{cv.sections.langEn}</span>
                  <span className="font-mono text-xs text-[#111111]/65">{cv.sections.langTech}</span>
                </div>
              </div>
            </section>

            <section className="rounded-[20px] border border-[#111111]/12 bg-white/75 p-6 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[1.8px] text-[#111111]/55">
                {cv.sections.interests}
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {passions.items.map((item) => (
                  <div key={item.title} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={56}
                      height={56}
                      loading="lazy"
                      className="w-14 h-14 rounded-[10px] object-cover shrink-0"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#111111]">{item.title}</p>
                      <p className="text-[11px] text-[#111111]/65 leading-snug">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <div className="hidden">
          <Award size={1} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
