import { SkillGroup, Experience, Education, Service, PrivateSystem } from '../types/portfolio';

export const profile = {
  name: 'Regis Dieu Merci Irumva',
  shortName: 'D Regis',
  initials: 'DR',
  role: 'Backend & DevOps Engineer',
  location: 'Kigali, Rwanda',
  email: 'irumvaregisdmc@gmail.com',
  phone: '0780011231',
  availability: 'Open to remote & European/CAT hours',
  bio: 'Backend and DevOps engineer with 5+ years building and shipping cloud-native applications. Strongest at the seam between backend and infrastructure—designing NestJS and Spring Boot services, containerising them, and running them on Kubernetes with ArgoCD-based delivery.',
  languages: ['Kinyarwanda (native)', 'English (fluent)', 'French (basic)', 'Kiswahili (basic)'],
  socials: {
    github: 'https://github.com/cielo-b',
    linkedin: 'https://www.linkedin.com/in/d-regis-9aa310255/',
    twitter: 'https://twitter.com/DregisMerci',
  },
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend',
    items: ['Node.js', 'NestJS', 'Java / Spring Boot', 'PHP / Laravel', 'Python (Django, FastAPI, Flask)', 'REST APIs', 'Socket.io'],
  },
  {
    category: 'DevOps & Cloud',
    items: ['Docker', 'Kubernetes', 'ArgoCD', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'AWS', 'Cloudflare', 'Linux'],
  },
  {
    category: 'Frontend & Mobile',
    items: ['Next.js', 'React', 'React Native', 'TypeScript', 'Tailwind CSS'],
  },
  {
    category: 'Data, Monitoring & Also',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prometheus', 'Grafana', 'Go', 'C / C++ / C#'],
  },
];

export const experiences: Experience[] = [
  {
    year: 'Sep 2025 – Present',
    title: 'Senior Fullstack & DevOps Engineer',
    company: 'RMSoft',
    type: 'Contract',
    description:
      'Migrated legacy monolithic services into containerised, cloud-native deployments on Kubernetes with GitOps delivery through ArgoCD, cutting build and response times by 30–50%.',
    highlights: [
      'Tuned PostgreSQL query performance and load balancing for thousands of daily users',
      'Refactored NestJS backend and Next.js frontend services for maintainability',
    ],
    tags: ['Kubernetes', 'ArgoCD', 'NestJS', 'Next.js', 'PostgreSQL'],
    current: true,
  },
  {
    year: 'Aug 2025 – Dec 2025',
    title: 'Lead Backend & DevOps Engineer',
    company: 'TV1',
    type: 'Internship',
    description:
      'Built a Management Information System from the ground up to run stock and staff workflows, owning backend architecture, CI/CD, and observability end to end.',
    highlights: [
      'Built the first CI/CD pipeline with Jenkins, Docker, and ArgoCD (5–10 min automated releases)',
      'Stood up Prometheus and Grafana dashboards to catch issues before users reported them',
    ],
    tags: ['Jenkins', 'Docker', 'ArgoCD', 'Prometheus', 'Grafana'],
  },
  {
    year: 'Jan 2025 – Jan 2026',
    title: 'Senior NestJS & React Native Developer',
    company: 'Aguura',
    type: 'Personal startup',
    description:
      'Built high-concurrency REST APIs in NestJS serving a cross-platform React Native application with real-time Socket.io features.',
    tags: ['NestJS', 'React Native', 'Socket.io', 'TypeScript'],
  },
  {
    year: 'Aug 2024 – Sep 2025',
    title: 'Java SDK & Laravel Developer',
    company: 'Snack Sprint',
    type: 'Contract · Remote',
    description:
      'Integrated a Java Android SDK with a Laravel backend to run secure payments on automated vending hardware and maintained fleet infrastructure.',
    tags: ['Java Android SDK', 'Laravel', 'Payments', 'IoT'],
  },
  {
    year: 'Jun 2024 – Sep 2025',
    title: 'Backend & DevOps Engineer',
    company: 'Rwanda TVET Board (RTB)',
    type: 'Internship',
    description:
      'Developed Grant Management and E-Training platforms used across TVET institutions on Spring Boot and NestJS, managing production Kubernetes & ArgoCD deployments.',
    tags: ['Spring Boot', 'NestJS', 'Kubernetes', 'ArgoCD'],
  },
  {
    year: 'Jan 2024 – Jan 2025',
    title: 'Frontend Engineer',
    company: 'InsightNexus',
    type: 'Remote',
    description:
      'Led the frontend build of the company portfolio platform in Next.js and deployed on AWS and Cloudflare for low-latency global delivery.',
    tags: ['Next.js', 'AWS', 'Cloudflare', 'TypeScript'],
  },
  {
    year: 'Jun 2024 – Jul 2024',
    title: 'Backend Developer',
    company: 'Mashirika',
    description:
      'Built the Ubumuntu Arts Festival management system in NestJS from concept to launch, designing subscription and event logic for peak festival traffic.',
    tags: ['NestJS', 'Node.js', 'Event Systems'],
  },
];

export const education: Education[] = [
  {
    period: 'Sep 2022 – Jul 2025',
    program: 'Software Programming & Embedded Systems (SPE)',
    institution: 'Rwanda Coding Academy',
  },
  {
    period: 'Jan 2019 – Aug 2022',
    program: 'Ordinary Level',
    institution: "Groupe Scolaire Officiel de Butare (Indatwa n'Inkesha)",
  },
];

export const services: Service[] = [
  {
    id: 'backend',
    title: 'Backend & API Architecture',
    description:
      'Designing high-concurrency REST APIs and real-time services in NestJS, Spring Boot, Laravel, and Python (Django, FastAPI, Flask) with PostgreSQL and Redis.',
    highlights: ['NestJS & Spring Boot', 'PostgreSQL Tuning', 'Socket.io & Real-Time'],
  },
  {
    id: 'devops',
    title: 'Kubernetes, GitOps & Observability',
    description:
      'Containerising monoliths and microservices into cloud-native Kubernetes deployments with ArgoCD, Jenkins, GitHub Actions, Prometheus, and Grafana.',
    highlights: ['Kubernetes & ArgoCD', 'CI/CD Pipelines (5–10m)', 'Prometheus & Grafana'],
  },
  {
    id: 'fullstack',
    title: 'Full Stack & Mobile Delivery',
    description:
      'Shipping end-to-end web and mobile products in Next.js, React, React Native, and TypeScript deployed on AWS and Cloudflare.',
    highlights: ['Next.js & TypeScript', 'React Native Apps', 'AWS & Cloudflare'],
  },
  {
    id: 'systems',
    title: 'Hardware SDKs & Embedded Systems',
    description:
      'Bridging hardware and cloud backends—from Java Android SDK payment integrations on vending fleets to low-level systems in Go, C, C++, and C#.',
    highlights: ['Java Android SDK', 'IoT Fleet Reliability', 'Go / C / C++'],
  },
];

export const privateSystems: PrivateSystem[] = [
  {
    id: 'rmsoft',
    domain: 'Cloud-Native & GitOps',
    title: 'Monolith-to-Kubernetes Migration & Tuning',
    summary:
      'Migrated legacy monolithic services to containerised Kubernetes with ArgoCD GitOps delivery, tuned PostgreSQL for thousands of daily users, and cut build/response times by 30–50%.',
    stack: ['Kubernetes', 'ArgoCD', 'NestJS', 'Next.js', 'PostgreSQL'],
    scope: 'Production · RMSoft',
  },
  {
    id: 'tv1-mis',
    domain: 'Media MIS & Observability',
    title: 'Stock & Staff MIS with Automated CI/CD',
    summary:
      'Architected an end-to-end MIS backend, replaced manual releases with 5–10 minute Jenkins/Docker/ArgoCD pipelines, and deployed Prometheus & Grafana monitoring.',
    stack: ['Jenkins', 'Docker', 'ArgoCD', 'Prometheus', 'Grafana'],
    scope: 'Production · TV1',
  },
  {
    id: 'rtb-edtech',
    domain: 'GovTech & National EdTech',
    title: 'TVET Grant Management & E-Training',
    summary:
      'Built national Grant Management and E-Training platforms on Spring Boot and NestJS, sized on Kubernetes + ArgoCD to hold up under peak evaluation-period traffic.',
    stack: ['Spring Boot', 'NestJS', 'Kubernetes', 'ArgoCD'],
    scope: 'Production · Rwanda TVET Board',
  },
  {
    id: 'snack-sprint',
    domain: 'IoT & Payments',
    title: 'Automated Vending Hardware SDK & Backend',
    summary:
      'Integrated a Java Android SDK with a Laravel backend to process secure payments on automated vending hardware while maintaining fleet uptime.',
    stack: ['Java Android SDK', 'Laravel', 'Payment APIs'],
    scope: 'Production · Snack Sprint',
  },
];

export const typedStrings = [
  'Backend & DevOps Engineer',
  'Kubernetes & ArgoCD Builder',
  'NestJS & Spring Boot Architect',
  'Full Stack & Mobile Developer',
];
