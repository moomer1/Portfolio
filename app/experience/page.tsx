export default function ExperiencePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Experience</h1>
      <div className="rounded-2xl border p-6 space-y-3">
        <h2 className="text-xl font-semibold">Software Engineer — Otsy (Startup)</h2>
        <p className="text-sm text-gray-500">May 2023 – May 2024</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Built GraphQL APIs with Django; designed new tables/classes and optimized PostgreSQL (indexes, query plans).</li>
          <li>Implemented Google/Apple sign‑in; containerized services; deployed to AWS (EC2/S3).</li>
          <li>Created cron jobs, improved reliability, and used React/React Native for product features.</li>
        </ul>
      </div>

      <div className="rounded-2xl border p-6 space-y-3">
        <h2 className="text-xl font-semibold">Graduate Student — USC (MSCS, AI)</h2>
        <p className="text-sm text-gray-500">Expected Graduation: Dec 2026</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Coursework includes algorithms (CSCI‑570) and artificial intelligence (CSCI‑561).</li>
          <li>Research/Projects: GA TSP solver, analytics dashboards, and automation tooling.</li>
        </ul>
      </div>
    </div>
  );
}
