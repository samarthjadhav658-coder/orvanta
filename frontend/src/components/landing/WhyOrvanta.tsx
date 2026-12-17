import { Link } from 'react-router-dom';
import { Layers, BarChart3, Route, GraduationCap, ArrowRight } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/common/Reveal';

const values = [
  {
    icon: Layers,
    title: 'One unified career workspace',
    detail: 'Resume, jobs, skills, roadmap and applications live together — no more juggling scattered tools and spreadsheets.',
  },
  {
    icon: BarChart3,
    title: 'Data-informed recommendations',
    detail: 'Every suggestion is grounded in your actual profile and the requirements of the roles you want.',
  },
  {
    icon: Route,
    title: 'Personalized skill development',
    detail: 'Improvement priorities are ranked by impact on your goals, not by generic popularity.',
  },
  {
    icon: GraduationCap,
    title: 'Structured placement preparation',
    detail: 'A clear path from preparation to practice to applications — built for campus placements and beyond.',
  },
];

export default function WhyOrvanta() {
  return (
    <section id="why-orvanta" className="section-pad">
      <div className="container-orvanta">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why ORVANTA"
              title="Your career deserves more than guesswork."
              description="Most students navigate placements on luck and rumours. ORVANTA replaces that with clarity: what you have, what you need, and what to do next."
            />
            <Reveal delay={0.2}>
              <Link to="/register" className="btn-primary mt-8">
                Create your free profile
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-soft/80 p-5 transition-colors duration-300 hover:border-accent/35">
                  <v.icon className="h-6 w-6 text-accent-soft" />
                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-ink">{v.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-dim">{v.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
