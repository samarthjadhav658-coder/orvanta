import { useRef, useState } from 'react';
import {
  UploadCloud,
  FileText,
  CircleCheck,
  CircleAlert,
  Circle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PageHeader, DemoBanner } from '@/components/dashboard/PageShell';
import { Progress } from '@/components/common/Progress';
import { resumeInsights, DEMO_NOTICE } from '@/data/demo';

export default function ResumeAnalysisPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);
  const [dragOver, setDragOver] = useState(false);

  function handleFile(file: File) {
    const ok = ['application/pdf', 'application/msword', 'text/plain'].includes(file.type) ||
      /\.(pdf|docx?|txt)$/i.test(file.name);
    if (!ok) {
      setFileName(null);
      setAnalyzed(false);
      alert('Please upload a PDF, DOC, DOCX or TXT file.');
      return;
    }
    setFileName(file.name);
    setAnalyzing(true);
    setAnalyzed(false);
    // Frontend prototype: analysis is simulated until the backend endpoint exists.
    window.setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 1600);
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Resume Intelligence"
        description="Understand how your resume reads to recruiters — strengths, weaknesses and the skills it surfaces."
      />

      <DemoBanner note={DEMO_NOTICE} />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        {/* Upload column */}
        <div className="space-y-6">
          <section
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFile(file);
            }}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
              dragOver ? 'border-accent bg-accent/10' : 'border-line-strong bg-soft/60'
            }`}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15">
              <UploadCloud className="h-6 w-6 text-accent-soft" />
            </div>
            <p className="mt-4 text-sm font-bold text-ink">Upload your resume</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-dim">
              PDF, DOC, DOCX or TXT — up to 5 MB
            </p>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
            <button onClick={() => inputRef.current?.click()} className="btn-secondary mt-5">
              Choose file
            </button>
          </section>

          {fileName && (
            <section className="card-raised p-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15">
                  <FileText className="h-5 w-5 text-accent-soft" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink">{fileName}</p>
                  {analyzing ? (
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-cyan-brand">
                      <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-cyan-brand" />
                      Analyzing resume…
                    </p>
                  ) : (
                    <p className="mt-0.5 text-xs text-success">Analysis complete</p>
                  )}
                </div>
                <button
                  onClick={() => {
                    setFileName(null);
                    setAnalyzed(false);
                  }}
                  className="rounded-lg p-2 text-ink-faint transition-colors hover:bg-hover hover:text-danger"
                  aria-label="Remove resume"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </section>
          )}

          <section className="card-raised p-5">
            <h2 className="text-sm font-bold text-ink">What we analyze</h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-dim">
              <li className="flex items-start gap-2">
                <CircleCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                Structure, clarity and readability
              </li>
              <li className="flex items-start gap-2">
                <CircleCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                Skills and keyword coverage
              </li>
              <li className="flex items-start gap-2">
                <CircleCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                Strength of impact statements
              </li>
            </ul>
          </section>
        </div>

        {/* Analysis column */}
        <div className="space-y-6">
          {analyzing ? (
            <div className="card-raised flex h-64 flex-col items-center justify-center gap-4">
              <Sparkles className="h-8 w-8 animate-pulse-soft text-accent" />
              <p className="text-sm font-semibold text-ink-dim">Running resume analysis…</p>
            </div>
          ) : analyzed ? (
            <>
              <section className="card-raised p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink">Analysis Overview</h2>
                    <p className="mt-1 text-xs text-ink-faint">
                      {resumeInsights.fileName} · {resumeInsights.analyzedAt}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-4xl font-bold text-accent-soft">
                      {resumeInsights.overallScore}
                      <span className="text-base text-ink-faint">/100</span>
                    </p>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                      Overall score
                    </p>
                  </div>
                </div>
                <Progress value={resumeInsights.overallScore} className="mt-4 bg-base/70" height="h-2.5" />
              </section>

              <section className="card-raised p-5">
                <h2 className="font-display text-lg font-bold text-ink">Extracted Skills</h2>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {resumeInsights.extractedSkills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-accent/25 bg-accent/10 px-3 py-1.5 text-xs font-bold text-accent-soft"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>

              <div className="grid gap-6 md:grid-cols-2">
                <section className="card-raised p-5">
                  <h2 className="font-display text-lg font-bold text-ink">Strengths</h2>
                  <ul className="mt-4 space-y-4">
                    {resumeInsights.strengths.map((s) => (
                      <li key={s.title} className="flex gap-3">
                        <CircleCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-success" />
                        <div>
                          <p className="text-sm font-bold text-ink">{s.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-dim">{s.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="card-raised p-5">
                  <h2 className="font-display text-lg font-bold text-ink">Improvement Areas</h2>
                  <ul className="mt-4 space-y-4">
                    {resumeInsights.improvements.map((s) => (
                      <li key={s.title} className="flex gap-3">
                        <CircleAlert className="mt-0.5 h-4.5 w-4.5 shrink-0 text-warn" />
                        <div>
                          <p className="text-sm font-bold text-ink">{s.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-dim">{s.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </>
          ) : (
            <div className="card-raised flex h-64 flex-col items-center justify-center gap-3 text-center">
              <Circle className="h-8 w-8 text-line-strong" />
              <p className="max-w-xs text-sm text-ink-dim">
                Upload a resume to see your analysis here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
