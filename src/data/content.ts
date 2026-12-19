// Tous les textes du portfolio sont ici. Modifier ce fichier, puis `npm run build`.

export const SITE_URL = 'https://fahasoavana-portfolio.vercel.app';

export const identity = {
  name: 'Fahasoavana MONJA',
  title: 'Ingénieur IA, DevSecOps & MLOps',
  location: 'Toamasina, Madagascar',
  timezone: 'UTC+3',
  email: 'fahasoavanamonja891@gmail.com',
  phone: '+261 34 70 993 70',
  phoneHref: 'tel:+261347099370',
  whatsapp: 'https://wa.me/261347099370',
  linkedin: 'https://www.linkedin.com/in/rabefinoana-fahasoavana-monja-9785912a8/',
  github: 'https://github.com/MONJA-Faso',
  cv: '/cv_fahasoavana.pdf',
  photo: '/img/profil-2.webp',
  availability: 'Ouvert aux opportunités : CDI, CDD ou freelance, sur site à Madagascar ou à distance.',
  intro:
    "Ingénieur en intelligence artificielle (Master 2), je conçois des agents LLM et des outils qui répondent aux questions sur les données d'une entreprise, puis je les mets en production de façon sécurisée et supervisée : Docker, Kubernetes, CI/CD, Infrastructure as Code.",
};

export const highlights = [
  { value: 'Master 2', label: 'Intelligence artificielle, ENI Fianarantsoa' },
  { value: '6 mois', label: 'en full remote pour une entreprise française' },
  { value: '4 produits IA', label: 'dont j’ai géré l’infrastructure cloud et sur site' },
  { value: 'FR · EN · MG', label: 'français DELF B2, anglais intermédiaire' },
];

export const services = [
  {
    key: 'ia',
    title: 'Agents IA et LLM',
    text: "Agents connectés aux données et aux processus métier, questions en langage naturel sur une base de données, RAG, LLM exécutés en local. Chaque action de l'IA est contrôlée et tracée.",
    tools: ['Python', 'LangChain', 'LangGraph', 'LangSmith', 'Ollama', 'vLLM', 'RAG'],
  },
  {
    key: 'ops',
    title: 'DevSecOps et MLOps',
    text: "Infrastructure as Code, conteneurs, CI/CD sécurisée et supervision, du cloud jusqu'aux serveurs GPU. Pipelines MLOps de l'entraînement au monitoring des modèles.",
    tools: ['Terraform', 'Ansible', 'Docker', 'Kubernetes', 'GitLab CI', 'GitHub Actions', 'Grafana'],
  },
  {
    key: 'dev',
    title: 'Développement Python et ERP',
    text: "Applications web complètes : API FastAPI, interfaces React, bases PostgreSQL. Modules ERP (Odoo, Frappe/ERPNext) et intégration de l'IA dans les processus de l'entreprise.",
    tools: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Odoo', 'Frappe/ERPNext'],
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: 'Développeur IA et ERP (prestataire indépendant)',
    company: 'Connecting Africa Holding (groupe MCCL)',
    location: 'Toamasina, à distance et sur site',
    period: 'Août 2026 - Aujourd’hui',
    points: [
      "Conception et développement d'un système de gestion intégré (ERP) pour un groupe d'entreprises : recueil des besoins avec les utilisateurs, modules métier, tests et recette.",
      "Intégration d'agents IA dans les processus métier (LangChain, LangGraph, LangSmith), avec validation humaine et traçabilité des actions.",
      "Interrogation des données de l'entreprise en langage naturel avec un LLM exécuté en local, contrôles de sécurité et respect des droits d'accès, exposée sous forme d'API Python.",
    ],
    tags: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'LLM local', 'ERP', 'Docker'],
  },
  {
    role: 'Ingénieur DevSecOps & MLOps (alternance)',
    company: 'Giris (France)',
    location: '100 % télétravail',
    period: 'Août 2025 - Février 2026',
    points: [
      "Agent IA autonome de tests fonctionnels web (Python, LLaVA, vLLM, Selenium) : exécution de scénarios, détection d'anomalies, génération de rapports.",
      'Infrastructures cloud et sur site de 4 produits IA (Scaleway, VPS, Dedibox), automatisées avec Terraform et Ansible : temps de remédiation réduit d’environ 70 %.',
      "Pipelines MLOps de l'ingestion au monitoring, orchestration Kubernetes et optimisation GPU NVIDIA DGX Spark GB10.",
      'Sécurité des pipelines : gestion des secrets, listes d’autorisation, durcissement des conteneurs. Supervision avec Telegraf, InfluxDB, Prometheus et Grafana.',
    ],
    tags: ['Terraform', 'Ansible', 'Kubernetes', 'GitLab CI', 'vLLM', 'Grafana', 'Scaleway'],
  },
  {
    role: "Gestionnaire d'infrastructure, puis chef du département innovation digitale",
    company: 'Youth Computing (association)',
    location: 'Fianarantsoa',
    period: 'Février 2025 - Décembre 2025',
    points: [
      "Réseau de l'association (routeurs, switchs, Wi-Fi, pare-feu), serveur NAS et serveur web, sauvegardes automatisées.",
      'Encadrement d’une équipe de 4 personnes. Membre du conseil d’administration depuis septembre 2026.',
    ],
    tags: ['Réseau', 'pfSense', 'Linux', 'Sauvegardes', 'Management'],
  },
  {
    role: 'Développeur full-stack & DevOps (stage)',
    company: 'Youth Computing',
    location: 'Fianarantsoa',
    period: 'Août 2024 - Janvier 2025',
    points: [
      "Application web E-Tady (React, Express), de la conception à la mise en production.",
      'CI/CD GitLab, déploiements Docker et Kubernetes, répartition de charge HAProxy, supervision Prometheus et Grafana.',
    ],
    tags: ['React', 'Express', 'Docker', 'Kubernetes', 'HAProxy'],
  },
  {
    role: 'Développeur web (stage)',
    company: 'SPAT',
    location: 'Toamasina',
    period: 'Septembre 2023 - Janvier 2024',
    points: ["Application web de gestion de l'affectation du matériel aux employés."],
    tags: ['PHP', 'Bootstrap', 'MySQL'],
  },
];

export type Project = {
  title: string;
  category: string;
  text: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  code?: string;
  demo?: string;
  status?: string;
  flow?: string[];
};

export const projects: Project[] = [
  {
    title: 'Assistant IA pour Odoo 18',
    category: 'ERP et IA',
    status: 'En cours',
    text: "Module Odoo qui répond en français aux questions sur les ventes et les stocks. Le LLM propose une requête, le module la vérifie (modèles autorisés, droits de l'utilisateur) avant de l'exécuter. Tests automatisés.",
    tags: ['Odoo 18', 'Python', 'PostgreSQL', 'LLM', 'Docker'],
    flow: ['Question en français', 'Requête proposée par le LLM', 'Vérification', 'Réponse'],
  },
  {
    title: 'Questions en langage naturel sur les données',
    category: 'Mémoire de Master 2',
    text: "Moteur qui répond en français aux questions sur les données d'une entreprise. Le LLM propose une requête structurée, le logiciel la valide avant de l'exécuter, dans le respect des droits d'accès.",
    tags: ['LLM', 'NLQ', 'Python', 'SQL', 'Sécurité'],
    flow: ['Question', 'Requête structurée', 'Validation et droits', 'Résultat'],
  },
  {
    title: 'E-Tady',
    category: 'Développement et DevOps',
    text: 'Plateforme de recherche de logements avec carte interactive et messagerie, déployée avec une chaîne CI/CD, Docker et Kubernetes.',
    tags: ['React', 'Express', 'Docker', 'Kubernetes'],
    image: '/img/capt_e-tady.webp',
    imageAlt: "Page d'accueil de la plateforme E-Tady",
    code: 'https://gitlab.com/MONJA89/my-project',
  },
  {
    title: 'Gestion Patient',
    category: 'Application web',
    text: 'Application de gestion des patients avec authentification, gestion des rôles et tableau de bord.',
    tags: ['React', 'TypeScript', 'Express', 'MySQL'],
    image: '/img/capt_medcare.webp',
    imageAlt: "Tableau de bord de l'application Gestion Patient",
    demo: 'https://gestion-patient.vercel.app',
  },
];

export const skills = [
  { group: 'IA et LLM', items: ['LangChain', 'LangGraph', 'LangSmith', 'RAG', 'Ollama', 'vLLM', 'Qwen', 'Vision par ordinateur'] },
  { group: 'Data et ML', items: ['Python', 'PyTorch', 'scikit-learn', 'pandas', 'NumPy', 'KNIME'] },
  { group: 'MLOps', items: ['Kubeflow', 'Pipelines d’entraînement', 'Monitoring des modèles', 'GPU NVIDIA'] },
  { group: 'Développement', items: ['FastAPI', 'Pydantic', 'Pytest', 'React', 'Next.js', 'TypeScript', 'Express', 'PHP'] },
  { group: 'ERP', items: ['Odoo', 'Frappe/ERPNext', 'Processus métier'] },
  { group: 'Bases de données', items: ['PostgreSQL', 'MySQL/MariaDB', 'MongoDB', 'Redis'] },
  { group: 'IaC et CI/CD', items: ['Terraform', 'Ansible', 'GitLab CI', 'GitHub Actions', 'Jenkins', 'Git'] },
  { group: 'Conteneurs et cloud', items: ['Docker', 'Kubernetes', 'HAProxy', 'Nginx', 'Scaleway', 'AWS', 'GCP', 'Linux'] },
  { group: 'Sécurité et supervision', items: ['Gestion des secrets', 'Trivy', 'SBOM', 'Prometheus', 'Grafana', 'Stack TIG', 'ELK'] },
];

export const education = [
  {
    degree: 'Master 2 Intelligence Artificielle, parcours Gouvernance et Ingénierie de Données',
    school: "École Nationale d'Informatique (ENI), Fianarantsoa",
    period: '2025 - 2026, soutenu',
  },
  {
    degree: 'Licence Informatique, parcours Génie Logiciel et Bases de Données',
    school: "École Nationale d'Informatique (ENI), Fianarantsoa",
    period: '2021 - 2025',
  },
];

export const certifications = [
  'Data science avec KNIME, E-DEA Academy (2025)',
  'Développement avec Python, Orange Digital Center Fianarantsoa (2025)',
  'Initiation au DevOps, Orange Digital Center Fianarantsoa (2024)',
  'Administration systèmes et réseaux, SPRAY INFO (2024)',
  'DELF B2, Alliance Française de Fianarantsoa (2024)',
];
