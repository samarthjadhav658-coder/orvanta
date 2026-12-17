import { useState } from 'react';
import { Plus, X, Briefcase, MapPin } from 'lucide-react';
import { PageHeader, DemoBanner } from '@/components/dashboard/PageShell';
import { applications as seedApps, DEMO_NOTICE, type Application } from '@/data/demo';

const columns: { key: Application['status']; label: string; accent: string }[] = [
  { key: 'applied', label: 'Applied', accent: 'bg-ink-dim' },
  { key: 'shortlisted', label: 'Shortlisted', accent: 'bg-cyan-brand' },
  { key: 'interview', label: 'Interview', accent: 'bg-accent' },
  { key: 'offered', label: 'Offered', accent: 'bg-success' },
  { key: 'rejected', label: 'Rejected', accent: 'bg-danger' },
];

export default function ApplicationsPage() {
  const [apps, setApps] = useState<Application[]>(seedApps);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ jobTitle: '', company: '' });

  function addApplication() {
    if (!form.jobTitle.trim() || !form.company.trim()) return;
    setApps((prev) => [
      {
        id: `local-${Date.now()}`,
        jobTitle: form.jobTitle.trim(),
        company: form.company.trim(),
        status: 'applied',
        appliedOn: 'Today',
        updatedOn: 'just now',
      },
      ...prev,
    ]);
    setForm({ jobTitle: '', company: '' });
    setAdding(false);
  }

  function move(id: string, status: Application['status']) {
    setApps((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, updatedOn: 'just now' } : a))
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Application Tracker"
        description="Every application in one place — move cards as you progress from applied to offer."
        actions={
          <button onClick={() => setAdding(true)} className="btn-primary">
            <Plus className="h-4 w-4" />
            Add Application
          </button>
        }
      />

      <DemoBanner
        note="Applications you add here are stored locally in this session — backend sync for this module is coming soon."
      />

      {/* Add form */}
      {adding && (
        <section className="card-raised p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-ink">New Application</h2>
            <button
              onClick={() => setAdding(false)}
              className="rounded-lg p-1.5 text-ink-faint hover:bg-hover hover:text-ink"
              aria-label="Close form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_1fr_auto]">
            <input
              value={form.jobTitle}
              onChange={(e) => setForm((f) => ({ ...f, jobTitle: e.target.value }))}
              placeholder="Job title"
              className="input"
              aria-label="Job title"
            />
            <input
              value={form.company}
              onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              placeholder="Company"
              className="input"
              aria-label="Company"
            />
            <button onClick={addApplication} className="btn-primary">
              Add
            </button>
          </div>
        </section>
      )}

      {/* Board */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {columns.map((col) => {
          const items = apps.filter((a) => a.status === col.key);
          return (
            <section key={col.key} className="flex flex-col rounded-2xl border border-line bg-soft/60">
              <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
                <span className={`h-2 w-2 rounded-full ${col.accent}`} />
                <h2 className="text-xs font-bold uppercase tracking-wider text-ink-dim">
                  {col.label}
                </h2>
                <span className="ml-auto rounded-md bg-raised px-2 py-0.5 font-mono text-[11px] text-ink-faint">
                  {items.length}
                </span>
              </div>
              <div className="flex-1 space-y-2.5 p-3">
                {items.length === 0 && (
                  <p className="px-1 py-6 text-center text-xs text-ink-faint">Nothing here yet</p>
                )}
                {items.map((a) => (
                  <article key={a.id} className="rounded-xl border border-line bg-raised p-3.5">
                    <h3 className="text-[13px] font-bold leading-snug text-ink">{a.jobTitle}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-ink-dim">
                      <Briefcase className="h-3 w-3" /> {a.company}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-ink-faint">
                      <MapPin className="h-3 w-3" /> Applied {a.appliedOn}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {columns
                        .filter((c) => c.key !== a.status)
                        .map((c) => (
                          <button
                            key={c.key}
                            onClick={() => move(a.id, c.key)}
                            className="rounded-md border border-line bg-base/60 px-1.5 py-0.5 text-[10px] font-bold text-ink-faint transition-colors hover:border-accent/40 hover:text-accent-soft"
                          >
                            {c.label}
                          </button>
                        ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
