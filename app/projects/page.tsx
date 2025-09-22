import { notFound } from 'next/navigation';
import { projects } from '../../data/projects';
import Link from 'next/link';

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const p = projects.find(x => x.slug === params.slug);
  if (!p) return notFound();
  return (
    <div className="prose max-w-none">
      <Link href="/projects" className="text-sm">← Back to Projects</Link>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <h3>Tech Stack</h3>
      <ul>
        {p.tech.map(t => <li key={t}>{t}</li>)}
      </ul>
      <h3>What I Built</h3>
      <p>
        This section is a deeper dive. Replace with specifics: design decisions, algorithms, benchmarks,
        trade‑offs, and code snippets. Add screenshots or GIFs in <code>/public</code> and embed them here.
      </p>
      <p>
        {p.repo && <a href={p.repo} target="_blank">View Code on GitHub →</a>}
        {p.demo && <> · <a href={p.demo} target="_blank">Live Demo →</a></>}
      </p>
    </div>
  );
}
