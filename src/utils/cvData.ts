import { CERTIFICATIONS } from '@/data/certifications';
import { CONTENT } from '@/data/content';
import { PROFILE, SOCIALS } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { SKILLS_DATA } from '@/data/skills';
import type {
  Certification,
  EducationItem,
  ExperienceItem,
  Lang,
  SkillCategory,
} from '@/types';

export interface CvProjectSummary {
  slug: string;
  title: string;
  impact?: string;
  tags: string[];
  summary: string;
}

export interface CvModel {
  lang: Lang;
  filenameBase: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  credlyUrl: string;
  portfolioUrl: string;
  socials: { name: string; url: string }[];
  summary: string;
  work: ExperienceItem[];
  projects: CvProjectSummary[];
  certifications: Certification[];
  skills: SkillCategory[];
  education: EducationItem[];
  languages: {
    frenchLabel: string;
    frenchLevel: string;
    englishLabel: string;
    englishLevel: string;
  };
  headings: {
    summary: string;
    experience: string;
    projects: string;
    certifications: string;
    skills: string;
    education: string;
    languages: string;
    credlyLabel: string;
    portfolioLabel: string;
  };
}

/** Builds a unified, localized CV data model directly from the live portfolio datasets. */
export function buildCvModel(lang: Lang): CvModel {
  const dict = CONTENT[lang];
  const proProjects = PROJECTS.filter((p) => p.categoryKey === 'pro');
  const selectedProjects = (proProjects.length >= 3 ? proProjects : PROJECTS).slice(0, 3);

  const projects: CvProjectSummary[] = selectedProjects.map((project) => {
    const localized = project[lang];
    const primaryResult = localized.results[0];
    const summary = primaryResult
      ? `${localized.description} ${primaryResult}.`
      : localized.description;

    return {
      slug: project.slug,
      title: localized.title,
      impact: project.impact,
      tags: project.tags.slice(0, 5),
      summary,
    };
  });

  const portfolioUrl =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://portfolio.pinget.cloud';

  return {
    lang,
    filenameBase: `CV-Matheo-Pinget-${lang.toUpperCase()}`,
    name: PROFILE.name,
    role: lang === 'fr' ? 'Ingénieur Cloud & DevOps' : 'Cloud & DevOps Engineer',
    email: PROFILE.email,
    phone: PROFILE.phone,
    location: PROFILE.location,
    credlyUrl: PROFILE.credlyUrl,
    portfolioUrl,
    socials: SOCIALS.map((s) => ({ name: s.name, url: s.url })),
    summary: `${dict.bio.boldIntro} ${dict.bio.paragraph2}`,
    work: dict.experience.work,
    projects,
    certifications: CERTIFICATIONS,
    skills: SKILLS_DATA,
    education: dict.experience.education,
    languages: {
      frenchLabel: dict.cv.sections.langFr,
      frenchLevel: dict.cv.sections.langNative,
      englishLabel: dict.cv.sections.langEn,
      englishLevel: dict.cv.sections.langTech,
    },
    headings: {
      summary: dict.cv.sections.profile,
      experience: dict.cv.sections.experience,
      projects: lang === 'fr' ? 'Projets clés' : 'Selected Projects',
      certifications: dict.cv.sections.certifications,
      skills: dict.cv.sections.skills,
      education: dict.cv.sections.education,
      languages: dict.cv.sections.languages,
      credlyLabel: 'Credly',
      portfolioLabel: 'Portfolio',
    },
  };
}
