import { useState } from 'react';
import { MessagesSquare, Send, Sparkles, RotateCcw } from 'lucide-react';
import { PageHeader, DemoBanner } from '@/components/dashboard/PageShell';
import { Progress } from '@/components/common/Progress';
import { interviewCategories, practiceQuestions, DEMO_NOTICE } from '@/data/demo';

const feedbackDimensions = [
  { name: 'Clarity', value: 78 },
  { name: 'Structure (STAR)', value: 64 },
  { name: 'Technical depth', value: 52 },
  { name: 'Confidence', value: 71 },
];

export default function InterviewPrepPage() {
  const [activeCategory, setActiveCategory] = useState(interviewCategories[0].id);
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  const category = interviewCategories.find((c) => c.id === activeCategory)!;
  const questions = practiceQuestions[category.id as keyof typeof practiceQuestions];
  const question = questions[questionIndex % questions.length];

  function reset() {
    setAnswer('');
    setSubmitted(false);
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Interview Preparation"
        description="Practise role-relevant questions and get structured feedback before the real conversation."
      />

      <DemoBanner note={DEMO_NOTICE} />

      {/* Categories */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-ink-faint">Interview Categories</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {interviewCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveCategory(c.id);
                setQuestionIndex(0);
                reset();
              }}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                activeCategory === c.id
                  ? 'border-accent/50 bg-accent/10'
                  : 'border-line bg-soft/80 hover:border-accent/30'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <MessagesSquare className={`h-5 w-5 ${activeCategory === c.id ? 'text-accent-soft' : 'text-ink-faint'}`} />
                <span className="font-mono text-[11px] text-ink-faint">{c.questions} Qs</span>
              </div>
              <h3 className="mt-2.5 text-sm font-bold text-ink">{c.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-dim">{c.description}</p>
              <div className="mt-3 flex items-center gap-2.5">
                <Progress
                  value={c.readiness}
                  height="h-1"
                  className="bg-base/70"
                  barClassName={c.readiness >= 70 ? 'bg-success' : 'bg-accent'}
                />
                <span className="shrink-0 font-mono text-[10px] text-ink-faint">{c.readiness}%</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Mock interview */}
      <section className="card-raised p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">Mock Interview</h2>
            <p className="text-xs text-ink-faint">{category.name} · Question {(questionIndex % questions.length) + 1} of {questions.length}</p>
          </div>
          <button
            onClick={() => {
              setQuestionIndex((i) => i + 1);
              reset();
            }}
            className="btn-secondary"
          >
            <RotateCcw className="h-4 w-4" />
            New question
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-accent/25 bg-accent/5 p-5">
          <p className="flex items-start gap-2.5 text-[15px] font-semibold leading-relaxed text-ink">
            <Sparkles className="mt-1 h-4.5 w-4.5 shrink-0 text-accent-soft" />
            {question}
          </p>
        </div>

        <div className="mt-5">
          <label htmlFor="answer" className="label">Your Answer</label>
          <textarea
            id="answer"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              setSubmitted(false);
            }}
            rows={5}
            placeholder="Structure your answer — situation, approach, reasoning, outcome…"
            className="input resize-y"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[11px] text-ink-faint">
              {answer.trim().length} characters {answer.trim().length < 40 && answer.trim().length > 0 ? '· aim for more detail' : ''}
            </span>
            <button
              onClick={() => answer.trim().length >= 40 && setSubmitted(true)}
              disabled={answer.trim().length < 40}
              className="btn-primary"
            >
              <Send className="h-4 w-4" />
              Get Feedback
            </button>
          </div>
          {answer.trim().length > 0 && answer.trim().length < 40 && (
            <p className="mt-2 text-xs text-ink-faint">
              Write at least 40 characters to receive structured feedback.
            </p>
          )}
        </div>

        {submitted && (
          <div className="mt-6 rounded-2xl border border-line bg-base/60 p-5">
            <h3 className="text-sm font-bold text-ink">Prototype Feedback</h3>
            <p className="mt-1.5 text-xs text-ink-faint">
              AI-scored feedback arrives once the backend interview module is connected —
              the breakdown below is illustrative.
            </p>
            <div className="mt-4 space-y-3">
              {feedbackDimensions.map((d) => (
                <div key={d.name} className="flex items-center gap-3">
                  <span className="w-32 shrink-0 text-xs font-bold text-ink-dim">{d.name}</span>
                  <Progress
                    value={d.value}
                    height="h-1.5"
                    className="bg-base"
                    barClassName={d.value >= 70 ? 'bg-success' : d.value >= 55 ? 'bg-accent' : 'bg-warn'}
                  />
                  <span className="w-9 text-right font-mono text-[11px] text-ink-faint">{d.value}%</span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-accent/25 bg-accent/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-soft">
                Improvement focus
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-dim">
                Add a concrete outcome to your closing. Strong answers end with the
                result — what changed, by how much, or what you learned.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
