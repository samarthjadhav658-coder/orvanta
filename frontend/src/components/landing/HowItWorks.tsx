import { UserPlus, ScanSearch, Briefcase, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, SectionHeading } from '@/components/common/Reveal';

const steps = [
  {
    num: '01',
    icon: UserPlus,
    title: 'Build Your Profile',
    description: 'Add education, skills, experience and resume — the foundation for everything ORVANTA does.',
  },
  {
    num: '02',
    icon: ScanSearch,
    title: 'Discover Your Potential',
    description: 'Understand your strengths and skill gaps with a clear, honest picture of where you stand.',
  },
  {
    num: '03',
    icon: Briefcase,
    title: 'Explore Opportunities',
    description: 'Find relevant jobs and understand exactly how your profile aligns with their requirements.',
  },
  {
    num: '04',
    icon: TrendingUp,
    title: 'Move Forward',
    description: 'Follow your roadmap, practise interviews and track every application through to the offer.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad relative overflow-hidden bg-soft/50">
      <div className="container-orvanta">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <>
              From where you are to where
              <br className="hidden sm:block" /> you want to be — in four steps.
            </>
          }
          description="ORVANTA turns the placement journey into a guided path instead of a maze of advice and guesswork."
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block"
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.1}>
                <div className="relative">
                  <div className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/30 bg-base shadow-[0_0_24px_-6px_rgba(130,107,255,0.5)]">
                    <step.icon className="h-6 w-6 text-accent-soft" />
                    <span className="absolute -right-2 -top-2 rounded-full bg-accent px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex justify-center">
            <Link to="/register" className="btn-primary">
              Start with step one
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
