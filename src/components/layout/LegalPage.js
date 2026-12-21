import PublicShell from "./PublicShell";

export default function LegalPage({ title, updated = "December 2026", sections }) {
  return (
    <PublicShell>
      <section className="bg-ink-950 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold">{title}</h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: {updated}</p>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-14">
        <div className="space-y-8">
          {sections.map(([h, p]) => (
            <div key={h}>
              <h2 className="text-xl font-bold text-ink-900">{h}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{p}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
