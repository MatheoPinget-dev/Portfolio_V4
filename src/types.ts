export type Lang = 'fr' | 'en';
export type ViewMode = 'home' | 'work' | 'cv';
export type ProjectCategoryKey = 'all' | 'pro' | 'personal' | 'school';

export interface ProjectDeliverable {
  label: string;
  url: string;
}

export interface ProjectLocaleContent {
  title: string;
  categoryLabel: string;
  description: string;
  context: string;
  objective: string;
  features: string[];
  competencies: string[];
  results: string[];
  deliverables?: ProjectDeliverable[];
}

export interface Project {
  slug: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  image: string;
  gallery?: string[];
  tags: string[];
  impact?: string;
  githubUrl?: string;
  demoUrl?: string;
  fr: ProjectLocaleContent;
  en: ProjectLocaleContent;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  monogram: string;
  highlight: string;
  description: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
}

export interface Certification {
  name: string;
  shortCode: string;
  issuer: string;
  date: string;
  badgeUrl?: string;
  credentialUrl?: string;
}

export interface PassionItem {
  title: string;
  description: string;
  image: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'github' | 'linkedin';
}
