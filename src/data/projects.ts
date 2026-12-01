import type { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    slug: 'cloud-zero-downtime',
    categoryKey: 'pro',
    image: '/images/cloud_downtime_reduction.jpg',
    impact: '205s → 35s',
    tags: ['GCP', 'GitLab CI', 'Cloud Build', 'Python', 'Terraform', 'BIRD', 'Networking'],
    fr: {
      title: 'Automatisation Cloud & Zero-Downtime',
      categoryLabel: 'Projet Pro',
      description:
        "Outils d'automatisation (Daily Check) et stratégie de mise à jour réseau Zero-Downtime via images immuables (Golden Images).",
      context:
        "Au sein de l'équipe Cloud Production Management, ce projet s'articule autour de deux axes majeurs de gouvernance et de résilience : la création d'un système de reporting automatisé pour le cycle de vie des projets GCP, et la refonte complète du processus de mise à jour des routeurs de production interconnectant les projets clients à Orange Flexible Cloud (OFC) via Network Connectivity Center (NCC).",
      objective:
        "1. Mettre en place le « Daily Check email » pour automatiser le suivi de conformité (détection des VPC Spokes inactifs et des PSC Endpoints fermés) afin de libérer les IPs privées réservées.\n2. Éradiquer les blackholes réseau de 3 minutes lors des mises à jour des routeurs primaires via le baking d'images immuables (Cloud Build + GitLab CI), permettant le hot-swap des disques et réduisant l'indisponibilité de 205s à 35s.",
      features: [
        'Détection automatisée des anomalies GCP (VPC Spokes inactifs, Endpoints PSC fermés sans offboarding)',
        'Pipeline CI/CD de Baking : création d’images immuables avec OS et règles de routage (BIRD, iptables)',
        'Automatisation du hot-swap de disque de boot sur instances de production (Bascule BGP 50 à 70)',
        'Validation Anti-Drift Terraform (tf-plan-integration) intégrée à GitLab CI',
        'Tests de sécurité continus (gitleaks) et procédures de rollback automatisées en < 2 minutes',
      ],
      competencies: [
        'Architecture Cloud (GCP) & Observabilité',
        'Routage BGP et Haute Disponibilité Réseau',
        'Pipelines CI/CD Avancés (GitLab, Cloud Build)',
        'Infrastructure as Code (Terraform)',
      ],
      results: [
        "Réduction du temps d'interruption : de 205s à 35s en primaire, 0s en secondaire",
        'Libération efficace des ressources Netbox grâce au Daily Check',
        'Déploiements sécurisés via images pré-compilées (Zero-Drift)',
      ],
    },
    en: {
      title: 'Cloud Automation & Zero-Downtime Deployments',
      categoryLabel: 'Pro Project',
      description:
        'Automation tooling (Daily Check) and Zero-Downtime network upgrade strategy using immutable Golden Images.',
      context:
        'Within the Cloud Production Management team, this project focused on two major governance and resilience initiatives: an automated lifecycle reporting system for GCP projects, and a complete overhaul of the production router upgrade pipeline connecting customer projects to Orange Flexible Cloud (OFC) via Network Connectivity Center (NCC).',
      objective:
        "1. Implement the Daily Check email to automate compliance monitoring (detecting inactive VPC Spokes and closed PSC Endpoints) to release reserved private IPs.\n2. Eliminate 3-minute network blackholes during primary router upgrades by baking immutable images with Cloud Build and GitLab CI, enabling boot disk hot-swapping and cutting downtime from 205s to 35s.",
      features: [
        'Automated detection of GCP anomalies (inactive VPC Spokes, closed PSC Endpoints without offboarding)',
        'CI/CD Baking Pipeline: immutable images bundling OS and routing rules (BIRD, iptables)',
        'Automated boot disk hot-swapping on production instances (BGP priority shift 50 to 70)',
        'Terraform Anti-Drift validation (tf-plan-integration) integrated into GitLab CI',
        'Continuous security scanning (gitleaks) and automated rollback in under 2 minutes',
      ],
      competencies: [
        'Cloud Architecture (GCP) & Observability',
        'BGP Routing & High-Availability Networking',
        'Advanced CI/CD Pipelines (GitLab, Cloud Build)',
        'Infrastructure as Code (Terraform)',
      ],
      results: [
        'Upgrade downtime cut from 205s to 35s on primary, 0s on secondary',
        'Automated release of Netbox IP resources via Daily Check',
        'Zero-Drift deployments via pre-compiled immutable images',
      ],
    },
  },
  {
    slug: 'unbuild-cloud-automation',
    categoryKey: 'pro',
    image: '/images/unbuild_cloud_automation.jpg',
    impact: '1h → 7 min',
    tags: ['GitLab CI/CD', 'Ansible', 'Python', 'HashiCorp Vault', 'VMware Cloud Director', 'CyberArk', 'GitOps', 'Zero Trust'],
    fr: {
      title: 'Automatisation de Démantèlement Cloud (UNBUILD)',
      categoryLabel: 'Projet Pro',
      description:
        'Pipeline CI/CD GitOps pour automatiser la suppression de machines virtuelles sur Cloud Avenue (Orange Business).',
      context:
        "Dans le cadre de mon alternance chez Orange Business, le processus de démantèlement (unbuild) des VMs clientes était manuel, chronophage (1h) et sujet aux erreurs. L'objectif était de concevoir une architecture automatisée de bout en bout garantissant la conformité technique, financière et de sécurité.",
      objective:
        "Développer un pipeline d'Infrastructure as Code (IaC) hybride fiable et traçable, capable de gérer la suppression via API, purger la supervision, nettoyer les services internes (TrendMicro, Netbackup) et libérer le nommage réseau.",
      features: [
        'Pipeline CI/CD hybride multi-dépôts à architecture scalable',
        'Approche Zero Trust avec HashiCorp Vault (tokens JIT OIDC/JWT)',
        'Interaction API avec VMware Cloud Director',
        'Nettoyage asynchrone Ansible et purge DNS',
        'Brique de validation continue (Continuous Compliance)',
      ],
      competencies: [
        'Architecture Cloud & Infrastructure as Code (IaC)',
        'Sécurisation des accès (Zero Trust)',
        'Orchestration de flux complexes',
        'Tolérance aux pannes et idempotence',
      ],
      results: [
        "Réduction du temps d'exécution de 1 heure à 7 minutes",
        'Suppression des erreurs humaines (0%)',
        'Automatisation complète de la facturation et de la supervision',
        'Renforcement de la posture de cybersécurité',
      ],
    },
    en: {
      title: 'Cloud Decommissioning Automation (UNBUILD)',
      categoryLabel: 'Pro Project',
      description:
        'GitOps CI/CD pipeline automating virtual machine decommissioning on Orange Business Cloud Avenue.',
      context:
        'During my apprenticeship at Orange Business, client VM decommissioning (unbuild) was manual, took 1 hour, and was error-prone. The goal was to build an end-to-end automated pipeline ensuring technical, financial, and security compliance.',
      objective:
        'Build a reliable, traceable hybrid Infrastructure as Code (IaC) pipeline handling API deletion, monitoring purge, internal agent cleanup (TrendMicro, Netbackup), and DNS release.',
      features: [
        'Scalable multi-repository hybrid CI/CD pipeline',
        'Zero Trust authentication with HashiCorp Vault (JIT OIDC/JWT tokens)',
        'API integration with VMware Cloud Director',
        'Asynchronous Ansible cleanup and DNS purge',
        'Continuous compliance validation stage',
      ],
      competencies: [
        'Cloud Architecture & Infrastructure as Code (IaC)',
        'Zero Trust Access Security',
        'Complex Workflow Orchestration',
        'Fault Tolerance & Idempotent Design',
      ],
      results: [
        'Execution time reduced from 1 hour to 7 minutes',
        'Human configuration errors eliminated (0%)',
        'End-to-end billing and monitoring decommissioning',
        'Strengthened cybersecurity compliance posture',
      ],
    },
  },
  {
    slug: 'github-iac-gitops',
    categoryKey: 'personal',
    image: '/images/architecture_git.png',
    gallery: ['/images/architecture_git.png'],
    impact: '21 repos · ~15s',
    tags: ['Terraform', 'GitOps', 'GitHub Actions', 'HCP Terraform', 'Cloudflare Workers', 'HCL'],
    githubUrl: 'https://github.com/MatheoPinget-dev/github-infrastructure',
    fr: {
      title: 'GitHub Infrastructure as Code (GitOps)',
      categoryLabel: 'Projet Perso',
      description:
        "Gouvernance centralisée de 21 dépôts GitHub via Terraform, HCP Terraform, GitHub Actions et Cloudflare Workers avec remédiation en ~15s.",
      context:
        "Afin de standardiser et sécuriser l'ensemble de mes dépôts GitHub (21 dépôts gérés, branches, règles de protection Rulesets, alertes Dependabot), j'ai conçu une plateforme GitOps intégrale avec état distant sécurisé sur HCP Terraform.",
      objective:
        "1. Centraliser l'infrastructure GitHub via un module réutilisable (github-repo) et une source de vérité unique (repos.tfvars).\n2. Automatiser le cycle CI/CD : formatage, linting et plans spéculatifs sur Pull Request.\n3. Garantir un état Zero-Drift : audit quotidien Cron et remédiation en temps réel (~15s) via Cloudflare Worker signé HMAC SHA-256.",
      features: [
        'Architecture GitOps automatisée avec backend distant HCP Terraform (State & Locking)',
        "Module Terraform modulaire 'github-repo' (dépôts, branches, rulesets, Dependabot)",
        'Pipeline CI/CD (terraform.yml) avec plan spéculatif sur PR',
        "Audit quotidien Anti-Drift (drift-detection.yml) avec cycle de vie d'Issues automatisé",
        'Remédiation événementielle temps réel (~15s) via terraform apply ciblé',
        'Edge Gateway serverless Cloudflare Workers avec vérification cryptographique HMAC SHA-256',
      ],
      competencies: [
        'Infrastructure as Code (Terraform & HCP Terraform)',
        'Pratiques GitOps & GitHub Actions',
        'Architecture Serverless Edge (Cloudflare Workers & HMAC)',
        'Gouvernance & Sécurité GitHub',
      ],
      results: [
        '21 dépôts GitHub entièrement gouvernés par le code et standardisés',
        'Remédiation ciblée des dérives en ~15 secondes sans recalcul global',
        'Source de vérité unique (repos.tfvars) supprimant les erreurs manuelles',
        'Conformité continue (Zero Drift résiduel)',
      ],
    },
    en: {
      title: 'GitHub Infrastructure as Code (GitOps)',
      categoryLabel: 'Personal Project',
      description:
        'Centralized governance of 21 GitHub repositories using Terraform, HCP Terraform, GitHub Actions, and Cloudflare Workers with ~15s drift remediation.',
      context:
        'To standardize and secure my GitHub fleet (21 managed repositories, branches, protection rulesets, Dependabot alerts), I built an end-to-end GitOps platform backed by remote state locking on HCP Terraform.',
      objective:
        '1. Centralize GitHub configuration via a reusable Terraform module (github-repo) and single source of truth (repos.tfvars).\n2. Automate formatting, validation, and speculative planning on Pull Requests.\n3. Enforce Zero-Drift via daily Cron audits and ~15s real-time remediation through an HMAC SHA-256 signed Cloudflare Worker.',
      features: [
        '100% automated GitOps architecture on HCP Terraform (Remote State & Locking)',
        "Modular 'github-repo' Terraform module (repos, branches, rulesets, Dependabot)",
        'CI/CD workflow (terraform.yml) with speculative plans on Pull Requests',
        'Daily Anti-Drift audit (drift-detection.yml) with automated GitHub Issue lifecycle',
        'Targeted real-time event reconciliation (~15s) via selective terraform apply',
        'Serverless Edge Gateway on Cloudflare Workers (HMAC SHA-256 verification)',
      ],
      competencies: [
        'Infrastructure as Code (Terraform & HCP Terraform)',
        'GitOps Practices & GitHub Actions',
        'Serverless Edge Architecture (Cloudflare Workers)',
        'GitHub Governance & Security',
      ],
      results: [
        '21 GitHub repositories fully standardized and managed as code',
        'Targeted drift remediation in ~15 seconds without full-fleet recalculation',
        'Single source of truth (repos.tfvars) eliminating manual drift',
        'Continuous compliance posture (Zero residual drift)',
      ],
    },
  },
  {
    slug: 'password-vault-devsecops',
    categoryKey: 'pro',
    image: '/images/password_vault.jpg',
    impact: '100 VMs < 5 min',
    tags: ['HashiCorp Vault', 'Ansible', 'GitLab CI/CD', 'OpenSSL', 'AES-256', 'WSL', 'DevSecOps'],
    githubUrl: 'https://github.com/MatheoPinget-dev/MPI_POC_Vault_Retrieve',
    fr: {
      title: 'Gestion Sécurisée des Mots de Passe',
      categoryLabel: 'Projet Pro',
      description:
        "Solution DevSecOps automatisée (HashiCorp Vault + Ansible + GitLab CI) pour la gestion de mots de passe d'infrastructure.",
      context:
        "Développement d'une solution automatisée et sécurisée pour gérer les mots de passe d'infrastructure dans une démarche DevSecOps chez Orange Business.",
      objective:
        'Remplacer la transmission manuelle des secrets par un pipeline CI/CD traçable en 3 étapes : retrieve_password depuis HashiCorp Vault, check_delete automatique, puis confirm_delete validé manuellement.',
      features: [
        'Récupération automatisée des mots de passe depuis HashiCorp Vault',
        'Suppression sécurisée et contrôlée en deux phases',
        'Chiffrement AES-256 des transferts via OpenSSL',
        'Traçabilité complète par journaux CI/CD',
        'Validation manuelle des suppressions critiques',
      ],
      competencies: [
        'Conception de rôles Ansible modulaires',
        'Intégration de la sécurité dans CI/CD',
        'Pratiques DevSecOps & gestion de secrets',
        'Automatisation sur parc Linux/Windows',
      ],
      results: [
        '100 machines traitées en moins de 5 minutes',
        'Automatisation complète du processus',
        'Réduction significative des coûts opérationnels',
        'Traçabilité et sécurité renforcées',
      ],
      deliverables: [{ label: 'Télécharger le Rapport', url: '/files/password-management-rapport.pdf' }],
    },
    en: {
      title: 'Secure Password Management (DevSecOps)',
      categoryLabel: 'Pro Project',
      description:
        'Automated DevSecOps workflow (HashiCorp Vault, Ansible, GitLab CI) for infrastructure credential lifecycle management.',
      context:
        'Built an automated, auditable secret retrieval and rotation workflow within a DevSecOps initiative at Orange Business.',
      objective:
        'Replace slow, error-prone manual password handoffs with a traceable 3-stage CI/CD pipeline: retrieve_password from HashiCorp Vault, check_delete verification, and manual confirm_delete.',
      features: [
        'Automated secret retrieval from HashiCorp Vault',
        'Controlled two-step credential deletion',
        'AES-256 transfer encryption via OpenSSL',
        'Complete audit trail via pipeline logs',
        'Manual approval gate for destructive steps',
      ],
      competencies: [
        'Modular Ansible Role Design',
        'CI/CD Security Integration',
        'DevSecOps Secret Management',
        'Secure Fleet Automation',
      ],
      results: [
        '100 machines processed in under 5 minutes',
        'Full end-to-end workflow automation',
        'Significant operational overhead reduction',
        'Auditable compliance and improved security',
      ],
      deliverables: [{ label: 'Download Report', url: '/files/password-management-rapport.pdf' }],
    },
  },
  {
    slug: 'proxmox-homelab',
    categoryKey: 'personal',
    image: '/images/archi-homelab.jpeg',
    gallery: ['/images/archi-homelab.jpeg'],
    impact: '0 port exposé',
    tags: ['Proxmox VE', 'Docker', 'Traefik', 'Tailscale', 'Cloudflare Zero Trust', 'CrowdSec', 'Linux', 'Ollama'],
    fr: {
      title: 'Homelab Personnel (Proxmox VE)',
      categoryLabel: 'Projet Perso',
      description:
        "Infrastructure auto-hébergée sur Proxmox VE avec conteneurisation LXC/Docker, sécurité Zero Trust et LLM local Ollama.",
      context:
        "Montage d'un homelab complet sur un Lenovo ThinkCentre M90q (i5-10500T, 32 Go RAM) pour expérimenter les infrastructures modernes en conditions réelles sans dépendre du cloud public.",
      objective:
        "Créer un environnement auto-hébergé sécurisé et évolutif basé sur des conteneurs LXC et VMs isolées, sans aucun port ouvert sur le routeur grâce à Cloudflare Zero Trust et Tailscale.",
      features: [
        'LXC Docker Host avec Traefik, n8n, Portainer et Uptime Kuma',
        'LXC dédié IA exécutant Ollama (qwen2.5-coder:7b)',
        'LXC AdGuard Home pour le filtrage DNS réseau',
        'Tunnel Cloudflare (zéro port ouvert) et VPN Mesh Tailscale',
        'Protection IDS/IPS collaborative via CrowdSec + Bouncer',
      ],
      competencies: [
        'Administration Linux et Proxmox VE',
        'Réseaux et Sécurité (Zero Trust, VPN Mesh)',
        'Conteneurisation avancée (Docker, LXC)',
        'Déploiement de LLM en auto-hébergement',
      ],
      results: [
        'Infrastructure robuste et opérationnelle au quotidien',
        'Zéro exposition directe sur Internet',
        'Hébergement autonome de services open-source et LLM local',
      ],
    },
    en: {
      title: 'Personal Homelab (Proxmox VE)',
      categoryLabel: 'Personal Project',
      description:
        'Self-hosted Proxmox VE infrastructure featuring LXC/Docker isolation, Zero Trust networking, and local Ollama LLM inference.',
      context:
        'Built on a Lenovo ThinkCentre M90q (i5-10500T, 32GB RAM) as a realistic sandbox for DevOps, networking, and security engineering.',
      objective:
        'Operate a hardened, scalable self-hosted environment using isolated LXC containers and VMs with zero open router ports via Cloudflare Zero Trust and Tailscale mesh VPN.',
      features: [
        'Docker Host LXC running Traefik, n8n, Portainer, and Uptime Kuma',
        'Dedicated AI LXC running Ollama (qwen2.5-coder:7b)',
        'AdGuard Home LXC for network-wide DNS filtering',
        'Cloudflare Tunnel (zero exposed ports) & Tailscale Mesh VPN',
        'Collaborative IDS/IPS via CrowdSec + Bouncer',
      ],
      competencies: [
        'Linux & Proxmox VE Administration',
        'Zero Trust & Mesh VPN Networking',
        'Advanced Containerization (Docker, LXC)',
        'Self-Hosted LLM Operations',
      ],
      results: [
        'Reliable 24/7 self-hosted infrastructure',
        'Zero direct internet port exposure',
        'Daily-driver open-source services and local AI hosting',
      ],
    },
  },
  {
    slug: 'warehouse-optimization',
    categoryKey: 'pro',
    image: '/images/warehouse_optimization.jpg',
    tags: ['Python', 'Recherche Opérationnelle', 'Heuristiques', 'Beam Search', 'Matplotlib'],
    githubUrl: 'https://github.com/MatheoPinget-dev/double-deep-warehouse-optimization',
    fr: {
      title: "Optimisation d'Entrepôt Automatisé (Double Profondeur)",
      categoryLabel: 'Projet Pro',
      description:
        "Développement d'heuristiques Python pour optimiser le réarrangement des stocks dans un entrepôt automatisé à double profondeur.",
      context:
        "Stage de recherche opérationnelle au Laboratoire DISP (INSA Lyon). Le problème consistait à déterminer la séquence optimale de déplacements pour réarranger des bacs en minimisant la distance parcourue tout en gérant les cycles d'interblocage.",
      objective:
        'Concevoir, implémenter et évaluer des heuristiques avancées (Gloutonne avec Liste Tabou et Lookahead par Beam Search) capables de résoudre les interblocages profonds en un minimum de temps.',
      features: [
        "Générateur stochastique d'instances d'entrepôts",
        'Heuristique Constructive (Gloutonne + Liste Tabou)',
        'Heuristique Lookahead (Beam Search)',
        'Analyse comparative et visualisation de benchmarks Matplotlib',
      ],
      competencies: [
        'Modélisation algorithmique complexe',
        'Recherche Opérationnelle (RO)',
        'Développement Python orienté objet',
        'Analyse comparative de performances',
      ],
      results: [
        'Mise en évidence de stratégies optimales de réarrangement',
        "Résolution efficace des cycles d'interblocage complexes",
        'Visualisations comparatives et poster scientifique produits',
      ],
      deliverables: [{ label: 'Voir le Poster Scientifique', url: '/files/Matheo_PINGET_Poster_IR.pdf' }],
    },
    en: {
      title: 'Automated Warehouse Optimization (Double-Deep)',
      categoryLabel: 'Pro Project',
      description:
        'Python heuristics for stock reshuffling optimization in a double-deep automated shuttle warehouse.',
      context:
        'Operations Research internship at DISP Laboratory (INSA Lyon), solving the Warehouse Reshuffling Problem (WRP) to minimize shuttle travel distance while resolving cyclic deadlocks.',
      objective:
        'Design, implement, and benchmark heuristic algorithms (Greedy with Tabu List and Lookahead Beam Search) to solve deep storage deadlocks quickly.',
      features: [
        'Stochastic warehouse instance generator',
        'Constructive Heuristic (Greedy + Tabu List)',
        'Lookahead Heuristic (Beam Search)',
        'Benchmark analysis and Matplotlib visualizations',
      ],
      competencies: [
        'Complex Algorithmic Modeling',
        'Operations Research (OR)',
        'Object-Oriented Python Development',
        'Performance Benchmarking',
      ],
      results: [
        'Identified optimal reshuffling strategies',
        'Resolved complex cyclic storage deadlocks',
        'Published comparative benchmarks and scientific poster',
      ],
      deliverables: [{ label: 'View Scientific Poster', url: '/files/Matheo_PINGET_Poster_IR.pdf' }],
    },
  },
  {
    slug: 'ecoguardian-iot',
    categoryKey: 'school',
    image: '/images/iot_projet.png',
    gallery: [
      '/images/iot_archi_logi.png',
      '/images/iot_archi_physique.png',
      '/images/iot_flow_node-red.png',
      '/images/iot_graph_plante.png',
    ],
    tags: ['Docker', 'Node-RED', 'InfluxDB', 'ESP32', 'LoRa', 'MQTTS', 'CrowdSec', 'Traefik', 'React'],
    githubUrl: 'https://github.com/MatheoPinget-dev/IOT_project',
    fr: {
      title: 'EcoGuardian — Système IoT Campus',
      categoryLabel: 'Projet École',
      description:
        'Solution complète de surveillance environnementale : du capteur ESP32/LoRa chiffré au dashboard cloud Time-Series.',
      context:
        'Le campus CESI nécessitait un système de surveillance environnementale fiable et pérenne reposant sur une architecture distribuée et sécurisée.',
      objective:
        'Déployer un réseau de capteurs autonomes (ESP32 + LoRa) avec chiffrement XTEA + TLS, buffer circulaire anti-perte de données et tableau de bord temps réel.',
      features: [
        'Transmission LoRa chiffrée (XTEA 128-bit)',
        'Buffer local sur capteur (0 perte de données en cas de coupure)',
        'Traitement de flux avec Node-RED',
        'Base de données Time-Series InfluxDB',
        'Authentification SSO Authelia derrière Traefik & CrowdSec',
      ],
      competencies: [
        'Architecture IoT & Edge Computing',
        'Développement Firmware C++ optimisé',
        'Sécurisation des flux (Crypto & TLS)',
        'Orchestration Conteneurisée',
      ],
      results: [
        'Système déployé sur le campus',
        'Transmission fiable sur longue portée',
        'Visualisation fluide des métriques environnementales',
        'Architecture documentée et réplicable',
      ],
    },
    en: {
      title: 'EcoGuardian — Campus IoT System',
      categoryLabel: 'School Project',
      description:
        'End-to-end environmental monitoring platform from encrypted ESP32/LoRa sensors to a containerized Time-Series dashboard.',
      context:
        'CESI campus modernization required a resilient, production-grade environmental telemetry system.',
      objective:
        'Deploy autonomous ESP32 + LoRa sensor nodes with end-to-end XTEA + TLS encryption, local circular outage buffers, and a real-time cloud dashboard.',
      features: [
        'Encrypted LoRa telemetry (128-bit XTEA)',
        'Local sensor ring buffer (zero data loss)',
        'Stream processing via Node-RED',
        'Time-series persistence in InfluxDB',
        'Authelia SSO protected by Traefik & CrowdSec',
      ],
      competencies: [
        'IoT Architecture & Edge Computing',
        'Optimized C++ Firmware Development',
        'Stream Cryptography & TLS Security',
        'Containerized Orchestration',
      ],
      results: [
        'Operational telemetry system deployed on campus',
        'Reliable long-range LoRa transmission',
        'Real-time visualization of environmental metrics',
        'Fully documented, reproducible stack',
      ],
    },
  },
  {
    slug: 'bigdata-healthcare',
    categoryKey: 'school',
    image: '/images/big_data.jpg',
    tags: ['Apache Airflow', 'Apache Spark (PySpark)', 'MinIO', 'Apache Hive', 'Trino', 'Apache Superset', 'Docker'],
    githubUrl: 'https://github.com/MatheoPinget-dev/BigData',
    fr: {
      title: 'Plateforme Big Data pour la Santé',
      categoryLabel: 'Projet École',
      description:
        'Data Lakehouse Bronze/Silver/Gold pour un groupe hospitalier afin d’orchestrer, traiter et visualiser les flux médicaux.',
      context:
        "Mise en place d'une plateforme Big Data complète pour un groupe hospitalier (CHU) afin de centraliser dossiers médicaux et flux patients.",
      objective:
        "Construire une architecture Data Lakehouse (couches Bronze brute, Silver nettoyée, Gold agrégée) orchestrée par Airflow et interrogée via Trino et Superset.",
      features: [
        'Intégration des données brutes (Bronze) sur MinIO',
        'Nettoyage et transformation distribuée PySpark (Silver)',
        'Agrégation métier prête pour la BI (Gold)',
        'Orchestration Airflow et requêtage Trino / Hive',
        'Visualisation interactive sous Apache Superset',
      ],
      competencies: [
        'Architecture Data Lakehouse',
        'Traitement distribué Big Data',
        'Orchestration de pipelines de données',
        'Business Intelligence & Visualisation',
      ],
      results: [
        'Plateforme Data Lakehouse conteneurisée fonctionnelle',
        'Chaîne Bronze/Silver/Gold opérationnelle',
        'Tableaux de bord médicaux livrés',
      ],
      deliverables: [
        { label: 'Télécharger Livrable 1', url: '/files/Bigdata_Livrable1.pdf' },
        { label: 'Télécharger Livrable 2', url: '/files/Bigdata_Livrable2.pdf' },
      ],
    },
    en: {
      title: 'Big Data Healthcare Platform',
      categoryLabel: 'School Project',
      description:
        'Bronze/Silver/Gold Data Lakehouse architecture for hospital medical records and patient flow analytics.',
      context:
        'Designed a full Big Data warehouse platform for a university hospital group (CHU) to consolidate heterogeneous medical records.',
      objective:
        'Implement a Medallion Data Lakehouse (Bronze raw, Silver cleansed, Gold aggregated) orchestrated with Airflow and queried via Spark, Trino, and Superset.',
      features: [
        'Raw ingestion layer (Bronze) on MinIO object storage',
        'Distributed cleansing and transformation via PySpark (Silver)',
        'BI-ready analytical aggregates (Gold)',
        'Airflow DAG orchestration and Trino / Hive SQL federation',
        'Interactive dashboards in Apache Superset',
      ],
      competencies: [
        'Data Lakehouse Architecture',
        'Distributed Big Data Processing',
        'Workflow Orchestration',
        'Business Intelligence & Analytics',
      ],
      results: [
        'End-to-end containerized Big Data platform',
        'Operational Bronze/Silver/Gold data pipeline',
        'Interactive healthcare analytics dashboards',
      ],
      deliverables: [
        { label: 'Download Deliverable 1', url: '/files/Bigdata_Livrable1.pdf' },
        { label: 'Download Deliverable 2', url: '/files/Bigdata_Livrable2.pdf' },
      ],
    },
  },
  {
    slug: 'humanforyou-ml',
    categoryKey: 'school',
    image: '/images/humanforyou.jpg',
    tags: ['Python', 'Machine Learning', 'Pandas', 'Scikit-Learn', 'Jupyter', 'IA Éthique'],
    fr: {
      title: 'HumanForYou — Machine Learning RH',
      categoryLabel: 'Projet École',
      description:
        "Modélisation prédictive de l'attrition des employés (4 000 collaborateurs) associée à une analyse éthique européenne.",
      context:
        "HumanForYou, entreprise pharmaceutique de 4 000 employés, fait face à un taux de rotation annuel de 15 %. L'étude vise à identifier les facteurs d'attrition.",
      objective:
        "Analyser les données RH anonymisées pour entraîner des modèles Scikit-Learn fiables tout en respectant les 7 exigences d'IA éthique de la Commission Européenne.",
      features: [
        'Nettoyage et préparation de données RH anonymisées',
        'Modélisation prédictive supervisée Scikit-Learn',
        'Évaluation par métriques de performance et importance des variables',
        'Audit éthique des biais et de la confidentialité',
      ],
      competencies: [
        'Data Science & préparation de données',
        'Modélisation et optimisation Machine Learning',
        "Évaluation éthique des systèmes d'IA",
        'Restitution scientifique',
      ],
      results: [
        "Modèle prédictif opérationnel de l'attrition",
        'Facteurs clés identifiés (rémunération, distance, charge)',
        'Démarche éthique complète documentée',
      ],
      deliverables: [{ label: 'Voir le Notebook Jupyter', url: '/files/Grp3_Notebook_HumanForYou.ipynb' }],
    },
    en: {
      title: 'HumanForYou — HR Machine Learning',
      categoryLabel: 'School Project',
      description:
        'Predictive employee attrition modeling for a 4,000-person enterprise with a European ethical AI assessment.',
      context:
        'HumanForYou, a 4,000-employee pharmaceutical company, faced a 15% annual turnover rate and needed data-driven retention insights.',
      objective:
        'Train supervised Scikit-Learn models on anonymized HR data while auditing bias and fairness against the European Commission’s 7 Ethical AI guidelines.',
      features: [
        'Anonymized HR dataset preprocessing',
        'Supervised attrition classification models',
        'Feature importance and performance evaluation',
        'Bias and privacy ethical impact audit',
      ],
      competencies: [
        'Data Analysis & Feature Engineering',
        'Supervised Machine Learning',
        'Ethical AI Auditing',
        'Technical & Executive Reporting',
      ],
      results: [
        'Validated attrition prediction pipeline',
        'Identified primary turnover drivers (compensation, commute)',
        'Documented ethical compliance report',
      ],
      deliverables: [{ label: 'View Jupyter Notebook', url: '/files/Grp3_Notebook_HumanForYou.ipynb' }],
    },
  },
  {
    slug: 'jack-creative-lab',
    categoryKey: 'personal',
    image: '/images/jackcreativelab.png',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'CI/CD', 'GitHub Pages', 'SEO', 'GDPR'],
    demoUrl: 'https://jackcreativelab.github.io/jack-creative-lab-website/',
    fr: {
      title: 'JACK.CREATIVE.LAB',
      categoryLabel: 'Projet Perso',
      description:
        'Micro-entreprise et vitrine web dédiée à la refonte moderne, SEO et RGPD des sites de PME.',
      context:
        'Création d’une micro-entreprise spécialisée dans la refonte de sites web performants pour les PME.',
      objective:
        'Concevoir une vitrine rapide, responsive et conforme RGPD avec déploiement automatisé sur GitHub Pages.',
      features: [
        'Design responsive sur mesure',
        'Optimisation SEO et performances web',
        'Déploiement CI/CD automatisé sur GitHub Pages',
        'Conformité RGPD intégrée',
      ],
      competencies: [
        'Développement Frontend React / Next.js',
        'Stratégie SEO & Web Performance',
        'Gestion de projet entrepreneurial',
        'Conformité légale RGPD',
      ],
      results: [
        'Site vitrine déployé et optimisé',
        'Workflow de publication automatisé',
        'Standards SEO et accessibilité validés',
      ],
    },
    en: {
      title: 'JACK.CREATIVE.LAB',
      categoryLabel: 'Personal Project',
      description:
        'Web studio micro-business and showcase focused on modern, SEO-ready, GDPR-compliant SME websites.',
      context:
        'Founded a web redesign micro-business tailored for small and medium businesses.',
      objective:
        'Deliver fast, responsive, GDPR-compliant web interfaces backed by automated GitHub Pages CI/CD.',
      features: [
        'Custom responsive UI architecture',
        'Technical SEO & web performance tuning',
        'Automated GitHub Pages CI/CD pipeline',
        'Built-in GDPR compliance',
      ],
      competencies: [
        'Modern React / Next.js Frontend',
        'SEO & Web Performance',
        'Client Project Delivery',
        'GDPR Compliance',
      ],
      results: [
        'Live production showcase deployed',
        'Automated build and release workflow',
        'Clean SEO and accessibility posture',
      ],
    },
  },
  {
    slug: 'media-server-homelab',
    categoryKey: 'personal',
    image: '/images/serveur_multimedia_personnel.jpg',
    tags: ['Docker', 'Docker Compose', 'Plex Media Server', 'Radarr', 'Jackett', 'Transmission', 'FlareSolverr', 'Linux'],
    githubUrl: 'https://github.com/MatheoPinget-dev/docker-media-center/tree/dev',
    fr: {
      title: 'Serveur Multimédia Personnel',
      categoryLabel: 'Projet Perso',
      description:
        'Pile Docker Compose automatisée (Plex, Radarr, Jackett, Transmission, FlareSolverr) pour la gestion et diffusion multimédia.',
      context:
        'Conception et déploiement d’un serveur multimédia personnel robuste permettant de centraliser, indexer et diffuser des contenus.',
      objective:
        'Orchestrer chaque brique de la chaîne multimédia dans des conteneurs Docker isolés et faciles à maintenir.',
      features: [
        'Centralisation et organisation automatique des médias',
        'Diffusion distante fluide via Plex Media Server',
        'Orchestration Radarr, Jackett, Transmission et FlareSolverr',
        'Configuration déclarative portable via Docker Compose',
      ],
      competencies: [
        'Docker & Docker Compose',
        'Gestion des volumes et réseaux conteneurisés',
        'Administration Linux',
        'Dépannage de services distribués',
      ],
      results: [
        'Pile multimédia autonome et portable',
        'Accès distant fluide et stable',
        'Maintenance simplifiée par infrastructure déclarative',
      ],
    },
    en: {
      title: 'Personal Media Server',
      categoryLabel: 'Personal Project',
      description:
        'Automated Docker Compose stack (Plex, Radarr, Jackett, Transmission, FlareSolverr) for self-hosted media orchestration.',
      context:
        'Designed and deployed a resilient personal media server to centralize, index, and stream media libraries.',
      objective:
        'Orchestrate the entire media automation pipeline in isolated, declarative Docker containers.',
      features: [
        'Automated media indexing and organization',
        'Remote streaming via Plex Media Server',
        'Integrated Radarr, Jackett, Transmission & FlareSolverr stack',
        'Portable declarative Docker Compose configuration',
      ],
      competencies: [
        'Docker & Docker Compose Orchestration',
        'Container Networking & Persistent Volumes',
        'Linux Server Optimization',
        'Distributed Service Troubleshooting',
      ],
      results: [
        'Self-healing, portable media architecture',
        'Seamless remote streaming access',
        'Low-maintenance declarative stack',
      ],
    },
  },
  {
    slug: 'trading-bot',
    categoryKey: 'personal',
    image: '/images/bot_trading.jpg',
    tags: ['Python', 'Binance API', 'Pandas', 'NumPy', 'TensorFlow', 'Docker', 'PostgreSQL', 'Grafana'],
    githubUrl: 'https://github.com/MatheoPinget-dev/Bot_Trading.git',
    fr: {
      title: 'Bot Trading Automatisé',
      categoryLabel: 'Projet Perso',
      description:
        "Bot Python connecté à l'API Binance avec backtesting historique, gestion des risques et supervision Grafana.",
      context:
        "Développement d'un bot de trading automatisé exploitant l'API Binance pour exécuter des stratégies algorithmiques sur cryptomonnaies.",
      objective:
        'Analyser les flux de marché en temps réel via indicateurs techniques (MACD, RSI), valider les stratégies en backtesting et monitorer les performances sous PostgreSQL + Grafana.',
      features: [
        'Stratégies techniques automatisées (MACD, RSI)',
        'Moteur de backtesting sur données historiques',
        'Stop-loss et take-profit automatiques',
        'Persistance PostgreSQL et dashboard Grafana temps réel',
      ],
      competencies: [
        'Analyse de données financières Python / Pandas',
        'Intégration API REST & WebSocket Binance',
        'Backtesting quantitatif',
        'Observabilité Grafana & PostgreSQL',
      ],
      results: [
        'Bot connecté en production à l’API Binance',
        'Système de backtesting reproductible',
        'Tableau de bord Grafana opérationnel',
      ],
    },
    en: {
      title: 'Automated Trading Bot',
      categoryLabel: 'Personal Project',
      description:
        'Python algorithmic trading bot integrating the Binance API with historical backtesting, risk controls, and Grafana monitoring.',
      context:
        'Built an automated cryptocurrency trading engine leveraging real-time market streams from the Binance API.',
      objective:
        'Execute technical-indicator strategies (MACD, RSI) with automated stop-loss/take-profit, historical backtesting, and PostgreSQL + Grafana telemetry.',
      features: [
        'Technical indicator strategies (MACD, RSI)',
        'Historical strategy backtesting engine',
        'Automated stop-loss and take-profit execution',
        'PostgreSQL persistence and live Grafana dashboard',
      ],
      competencies: [
        'Financial Data Engineering (Python, Pandas, NumPy)',
        'Binance API Integration',
        'Quantitative Backtesting',
        'Grafana Observability',
      ],
      results: [
        'Operational Binance API trading engine',
        'Reproducible historical backtesting suite',
        'Real-time performance telemetry in Grafana',
      ],
    },
  },
  {
    slug: 'breezy-microservices',
    categoryKey: 'school',
    image: '/images/breezy.png',
    tags: ['Node.js', 'Express', 'MongoDB', 'React', 'Next.js', 'TailwindCSS', 'Docker', 'Traefik', 'JWT'],
    githubUrl: 'https://github.com/DAD-Equipe-5/Breezy',
    fr: {
      title: 'Breezy — Réseau Social Léger',
      categoryLabel: 'Projet École',
      description:
        'Architecture microservices Node.js/MongoDB derrière Traefik et frontend Next.js optimisé pour faibles ressources.',
      context:
        'Développement d’un réseau social réactif inspiré de X/Twitter, pensé pour fonctionner efficacement sur connexions limitées.',
      objective:
        'Isoler auth, users, posts et feed en microservices Node.js + MongoDB orchestrés par Docker et exposés via Traefik avec authentification JWT.',
      features: [
        'Microservices indépendants (auth, users, posts, feed)',
        'API Gateway et Load Balancing via Traefik',
        'Authentification JWT avec refresh tokens',
        'Messages courts (280 caractères), commentaires, likes et abonnements',
      ],
      competencies: [
        'Architecture Microservices & Conteneurisation',
        'Sécurité JWT & gestion de sessions',
        'Développement Full-Stack Next.js / Node.js',
        'CI/CD avec ESLint et Snyk',
      ],
      results: [
        'Application microservices fonctionnelle et mobile-first',
        'Pipeline CI/CD intégrant qualité et audit Snyk',
        'Architecture découplée et scalable',
      ],
      deliverables: [{ label: 'Télécharger le Rapport', url: '/files/breezy-rapport-soutenance.pdf' }],
    },
    en: {
      title: 'Breezy — Lightweight Social Network',
      categoryLabel: 'School Project',
      description:
        'Microservices social platform (Node.js, MongoDB, Traefik, Next.js) engineered for low-bandwidth environments.',
      context:
        'Built a fast, lightweight microblogging platform designed to stay responsive under constrained hardware and network conditions.',
      objective:
        'Decouple auth, users, posts, and feed into independent Node.js + MongoDB microservices behind Traefik API Gateway with JWT refresh flows.',
      features: [
        'Independent microservices (auth, users, posts, feed)',
        'Traefik API Gateway and load balancing',
        'JWT authentication with refresh tokens',
        '280-char posts, replies, likes, and user profiles',
      ],
      competencies: [
        'Microservices & Docker Architecture',
        'JWT & Session Security',
        'Full-Stack Next.js / Express Engineering',
        'CI/CD with ESLint & Snyk',
      ],
      results: [
        'Responsive microservices social application',
        'Automated CI/CD security scanning via Snyk',
        'Horizontally scalable service layout',
      ],
      deliverables: [{ label: 'Download Report', url: '/files/breezy-rapport-soutenance.pdf' }],
    },
  },
  {
    slug: 'easysave-dotnet',
    categoryKey: 'school',
    image: '/images/easysave.jpg',
    tags: ['C#', '.NET 8.0', 'WPF', 'MVC', 'SHA-256', 'JSON', 'Doxygen', 'JIRA', 'Scrum'],
    githubUrl: 'https://github.com/MatheoPinget-dev/EasySave',
    fr: {
      title: 'EasySave — Logiciel de Sauvegarde',
      categoryLabel: 'Projet École',
      description:
        'Logiciel de sauvegarde professionnel C# / .NET 8.0 en architecture MVC avec chiffrement et sauvegardes parallèles.',
      context:
        'Projet académique réalisé selon une méthodologie Scrum complète pour concevoir un logiciel de sauvegarde professionnel évolutif.',
      objective:
        'Garantir modularité et maintenabilité via une séparation MVC stricte, prise en charge des sauvegardes complètes/différentielles, chiffrement et console déportée par Sockets.',
      features: [
        'Interface graphique WPF sous .NET 8.0',
        'Sauvegardes complètes et différentielles en parallèle',
        'Chiffrement intégré et hachage SHA-256',
        'Détection des logiciels métiers bloquants et console Sockets',
      ],
      competencies: [
        'Développement C# / .NET avancé',
        'Architecture logicielle MVC',
        'Gestion de projet Agile / Scrum & JIRA',
        'Documentation Doxygen & Git collaboratif',
      ],
      results: [
        'Évolutivité démontrée sur 3 versions majeures',
        'Exécution optimisée grâce au parallélisme',
        'Rapport technique et diaporama livrés',
      ],
      deliverables: [
        { label: 'Télécharger le Rapport', url: '/files/easysave-rapport.pdf' },
        { label: 'Télécharger le Diaporama', url: '/files/easysave-diapo.pdf' },
      ],
    },
    en: {
      title: 'EasySave — Backup Software',
      categoryLabel: 'School Project',
      description:
        'Extensible C# / .NET 8.0 enterprise backup application using MVC architecture, parallel jobs, and socket telemetry.',
      context:
        'Academic engineering project built under Scrum to deliver a maintainable professional backup suite.',
      objective:
        'Enforce clean MVC boundaries supporting full/differential parallel backups, integrated encryption, business-app pause rules, and a remote socket console.',
      features: [
        'WPF desktop interface on .NET 8.0',
        'Parallel full and differential backup jobs',
        'Integrated encryption & SHA-256 verification',
        'Blocking-process detection and remote Socket console',
      ],
      competencies: [
        'C# / .NET 8.0 Engineering',
        'MVC Software Architecture',
        'Agile Scrum & JIRA Delivery',
        'Doxygen Documentation & Git Flow',
      ],
      results: [
        'Modular codebase evolved across 3 major releases',
        'Accelerated throughput with parallel job execution',
        'Delivered full architecture report and presentation',
      ],
      deliverables: [
        { label: 'Download Report', url: '/files/easysave-rapport.pdf' },
        { label: 'Download Slides', url: '/files/easysave-diapo.pdf' },
      ],
    },
  },
  {
    slug: 'ademe-route-optimization',
    categoryKey: 'school',
    image: '/images/ademe.jpg',
    tags: ['Python', 'PLNE', 'Algorithmes Génétiques', 'Recuit Simulé', 'Colonie de Fourmis', 'Recherche Opérationnelle'],
    githubUrl: 'https://github.com/MatheoPinget-dev/Recherche-Operationnelle',
    fr: {
      title: 'Optimisation de Tournées — ADEME',
      categoryLabel: 'Projet École',
      description:
        'Modélisation TSP et métaheuristiques Python pour réduire les émissions de CO₂ dans le transport de marchandises.',
      context:
        "Projet universitaire inspiré d'un appel à projets ADEME autour de l'optimisation des tournées de livraison (variante du Voyageur de Commerce).",
      objective:
        'Comparer une méthode exacte (PLNE) et des métaheuristiques avancées (Recuit Simulé, Algorithme Génétique, Colonie de Fourmis) sur de grandes instances.',
      features: [
        'Modélisation en graphe avec contraintes horaires',
        'Méthode exacte PLNE vs métaheuristiques',
        'Implémentation Recuit Simulé, Génétique et Colonie de Fourmis',
        'Benchmarking systématique sur matrices aléatoires',
      ],
      competencies: [
        'Modélisation mathématique (problèmes NP-difficiles)',
        'Implémentation de métaheuristiques',
        'Analyse comparative algorithmique',
        'Python scientifique',
      ],
      results: [
        'Temps de calcul fortement réduits vs méthode exacte',
        'Solutions proches de l’optimum sur grandes instances via Colonie de Fourmis',
        'Support de présentation livré',
      ],
      deliverables: [{ label: 'Télécharger le Diaporama', url: '/files/route-optimization-diapo.pdf' }],
    },
    en: {
      title: 'Route Optimization — ADEME',
      categoryLabel: 'School Project',
      description:
        'TSP modeling and Python metaheuristics to cut freight CO₂ emissions and routing computation times.',
      context:
        'University Operations Research project aligned with an ADEME freight decarbonization brief (Traveling Salesman Problem variant).',
      objective:
        'Benchmark an exact ILP formulation against Simulated Annealing, Genetic Algorithms, and Ant Colony Optimization on large delivery graphs.',
      features: [
        'Graph modeling with time-window constraints',
        'Exact ILP baseline vs metaheuristics',
        'Simulated Annealing, Genetic & Ant Colony implementations',
        'Automated random-instance benchmarking',
      ],
      competencies: [
        'NP-Hard Mathematical Modeling',
        'Metaheuristic Engineering',
        'Comparative Algorithmic Analysis',
        'Scientific Python',
      ],
      results: [
        'Dramatically faster convergence than exact ILP',
        'Near-optimal tours on large graphs via Ant Colony Optimization',
        'Full benchmark presentation delivered',
      ],
      deliverables: [{ label: 'Download Slides', url: '/files/route-optimization-diapo.pdf' }],
    },
  },
  {
    slug: 'openstack-cloud',
    categoryKey: 'school',
    image: '/images/openstack_cloud.jpg',
    tags: ['OpenStack', 'CentOS 8', 'Windows 10', 'DNS', 'Apache', 'MySQL', 'Nextcloud', 'Prometheus', 'Grafana'],
    githubUrl: 'https://github.com/MatheoPinget-dev',
    fr: {
      title: 'Infrastructure Cloud avec OpenStack',
      categoryLabel: 'Projet École',
      description:
        'Déploiement complet d’un environnement virtualisé privé sous OpenStack avec services web, stockage et supervision.',
      context:
        "Création d'une infrastructure cloud privée complète pour une PME en s'appuyant sur OpenStack.",
      objective:
        'Déployer des VMs hétérogènes (CentOS 8, Windows 10), un réseau privé DHCP/DNS routé et des services métiers monitorés par Prometheus et Grafana.',
      features: [
        'Réseau privé virtuel avec DHCP/DNS et routage sécurisé',
        'Déploiement Apache + MySQL et Nextcloud collaboratif',
        'Supervision Prometheus & Grafana avec alertes automatisées',
      ],
      competencies: [
        'Administration OpenStack et virtualisation',
        'Configuration réseau virtuelle',
        'Déploiement de services Linux/Windows',
        'Observabilité & Alerting',
      ],
      results: [
        'Infrastructure cloud privée opérationnelle',
        'Services collaboratifs et web intégrés',
        'Monitoring et documentation technique livrés',
      ],
    },
    en: {
      title: 'Cloud Infrastructure with OpenStack',
      categoryLabel: 'School Project',
      description:
        'Private OpenStack virtualized infrastructure with routed networking, Nextcloud, and Prometheus/Grafana monitoring.',
      context:
        'Built a complete private cloud architecture for an SME workload using OpenStack.',
      objective:
        'Provision heterogeneous VMs (CentOS 8, Windows 10), private DHCP/DNS networking, Apache/MySQL/Nextcloud services, and automated alerting.',
      features: [
        'Private virtual network with DHCP/DNS and routing',
        'Apache + MySQL stack and Nextcloud collaborative storage',
        'Prometheus & Grafana observability with alerts',
      ],
      competencies: [
        'OpenStack Administration & Virtualization',
        'Virtual Network Engineering',
        'Multi-OS Service Deployment',
        'Monitoring & Alerting',
      ],
      results: [
        'Functional private cloud environment',
        'Integrated web and storage services',
        'Full alerting and technical runbooks',
      ],
    },
  },
  {
    slug: 'anssi-is-security',
    categoryKey: 'school',
    image: '/images/anssi_security.jpg',
    tags: ['ESXI 6.7', 'Cisco', 'WatchGuard', 'StormShield', 'Veeam', 'PRTG', 'Splunk', 'Active Directory'],
    githubUrl: 'https://github.com/MatheoPinget-dev',
    fr: {
      title: "Sécurisation d'un Système d'Information",
      categoryLabel: 'Projet École',
      description:
        "Architecture réseau d'entreprise en défense en profondeur conforme aux recommandations de l'ANSSI.",
      context:
        "Conception et déploiement d'un système d'information complet respectant les bonnes pratiques d'architecture sécurisée ANSSI.",
      objective:
        'Mettre en œuvre une DMZ, des firewalls redondants WatchGuard/StormShield, des VLANs segmentés, la centralisation de logs Splunk et une sauvegarde 3-2-1 Veeam.',
      features: [
        'DMZ isolée et segmentation réseau par VLANs',
        'Pare-feux redondants WatchGuard & StormShield',
        'Active Directory durci par GPO sécurisées',
        'Supervision PRTG, corrélation Splunk et sauvegardes Veeam 3-2-1',
      ],
      competencies: [
        "Architecture de sécurité d'entreprise (ANSSI)",
        'Configuration pare-feux et segmentation',
        'Gestion des identités Active Directory',
        'SIEM / Analyse de logs & PRA',
      ],
      results: [
        'Infrastructure conforme aux recommandations ANSSI',
        'Stratégie de sauvegarde 3-2-1 validée',
        'Procédures et documentation d’exploitation détaillées',
      ],
    },
    en: {
      title: 'Enterprise IS Security Architecture',
      categoryLabel: 'School Project',
      description:
        'Defense-in-depth enterprise infrastructure built to ANSSI security guidelines with DMZ, SIEM, and 3-2-1 backups.',
      context:
        'Designed and implemented a hardened corporate network following ANSSI defense-in-depth recommendations.',
      objective:
        'Isolate public services in a DMZ, enforce VLAN segmentation behind WatchGuard/StormShield firewalls, collect logs in Splunk, and automate Veeam 3-2-1 backups.',
      features: [
        'Isolated DMZ and strict VLAN segmentation',
        'Redundant WatchGuard & StormShield firewalls',
        'Hardened Active Directory with security GPOs',
        'PRTG monitoring, Splunk log correlation & Veeam 3-2-1 backups',
      ],
      competencies: [
        'Enterprise Security Architecture (ANSSI)',
        'Firewall & IDS/IPS Configuration',
        'Active Directory Hardening',
        'SIEM Logging & Disaster Recovery',
      ],
      results: [
        'ANSSI-aligned defense-in-depth topology',
        'Operational 3-2-1 backup strategy',
        'Detailed operational security documentation',
      ],
    },
  },
  {
    slug: 'pentesting-discovery',
    categoryKey: 'school',
    image: '/images/pentesting_audit.jpg',
    tags: ['Kali Linux', 'Metasploit', 'Nmap', 'Hydra', 'SQLmap', 'Burp Suite', 'Wireshark', 'John the Ripper'],
    githubUrl: 'https://github.com/MatheoPinget-dev',
    fr: {
      title: 'Découverte du Pentesting',
      categoryLabel: 'Projet École',
      description:
        "Audit offensif et tests d'intrusion éthiques en laboratoire contrôlé : reconnaissance, exploitation et remédiation.",
      context:
        "Projet d'apprentissage autonome des méthodologies de test d'intrusion et d'audit de sécurité.",
      objective:
        'Identifier et exploiter des vulnérabilités web et système en laboratoire contrôlé afin de rédiger des recommandations de remédiation précises.',
      features: [
        'Reconnaissance réseau et scan (Nmap, Wireshark)',
        'Audit applicatif web (Burp Suite, SQLmap)',
        'Exploitation et élévation de privilèges Linux/Windows (Metasploit)',
        'Rédaction de rapports techniques et plans de remédiation',
      ],
      competencies: [
        "Tests d'intrusion éthiques",
        'Analyse de vulnérabilités web et réseau',
        'Maîtrise de la suite Kali Linux',
        "Méthodologies d'audit de sécurité",
      ],
      results: [
        'Maîtrise des outils standards de pentesting',
        'Compréhension concrète des vecteurs d’attaque courants',
        'Rédaction de rapports de remédiation structurés',
      ],
    },
    en: {
      title: 'Ethical Penetration Testing Lab',
      categoryLabel: 'School Project',
      description:
        'Hands-on offensive security lab covering reconnaissance, web/system exploitation, and remediation reporting.',
      context:
        'Self-directed cybersecurity lab focused on ethical penetration testing methodologies and vulnerability assessment.',
      objective:
        'Identify and exploit web and OS vulnerabilities in an isolated lab environment and document concrete remediation fixes.',
      features: [
        'Network discovery and traffic analysis (Nmap, Wireshark)',
        'Web application security testing (Burp Suite, SQLmap)',
        'Linux & Windows privilege escalation (Metasploit)',
        'Technical vulnerability and remediation reporting',
      ],
      competencies: [
        'Ethical Penetration Testing',
        'Web & Network Vulnerability Analysis',
        'Security Auditing Toolchains',
        'Remediation Reporting',
      ],
      results: [
        'Hands-on fluency with core pentesting tools',
        'Practical grasp of common attack surfaces',
        'Structured security audit documentation',
      ],
    },
  },
  {
    slug: 'python-calendar-analytics',
    categoryKey: 'school',
    image: '/images/python_calendar_analytics.jpg',
    tags: ['Python', 'Pandas', 'Matplotlib', 'CSV', 'Markdown', 'HTML/CSS', 'Jupyter', 'NumPy'],
    githubUrl: 'https://github.com/MatheoPinget-dev',
    fr: {
      title: 'Traitement de Données avec Python',
      categoryLabel: 'Projet École',
      description:
        'Outil Python/Pandas d’analyse de fichiers calendrier CSV avec génération de graphiques Matplotlib et exports Markdown/HTML.',
      context:
        'Développement d’un script Python structuré pour parser, filtrer et synthétiser des données issues de calendriers CSV.',
      objective:
        'Transformer des données brutes d’événements en tableaux Markdown formatés, exports HTML/CSS et graphiques analytiques.',
      features: [
        'Parsing automatique et validation de fichiers CSV',
        'Filtrage multicritère par type et période',
        'Génération de graphiques Matplotlib',
        'Exports propres en Markdown et HTML/CSS',
      ],
      competencies: [
        'Manipulation de données avec Pandas',
        'Visualisation Matplotlib',
        'Python orienté objet & tests unitaires',
        'Automatisation de reporting',
      ],
      results: [
        'Outil analytique testé unitairement',
        'Visualisations claires et exploitables',
        'Documentation technique complète',
      ],
    },
    en: {
      title: 'Python Calendar Data Analytics',
      categoryLabel: 'School Project',
      description:
        'Python & Pandas CLI pipeline transforming raw CSV calendar exports into Matplotlib charts and Markdown/HTML reports.',
      context:
        'Built a structured Python tool to parse, filter, and summarize large CSV schedule exports.',
      objective:
        'Convert raw event logs into actionable visual insights exported as formatted Markdown tables, HTML reports, and Matplotlib plots.',
      features: [
        'Automated CSV parsing and schema validation',
        'Multi-criteria date and category filtering',
        'Automated Matplotlib chart generation',
        'Custom Markdown and HTML/CSS report export',
      ],
      competencies: [
        'Data Wrangling with Pandas & NumPy',
        'Data Visualization (Matplotlib)',
        'Object-Oriented Python & Unit Testing',
        'Automated Reporting',
      ],
      results: [
        'Unit-tested data processing pipeline',
        'Clear analytical visualizations',
        'Documented, reusable codebase',
      ],
    },
  },
];

export const PROJECT_BY_SLUG = new Map<string, Project>(PROJECTS.map((p) => [p.slug, p]));
