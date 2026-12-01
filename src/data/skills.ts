import type { SkillCategory } from '@/types';

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: '01',
    title: 'DevOps & Cloud',
    skills: ['Docker', 'Terraform', 'Ansible', 'Azure', 'AWS', 'VCD', 'Proxmox VE', 'Traefik Proxy'],
  },
  {
    id: '02',
    title: 'CI/CD & Automation',
    skills: ['GitLab CI', 'GitOps', 'Bash', 'PowerShell', 'Git', 'n8n'],
  },
  {
    id: '03',
    title: 'Network',
    skills: ['Cisco', 'pfSense', 'WatchGuard', 'Tailscale', 'Cloudflare Zero Trust', 'LoRa'],
  },
  {
    id: '04',
    title: 'Security',
    skills: ['Hardening', 'Security Audit', 'CrowdSec', 'HashiCorp Vault', 'CyberArk', 'Zero Trust'],
  },
  {
    id: '05',
    title: 'Programming & Web',
    skills: ['Python', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'API REST', 'SQL'],
  },
  {
    id: '06',
    title: 'Data & AI',
    skills: ['Apache Spark', 'Apache Airflow', 'MinIO', 'Pandas', 'Scikit-Learn', 'Ollama'],
  },
  {
    id: '07',
    title: 'SysAdmin & Monitoring',
    skills: ['Linux', 'Windows Server', 'Active Directory', 'Prometheus', 'Grafana', 'InfluxDB', 'Zabbix'],
  },
  {
    id: '08',
    title: 'Project Management',
    skills: ['Agile Methods', 'Scrum', 'JIRA'],
  },
];
