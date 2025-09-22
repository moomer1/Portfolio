import Link from 'next/link';

export interface ProjectMeta {
  slug: string;
  title: string;
  summary: string;
  tech: string[];
  repo?: string;
  demo?: string;
  highlights?: string[];
  date?: string;
}

export function ProjectCard({ p }: { p: ProjectMeta }) {
  return (
    <article className="rounded-2xl border p-5 hover:shadow-sm transition">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold">
          <Link href={`/projects/${p.slug}`} className="hover:underline">{p.title}</Link>
        </h3>
        <div className="text-xs text-gray-500">{p.date}</div>
      </div>
      <p className="mt-2">{p.summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {p.tech.map(t => (
          <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded-md">{t}</span>
        ))}
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        {p.repo && <a className="hover:underline" href={p.repo} target="_blank">Code →</a>}
        {p.demo && <a className="hover:underline" href={p.demo} target="_blank">Live Demo →</a>}
        <Link className="hover:underline" href={`/projects/${p.slug}`}>Details →</Link>
      </div>
    </article>
  );
}
