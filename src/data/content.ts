import type { EducationItem, ExperienceItem, Lang, PassionItem } from '@/types';

export interface ServiceRow {
  title: string;
  items: [string, string, string];
}

export interface LocaleDictionary {
  skipToContent: string;
  nav: {
    brand: string;
    about: string;
    services: string;
    projects: string;
    experience: string;
    certifications: string;
    cv: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    switchLang: string;
  };
  hero: {
    line1: string;
    line2: string;
    year: string;
    since: string;
  };
  bio: {
    heading: string;
    boldIntro: string;
    paragraph1: string;
    paragraph2: string;
    ctaCalendar: string;
    ctaCv: string;
  };
  manifesto: string;
  services: {
    title: string;
    rows: ServiceRow[];
  };
  featured: {
    titleLine1: string;
    titleLine2: string;
    viewAll: string;
  };
  work: {
    titleLine1: string;
    titleLine2: string;
    description: string;
    backHome: string;
    categories: {
      all: string;
      pro: string;
      personal: string;
      school: string;
    };
    openDetails: string;
    modal: {
      close: string;
      context: string;
      objective: string;
      features: string;
      competencies: string;
      results: string;
      stack: string;
      gallery: string;
      code: string;
      demo: string;
      zoomImage: string;
      closeLightbox: string;
    };
  };
  experience: {
    title: string;
    workTitle: string;
    eduTitle: string;
    certTitle: string;
    viewCredly: string;
    work: ExperienceItem[];
    education: EducationItem[];
  };
  credentials: {
    title: string;
    certCardMeta: string;
    certCardTitle: string;
    certCardDesc: string;
    eduCardMeta: string;
    eduCardTitle: string;
    eduCardDesc: string;
    ctaStatement: string;
    ctaButton: string;
  };
  certificationsSection: {
    title: string;
    subtitle: string;
    verifyAll: string;
    credlySummaryLabel: string;
    credlySummaryCount: string;
    credlySummaryDesc: string;
  };
  contact: {
    title: string;
    description: string;
    bookCall: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    projectLabel: string;
    projectPlaceholder: string;
    submit: string;
    errorName: string;
    errorEmail: string;
    errorMessage: string;
    sentNotice: string;
  };
  terminal: {
    eyebrow: string;
    title: string;
    description: string;
    promptHint: string;
    inputLabel: string;
    quickCommandsLabel: string;
    commands: Record<string, string>;
  };
  passions: {
    title: string;
    items: PassionItem[];
  };
  cv: {
    back: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadFr: string;
    downloadEn: string;
    downloadTex: string;
    generatingPdf: string;
    print: string;
    credly: string;
    sections: {
      profile: string;
      experience: string;
      education: string;
      skills: string;
      certifications: string;
      languages: string;
      interests: string;
      contact: string;
      langFr: string;
      langEn: string;
      langNative: string;
      langTech: string;
    };
  };
  footer: {
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    quickLinksTitle: string;
    contactTitle: string;
    links: {
      home: string;
      about: string;
      services: string;
      work: string;
      certifications: string;
      cv: string;
      contact: string;
    };
    watermark: string;
  };
}

export const CONTENT: Record<Lang, LocaleDictionary> = {
  fr: {
    skipToContent: 'Aller au contenu principal',
    nav: {
      brand: 'Mathéo',
      about: 'À propos',
      services: 'Expertises',
      projects: 'Projets',
      experience: 'Parcours',
      certifications: 'Certifications',
      cv: 'CV & Terminal',
      contact: 'Contact',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      switchLang: 'Switch language to English',
    },
    hero: {
      line1: 'INGÉNIEUR',
      line2: 'DEVOPS',
      year: '©2026',
      since: '/BASSIN LÉMANIQUE · GENÈVE — LAUSANNE',
    },
    bio: {
      heading: 'Bonjour.',
      boldIntro:
        'Mathéo Pinget — Ingénieur Cloud & DevOps sur l’Arc lémanique (Evian-les-Bains), en recherche active en Suisse romande (Genève, Lausanne, Vaud).',
      paragraph1:
        'Alternant chez Orange Business et futur ingénieur CESI (2027), j’industrialise des infrastructures Cloud sécurisées, auditables et reproductibles avec Terraform, Ansible, Docker et GitLab CI.',
      paragraph2:
        'En production : bascules BGP ramenées de 205s à 35s, démantèlement de VMs automatisé de 1h à 7 min, secrets Zero Trust sous HashiCorp Vault, 7 certifications Cloud & Sécurité vérifiées et TOEIC validé (B2).',
      ctaCalendar: 'Prendre RDV',
      ctaCv: 'Voir le CV',
    },
    manifesto:
      'Fiabilité mesurable, sécurité dès la conception et infrastructures reproductibles. J’apporte aux équipes Cloud et Platform du Bassin lémanique une ingénierie rigoureuse — zéro dérive, haute disponibilité et livraisons auditées.',
    services: {
      title: 'Expertises',
      rows: [
        {
          title: 'Cloud & Infrastructure as Code',
          items: ['Terraform & Ansible', 'AWS, Azure & GCP', 'VMware VCD & Proxmox VE'],
        },
        {
          title: 'CI/CD, GitOps & Immutabilité',
          items: ['GitLab CI & GitHub Actions', 'Docker & Golden Images', 'Validation Anti-Drift'],
        },
        {
          title: 'Sécurité, Secrets & Zero Trust',
          items: ['HashiCorp Vault & CyberArk', 'Cloudflare Zero Trust & CrowdSec', 'Durcissement & Audit ANSSI'],
        },
        {
          title: 'Réseaux Critiques & Résilience',
          items: ['Routage BGP & VPC / PSC', 'Pare-feux (pfSense, WatchGuard)', 'Tailscale Mesh & Cisco'],
        },
        {
          title: 'Observabilité & Automatisation',
          items: ['Linux & Windows Server', 'Prometheus, Grafana & Zabbix', 'Python, Bash & PowerShell'],
        },
      ],
    },
    featured: {
      titleLine1: 'Projets',
      titleLine2: 'Majeurs',
      viewAll: 'Voir tous les projets',
    },
    work: {
      titleLine1: 'Mes Réalisations',
      titleLine2: 'Cloud & Systèmes',
      description:
        '19 projets concrets menés en entreprise chez Orange Business, en mobilité internationale, en laboratoire de recherche, en homelab et au CESI Lyon.',
      backHome: "Retour à l'accueil",
      categories: {
        all: 'Tout',
        pro: 'Projet Pro',
        personal: 'Projet Perso',
        school: 'Projet École',
      },
      openDetails: 'Ouvrir la fiche technique',
      modal: {
        close: 'Fermer la fenêtre',
        context: 'Contexte',
        objective: 'Objectif technique',
        features: 'Fonctionnalités clés',
        competencies: 'Compétences mobilisées',
        results: 'Résultats mesurés',
        stack: 'Stack technique',
        gallery: 'Architecture & schémas',
        code: 'Voir le dépôt GitHub',
        demo: 'Ouvrir la démo',
        zoomImage: 'Agrandir le schéma',
        closeLightbox: "Fermer l'aperçu",
      },
    },
    experience: {
      title: 'Parcours',
      workTitle: 'Expérience professionnelle',
      eduTitle: 'Formation académique',
      certTitle: 'Certifications vérifiées',
      viewCredly: 'Profil Credly',
      work: [
        {
          role: 'Ingénieur DevOps',
          company: 'Orange Business',
          period: '2024 – 2027 · Alternance',
          monogram: 'OB',
          highlight:
            'Automatisation Terraform & Ansible, pipelines GitLab CI/Docker, supervision Prometheus/Grafana et récupération sécurisée de secrets sous HashiCorp Vault.',
          description: [
            "Automatisation du déploiement d'infrastructures avec Terraform et Ansible.",
            'Gestion de pipelines CI/CD avec GitLab CI et Docker.',
            'Supervision des infrastructures avec Prometheus et Grafana.',
            'Développement de workflows GitLab CI pour la récupération sécurisée de mots de passe dans HashiCorp Vault.',
          ],
        },
        {
          role: 'Ingénieur DevOps Cloud',
          company: 'Orange Innovation Romania',
          period: 'Août – Oct. 2026 · Mobilité',
          monogram: 'OR',
          highlight:
            'Optimisation réseau GCP (VPC, PSC), streaming mémoire sur Cloud Run et automatisation de rapports BigQuery en Python chez Orange Innovation à Bucarest.',
          description: [
            "Intégration au sein de l'équipe Cloud Platforms pour la gestion et l'optimisation des solutions cloud (VPC, PSC).",
            "Développement de scripts d'automatisation (Python, pandas-gbq) pour l'envoi de rapports automatisés et l'optimisation des exports BigQuery.",
            'Création de documentation technique pour les processus de changement en production (VM rebuild, Cloud Console).',
            "Amélioration des pipelines Cloud Run (streaming direct en mémoire, suppression des écritures disque) pour réduire les temps d'exécution.",
          ],
        },
        {
          role: 'Stagiaire Recherche Opérationnelle',
          company: 'Laboratoire DISP · INSA Lyon',
          period: 'Stage · Recherche',
          monogram: 'IN',
          highlight:
            'Modélisation et heuristiques Python (Gloutonne + Liste Tabou, Beam Search) pour optimiser les déplacements et résoudre les interblocages en entrepôt double profondeur.',
          description: [
            'Étude du problème de réarrangement des stocks (WRP) au sein d’un entrepôt automatisé (SBS/RS) à double profondeur.',
            'Développement et implémentation d’heuristiques en Python (Gloutonne avec Liste Tabou, Beam Search).',
            "Analyse des cycles d'interblocage et minimisation de la distance totale parcourue par les navettes.",
            "Création de générateurs d'instances stochastiques et de scripts d'analyse de performances avec Matplotlib.",
          ],
        },
        {
          role: 'Technicien Réseau',
          company: 'Orange',
          period: '2022 – 2024 · Alternance',
          monogram: 'OG',
          highlight:
            'Installation et configuration de routeurs, switches et pare-feux, outil Python de diagnostic fibre optique et support technique client.',
          description: [
            'Installation et configuration de routeurs, switches et firewalls.',
            "Développement d'un outil Python pour détecter des anomalies sur la fibre optique.",
            'Collaboration technique avec les clients pour la résolution d’incidents réseau.',
          ],
        },
      ],
      education: [
        {
          degree: 'Ingénierie Informatique',
          school: "CESI École d'Ingénieurs, Lyon",
          period: '2024 – 2027',
        },
        {
          degree: 'Licence Réseaux et Télécommunications',
          school: 'IUT1, Grenoble',
          period: '2021 – 2024',
        },
        {
          degree: 'Baccalauréat Pro Systèmes Numériques',
          school: 'Lycée Saint Vincent de Paul',
          period: '2018 – 2021',
        },
      ],
    },
    credentials: {
      title: 'Profil & Mobilité',
      certCardMeta: 'Arc lémanique · GE / VD',
      certCardTitle: 'Disponibilité Suisse Romande',
      certCardDesc:
        'Mobilité immédiate sur Genève, Lausanne et le canton de Vaud (présentiel ou hybride). Français natif, anglais professionnel — TOEIC validé (B2, nov. 2026).',
      eduCardMeta: '2018 – 2027 · Ingénierie',
      eduCardTitle: 'Formation & Terrain',
      eduCardDesc:
        "CESI École d'Ingénieurs Lyon, IUT1 Grenoble — et hors écran : randonnée alpine autour du Léman, moto & mécanique, voyages.",
      ctaStatement: 'Consulter le CV complet (FR / EN) et tester le terminal CLI.',
      ctaButton: 'Ouvrir le CV & Terminal',
    },
    certificationsSection: {
      title: 'Certifications',
      subtitle:
        '7 certifications Cloud, IaC & Cybersécurité vérifiables en un clic (Credly & Microsoft Learn) et TOEIC validé niveau B2.',
      verifyAll: 'Vérifier sur Credly',
      credlySummaryLabel: 'Registre officiel & vérifications directes',
      credlySummaryCount: '8 certifications validées',
      credlySummaryDesc:
        'AWS · Microsoft Azure · HashiCorp Terraform & Vault · Fortinet NSE · TOEIC B2 (Nov. 2026)',
    },
    contact: {
      title: 'Discutons.',
      description:
        'Recrutement Cloud / DevOps / Platform Engineer en Suisse romande (Genève, Lausanne, Vaud) ? Échangeons par e-mail ou planifiez un entretien.',
      bookCall: 'Planifier un entretien sur Cal.com',
      nameLabel: 'Nom',
      namePlaceholder: 'Votre nom…',
      emailLabel: 'Email',
      emailPlaceholder: 'prenom.nom@entreprise.ch…',
      projectLabel: 'Votre opportunité ou besoin',
      projectPlaceholder: 'Poste, équipe Cloud/Platform ou contexte technique…',
      submit: 'Envoyer',
      errorName: 'Merci d’indiquer votre nom.',
      errorEmail: 'Merci de saisir une adresse e-mail valide.',
      errorMessage: 'Merci de préciser votre message (10 caractères minimum).',
      sentNotice: 'Client mail ouvert avec votre message prêt à être envoyé à matheo.pinget@gmail.com.',
    },
    terminal: {
      eyebrow: 'INTERFACE CLI',
      title: 'Terminal interactif',
      description: 'Interrogez mon profil, mes compétences, mes projets ou mes certifications en ligne de commande.',
      promptHint: "Tapez 'help' ou cliquez sur une commande ci-dessous.",
      inputLabel: 'Commande du terminal',
      quickCommandsLabel: 'Commandes rapides',
      commands: {
        about: 'Identité et résumé du profil',
        skills: 'Lister les 8 domaines techniques',
        projects: 'Afficher les projets clés',
        experience: 'Consulter le journal de parcours',
        certs: 'Lister les 8 certifications (Cloud, Sécurité & TOEIC)',
        contact: 'Canaux de contact directs',
        work: 'Ouvrir la galerie des 19 projets',
        clear: 'Effacer le terminal',
      },
    },
    passions: {
      title: 'Passions & Terrain',
      items: [
        {
          title: 'Randonnée & Nature',
          description: 'Exploration des sentiers de montagne et découverte de paysages naturels pour me ressourcer.',
          image: '/images/randonee.jpg',
        },
        {
          title: 'Moto & Mécanique',
          description: 'Passion pour les deux-roues, entretien mécanique et balades sur routes sinueuses.',
          image: '/images/moto.jpg',
        },
        {
          title: 'Voyage & Découverte',
          description: "Exploration de nouvelles cultures et destinations, ouverture d'esprit à travers les rencontres.",
          image: '/images/voyage.jpg',
        },
      ],
    },
    cv: {
      back: "Retour à l'accueil",
      eyebrow: 'CURRICULUM VITAE',
      title: 'Mathéo Pinget — Ingénieur DevOps',
      subtitle:
        'Parcours détaillé, certifications, terminal interactif et CV PDF ATS / LaTeX générés à la volée.',
      downloadFr: 'Télécharger CV (FR)',
      downloadEn: 'Télécharger CV (EN)',
      downloadTex: 'Source LaTeX (.tex)',
      generatingPdf: 'Génération…',
      print: 'Imprimer',
      credly: 'Vérifier sur Credly',
      sections: {
        profile: 'Profil',
        experience: 'Expérience professionnelle',
        education: 'Formation',
        skills: 'Compétences techniques',
        certifications: 'Certifications',
        languages: 'Langues',
        interests: "Centres d'intérêt",
        contact: 'Coordonnées',
        langFr: 'Français',
        langEn: 'Anglais',
        langNative: 'Natif',
        langTech: 'B2 · TOEIC validé (Nov. 2026)',
      },
    },
    footer: {
      headlineLine1: 'Fiabilité Cloud',
      headlineLine2: 'et automatisation',
      headlineLine3: 'sur l’Arc lémanique.',
      quickLinksTitle: '/Liens rapides',
      contactTitle: '/Contact',
      links: {
        home: 'Accueil',
        about: 'À propos',
        services: 'Expertises',
        work: 'Projets',
        certifications: 'Certifications',
        cv: 'CV',
        contact: 'Contact',
      },
      watermark: 'MATHÉO',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      brand: 'Mathéo',
      about: 'About Me',
      services: 'Expertise',
      projects: 'Projects',
      experience: 'Experience',
      certifications: 'Certifications',
      cv: 'Resume & CLI',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      switchLang: 'Passer le site en français',
    },
    hero: {
      line1: 'DEVOPS',
      line2: 'ENGINEER',
      year: '©2026',
      since: '/LAKE GENEVA · GENEVA — LAUSANNE',
    },
    bio: {
      heading: 'Hello.',
      boldIntro:
        'Mathéo Pinget — Cloud & DevOps Engineer based on Lake Geneva (Evian-les-Bains), seeking a role in Western Switzerland (Geneva, Lausanne, Vaud).',
      paragraph1:
        'DevOps apprentice at Orange Business and 2027 engineering graduate (CESI), I industrialize secure, auditable, and reproducible Cloud infrastructures with Terraform, Ansible, Docker, and GitLab CI.',
      paragraph2:
        'Production reliability track record: BGP failover cut from 205s to 35s, automated VM decommissioning reduced from 1h to 7 min, Zero Trust secrets with HashiCorp Vault, 7 verified Cloud & Security certifications and TOEIC B2 validation.',
      ctaCalendar: 'Book an interview',
      ctaCv: 'View Resume',
    },
    manifesto:
      'Measurable reliability, security by design, and reproducible infrastructure. Bringing disciplined Cloud and Platform engineering to high-standards teams across Geneva, Lausanne, and Western Switzerland.',
    services: {
      title: 'Expertise',
      rows: [
        {
          title: 'Cloud & Infrastructure as Code',
          items: ['Terraform & Ansible', 'AWS, Azure & GCP', 'VMware VCD & Proxmox VE'],
        },
        {
          title: 'CI/CD, GitOps & Immutability',
          items: ['GitLab CI & GitHub Actions', 'Docker & Golden Images', 'Anti-Drift Validation'],
        },
        {
          title: 'Security, Secrets & Zero Trust',
          items: ['HashiCorp Vault & CyberArk', 'Cloudflare Zero Trust & CrowdSec', 'ANSSI Hardening & Audit'],
        },
        {
          title: 'Critical Networking & Resilience',
          items: ['BGP Routing & VPC / PSC', 'Firewalls (pfSense, WatchGuard)', 'Tailscale Mesh & Cisco'],
        },
        {
          title: 'Observability & Automation',
          items: ['Linux & Windows Server', 'Prometheus, Grafana & Zabbix', 'Python, Bash & PowerShell'],
        },
      ],
    },
    featured: {
      titleLine1: 'Featured',
      titleLine2: 'Projects',
      viewAll: 'View All Work',
    },
    work: {
      titleLine1: 'My Shipped',
      titleLine2: 'Architectures',
      description:
        '19 engineering projects across enterprise cloud production at Orange Business, international mobility, operations research, homelab, and CESI Lyon.',
      backHome: 'Back to Home',
      categories: {
        all: 'All',
        pro: 'Pro Project',
        personal: 'Personal Project',
        school: 'School Project',
      },
      openDetails: 'Inspect project architecture',
      modal: {
        close: 'Close modal',
        context: 'Context',
        objective: 'Technical Objective',
        features: 'Key Features',
        competencies: 'Core Competencies',
        results: 'Measured Results',
        stack: 'Tech Stack',
        gallery: 'Architecture & Diagrams',
        code: 'View GitHub Repository',
        demo: 'Open Live Demo',
        zoomImage: 'Expand diagram',
        closeLightbox: 'Close preview',
      },
    },
    experience: {
      title: 'Experience',
      workTitle: 'Work Experience',
      eduTitle: 'Education',
      certTitle: 'Verified Certifications',
      viewCredly: 'Credly Profile',
      work: [
        {
          role: 'DevOps Engineer',
          company: 'Orange Business',
          period: '2024 – 2027 · Apprenticeship',
          monogram: 'OB',
          highlight:
            'Infrastructure automation with Terraform & Ansible, GitLab CI & Docker pipelines, Prometheus/Grafana monitoring, and HashiCorp Vault secret workflows.',
          description: [
            'Automating infrastructure provisioning with Terraform and Ansible.',
            'Managing CI/CD pipelines with GitLab CI and Docker.',
            'Monitoring production infrastructures with Prometheus and Grafana.',
            'Built GitLab CI workflows automating secure secret retrieval from HashiCorp Vault.',
          ],
        },
        {
          role: 'Cloud DevOps Engineer',
          company: 'Orange Innovation Romania',
          period: 'Aug – Oct 2026 · Mobility',
          monogram: 'OR',
          highlight:
            'GCP VPC & PSC cloud networking, in-memory Cloud Run pipeline streaming, and automated BigQuery reporting in Python with the Bucharest Cloud Platforms team.',
          description: [
            'Integrated into the Cloud Platforms team managing and optimizing cloud networking (VPC, PSC).',
            'Developed Python and pandas-gbq automation scripts for automated reporting and BigQuery exports.',
            'Authored technical runbooks for production change procedures (VM rebuild, Cloud Console).',
            'Optimized Cloud Run pipelines via in-memory streaming (eliminating disk writes) to cut execution times.',
          ],
        },
        {
          role: 'Operations Research Intern',
          company: 'DISP Laboratory · INSA Lyon',
          period: 'Internship · Research',
          monogram: 'IN',
          highlight:
            'Built Python heuristics (Greedy + Tabu List, Beam Search) and stochastic benchmarks to solve cyclic deadlocks in double-deep automated warehouses.',
          description: [
            'Studied the Warehouse Reshuffling Problem (WRP) in a double-deep Shuttle-Based Storage and Retrieval System (SBS/RS).',
            'Implemented Python heuristics (Greedy with Tabu List, Beam Search).',
            'Analyzed deadlock cycles and minimized total shuttle travel distance.',
            'Built stochastic instance generators and Matplotlib performance benchmarks.',
          ],
        },
        {
          role: 'Network Technician',
          company: 'Orange',
          period: '2022 – 2024 · Apprenticeship',
          monogram: 'OG',
          highlight:
            'Configured enterprise routers, switches, and firewalls, wrote a Python optical-fiber diagnostics tool, and resolved live customer network incidents.',
          description: [
            'Installation and configuration of routers, switches, and firewalls.',
            'Built a Python diagnostic tool to detect optical fiber anomalies.',
            'Direct technical troubleshooting with enterprise clients.',
          ],
        },
      ],
      education: [
        {
          degree: 'Computer Engineering',
          school: 'CESI Engineering School, Lyon',
          period: '2024 – 2027',
        },
        {
          degree: 'Bachelor in Networks & Telecoms',
          school: 'IUT1, Grenoble',
          period: '2021 – 2024',
        },
        {
          degree: 'Vocational Baccalaureate Digital Systems',
          school: 'Lycée Saint Vincent de Paul',
          period: '2018 – 2021',
        },
      ],
    },
    credentials: {
      title: 'Profile & Mobility',
      certCardMeta: 'Lake Geneva · GE / VD',
      certCardTitle: 'Swiss Romande Availability',
      certCardDesc:
        'Immediate mobility across Geneva, Lausanne, and Vaud (on-site or hybrid). Native French, professional English — TOEIC certified (B2, Nov. 2026).',
      eduCardMeta: '2018 – 2027 · Engineering',
      eduCardTitle: 'Education & Field',
      eduCardDesc:
        'CESI Engineering School Lyon, IUT1 Grenoble — and offline: alpine hiking around Lake Geneva, motorcycles & mechanics, travel.',
      ctaStatement: 'Inspect the full ATS Resume (FR / EN) and test the interactive CLI.',
      ctaButton: 'Open Resume & CLI',
    },
    certificationsSection: {
      title: 'Certifications',
      subtitle:
        '7 Cloud, IaC & Cybersecurity certifications with direct verification links (Credly & Microsoft Learn) plus TOEIC B2 certification.',
      verifyAll: 'Verify on Credly',
      credlySummaryLabel: 'Official Registry & Direct Verification',
      credlySummaryCount: '8 verified credentials',
      credlySummaryDesc:
        'AWS · Microsoft Azure · HashiCorp Terraform & Vault · Fortinet NSE · TOEIC B2 (Nov. 2026)',
    },
    contact: {
      title: 'Let’s talk.',
      description:
        'Hiring a Cloud, DevOps, or Platform Engineer in Geneva, Lausanne, or Vaud? Send a message or book an interview slot directly.',
      bookCall: 'Book an interview on Cal.com',
      nameLabel: 'Name',
      namePlaceholder: 'Enter your name…',
      emailLabel: 'Email',
      emailPlaceholder: 'firstname.lastname@company.ch…',
      projectLabel: 'Opportunity or context',
      projectPlaceholder: 'Tell me about the role, team, or Cloud/Platform roadmap…',
      submit: 'Submit',
      errorName: 'Please enter your name.',
      errorEmail: 'Please enter a valid email address.',
      errorMessage: 'Please enter a message (at least 10 characters).',
      sentNotice: 'Mail client opened with your message addressed to matheo.pinget@gmail.com.',
    },
    terminal: {
      eyebrow: 'CLI INTERFACE',
      title: 'Interactive Terminal',
      description: 'Query my profile, technical stack, projects, or certifications directly from the command line.',
      promptHint: "Type 'help' or click a quick command below.",
      inputLabel: 'Terminal command input',
      quickCommandsLabel: 'Quick commands',
      commands: {
        about: 'User identity and profile summary',
        skills: 'List all 8 technical domains',
        projects: 'Query key engineering projects',
        experience: 'Inspect career logs and internships',
        certs: 'List all 8 credentials (Cloud, Security & TOEIC)',
        contact: 'Open direct contact channels',
        work: 'Open all 19 projects gallery',
        clear: 'Clear terminal buffer',
      },
    },
    passions: {
      title: 'Passions & Field',
      items: [
        {
          title: 'Hiking & Nature',
          description: 'Exploring mountain trails and alpine landscapes to recharge.',
          image: '/images/randonee.jpg',
        },
        {
          title: 'Motorcycles & Mechanics',
          description: 'Two-wheel riding, mechanical maintenance, and winding mountain roads.',
          image: '/images/moto.jpg',
        },
        {
          title: 'Travel & Discovery',
          description: 'Exploring new cultures and destinations through travel and encounters.',
          image: '/images/voyage.jpg',
        },
      ],
    },
    cv: {
      back: 'Back to Home',
      eyebrow: 'CURRICULUM VITAE',
      title: 'Mathéo Pinget — DevOps Engineer',
      subtitle:
        'Complete career log, certifications, interactive CLI, and on-the-fly ATS PDF / LaTeX resume generation.',
      downloadFr: 'Download CV (FR)',
      downloadEn: 'Download CV (EN)',
      downloadTex: 'LaTeX Source (.tex)',
      generatingPdf: 'Generating…',
      print: 'Print',
      credly: 'Verify on Credly',
      sections: {
        profile: 'Profile',
        experience: 'Work Experience',
        education: 'Education',
        skills: 'Technical Skills',
        certifications: 'Certifications',
        languages: 'Languages',
        interests: 'Interests',
        contact: 'Contact Details',
        langFr: 'French',
        langEn: 'English',
        langNative: 'Native',
        langTech: 'B2 · TOEIC Certified (Nov. 2026)',
      },
    },
    footer: {
      headlineLine1: 'Scaling Cloud',
      headlineLine2: 'Reliability across',
      headlineLine3: 'Lake Geneva.',
      quickLinksTitle: '/Quick links',
      contactTitle: '/Contact',
      links: {
        home: 'Home',
        about: 'About Me',
        services: 'Expertise',
        work: 'Works',
        certifications: 'Certifications',
        cv: 'Resume',
        contact: 'Contact',
      },
      watermark: 'MATHÉO',
    },
  },
};
