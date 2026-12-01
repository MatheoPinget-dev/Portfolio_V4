import type { SocialLink } from '@/types';

export const SOCIALS: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/MatheoPinget-dev', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/matheo-pinget-8a60252a9/', icon: 'linkedin' },
];

export const CALENDAR_URL = 'https://cal.com/matheo-pinget-xadubu';
export const CREDLY_URL = 'https://www.credly.com/users/matheo-pinget';

export const CV_FILES = {
  fr: '/files/CV ATS Matheo Pinget FR.pdf',
  en: '/files/CV ATS Matheo Pinget EN.pdf',
} as const;

export const PROFILE = {
  name: 'Mathéo Pinget',
  initials: 'MP',
  phone: '+33 6 40 24 07 08',
  email: 'matheo.pinget@gmail.com',
  location: 'Evian-les-Bains · Bassin Lémanique (GE / VD)',
  avatar: '/images/pp.jpg',
  credlyUrl: CREDLY_URL,
  calendarUrl: CALENDAR_URL,
} as const;

export const VERIFIED_METRICS = {
  fr: [
    { value: '205s → 35s', label: 'Interruption BGP primaire' },
    { value: '1h → 7 min', label: 'Démantèlement VM automatisé' },
    { value: '21 dépôts', label: 'Gouvernés via Terraform GitOps' },
    { value: '8', label: 'Certifications (Cloud, Sécurité & TOEIC)' },
  ],
  en: [
    { value: '205s → 35s', label: 'Primary BGP failover downtime' },
    { value: '1h → 7 min', label: 'Automated VM unbuild pipeline' },
    { value: '21 repos', label: 'Governed via Terraform GitOps' },
    { value: '8', label: 'Certifications (Cloud, Security & TOEIC)' },
  ],
} as const;
