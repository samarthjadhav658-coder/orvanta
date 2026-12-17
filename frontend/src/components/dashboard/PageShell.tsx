import type { ReactNode } from 'react';
import { Info } from 'lucide-react';

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-dim">{description}</p>
      </div>
      {actions && <div className="flex shrink-0 gap-3">{actions}</div>}
    </div>
  );
}

export function DemoBanner({ note }: { note?: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-cyan-brand/25 bg-cyan-brand/10 px-4 py-3">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" />
      <p className="text-[13px] font-medium leading-relaxed text-cyan-brand">
        {note ?? 'Demonstration data — this module is not yet connected to the backend.'}
      </p>
    </div>
  );
}
