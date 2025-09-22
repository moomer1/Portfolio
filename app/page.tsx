import Link from 'next/link';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border p-8 bg-white">
        <h1 className="text-3xl sm:text-4xl font-bold">USC MSCS (AI) • Software Engineer</h1>
        <p className="mt-4 text-lg">
          I’m Sean Salvador, a graduate student at USC focusing on AI and full‑stack development.
          Previously Software Engineer at a startup where I built GraphQL APIs with Django, optimized PostgreSQL, and shipped auth features
          with Google/Apple sign‑in on AWS.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/projects" className="px-4 py-2 rounded-xl bg-usc-cardinal text-white">View Projects</Link>
          <Link href="/contact" className="px-4 py-2 rounded-xl border">Contact</Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Featured Projects</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </section>
    </div>
  );
}
