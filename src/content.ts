export type SocialLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  role?: string;
  year?: string;
  stack: string[];
  highlights: string[];
  metric: string;
  color: string;
  links: Partial<{
    github: string;
    demo: string;
    caseStudy: string;
  }>;
};

export const profile = {
  name: 'Gerson Aguinaldo Sacama',
  headline: 'Développeur Full‑Stack — Web & Desktop',
  location: 'Libreville, Gabon',
  email: 'gerson.sacama@devgroup.ga',
  availability: 'Ouvert aux opportunités',
  summary:
    "Étudiant en Master d’Architecture Logicielle, je conçois des solutions web et desktop orientées produit : interfaces propres, code maintenable et livraison fiable.",
  socials: [
    { label: 'Site', href: 'https://gerson.devgroup.ga' },
    { label: 'Email', href: 'mailto:gerson.sacama@devgroup.ga' },
    { label: 'GitHub', href: 'https://github.com/GersonAguinaldo' },
    { label: 'LinkedIn', href: 'https://ga.linkedin.com/in/gerson-aguinaldo' },
  ] satisfies SocialLink[],
  contact: {
    emails: ['gersonsacama1@gmail.com', 'gerson.sacama@devgroup.ga'],
    phones: ['+241 066605693', '+241 074687272'],
    links: [
      { label: 'Portfolio', href: 'https://gerson.devgroup.ga' },
      { label: 'GitHub', href: 'https://github.com/GersonAguinaldo' },
      { label: 'LinkedIn', href: 'https://ga.linkedin.com/in/gerson-aguinaldo' },
    ],
  },
};

export const featuredProjects: Project[] = [
  {
    slug: 'fpbg',
    title: 'Guichet numérique FPBG',
    eyebrow: 'Plateforme institutionnelle',
    description:
      'Plateforme web pour la dématérialisation du processus de soumission des projets du Fonds de Préservation de la Biodiversité au Gabon (FPBG).',
    image: '/fpbg.png',
    role: 'Développeur Full‑Stack',
    year: '2025',
    stack: ['Angular', 'TypeScript', 'Node.js'],
    highlights: [
      'Dématérialisation du dépôt de projets',
      'Expérience utilisateur claire + formulaires robustes',
      'Base de données structurée + workflow de traitement',
    ],
    metric: 'Processus de soumission digitalisé de bout en bout',
    color: '#0ea5e9',
    links: {},
  },
  {
    slug: 'sing-flow',
    title: 'SING FLOW',
    eyebrow: 'Automatisation interne',
    description:
      "Plateforme web & desktop d’automatisation des outils internes de la Société d’Incubation Numérique du Gabon (SING SA).",
    image: '/sing-flow.png',
    role: 'Chef de projet / Développeur Full‑Stack',
    year: '2026',
    stack: ['React', 'Node.js', 'Electron', 'MongoDB'],
    highlights: [
      'Automatisation des processus internes',
      'Application desktop (Electron) + web',
      'Pilotage: besoins, planification, suivi',
    ],
    metric: 'Web + desktop pour accélérer les opérations',
    color: '#2563eb',
    links: {},
  },
  {
    slug: 'mon-commerce',
    title: 'Mon Commerce',
    eyebrow: 'Produit e-commerce',
    description:
      'Interface de commerce pensée pour rendre la gestion des produits, commandes et clients plus simple au quotidien.',
    image: '/mon-commerce.png',
    role: 'Développeur Front‑End',
    year: '2026',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'API REST'],
    highlights: [
      'Tableaux de bord orientés action',
      'Parcours produit et commande simplifiés',
      'Interface responsive pour un usage terrain',
    ],
    metric: 'Gestion commerciale plus lisible et rapide',
    color: '#f97316',
    links: {},
  },
  {
    slug: 'devgroup-community',
    title: 'DevGroup Community',
    eyebrow: 'Communauté tech',
    description:
      'Espace communautaire pour connecter les développeurs, partager des ressources et donner de la visibilité aux initiatives locales.',
    image: '/devgroup-community.png',
    role: 'Design & Développement',
    year: '2026',
    stack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    highlights: [
      'Mise en avant des membres et événements',
      'Expérience claire pour rejoindre la communauté',
      'Identité visuelle alignée avec DevGroup Africa',
    ],
    metric: 'Une vitrine plus humaine pour la communauté',
    color: '#16a34a',
    links: {},
  },
];
