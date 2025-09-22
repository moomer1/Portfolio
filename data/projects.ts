import type { ProjectMeta } from '@/components/ProjectCard';

export const projects: ProjectMeta[] = [
  {
    slug: 'genetic-tsp-solver',
    title: 'Genetic Algorithm TSP Solver',
    summary: 'Implemented a GA for Euclidean TSP with custom crossover/mutation, elitism, and convergence tuning; evaluated vs. baseline agents.',
    tech: ['Python', 'NumPy', 'GA', 'Algorithms'],
    repo: 'https://github.com/moomer1/genetic-tsp-xyz',
    date: '2025'
  },
  {
    slug: 'analytics-dashboard',
    title: 'Analytics Dashboard (Full‑Stack)',
    summary: 'Next.js app with secure auth, SQL-backed API, and Chart.js visualizations; built backend routes and login tied to REST API.',
    tech: ['Next.js', 'PostgreSQL', 'Chart.js', 'Auth'],
    date: '2024'
  },
  {
    slug: 'eorzeatrade-bot',
    title: 'EorzeaTrade Automation Bot',
    summary: 'FFXIV marketboard helper bot with price tracking and alerts; emphasizes API consumption and task automation.',
    tech: ['Python', 'APIs', 'Automation'],
    date: '2024'
  }
];
