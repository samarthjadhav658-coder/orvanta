import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

export default function FinalCta() {
  return (
    <section className="section-pad">
      <div className="container-orvanta">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-soft px-6 py-16 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-0 h-72 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[110px]" />
              <div className="absolute bottom-[-30%] left-1/4 h-64 w-96 rounded-full bg-cyan-brand/15 blur-[100px]" />
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, rgba(165,174,196,0.14) 1px, transparent 0)',
                  backgroundSize: '28px 28px',
                  maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)',
                }}
              />
            </div>

            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl">
                Your ambition deserves a strategy.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
                Start building a clearer path towards your professional future.
              </p>
              <Link to="/register" className="btn-primary mt-9 px-7 py-3 text-[15px]">
                Start Your Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
