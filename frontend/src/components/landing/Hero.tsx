import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import HeroDashboard from '@/components/landing/HeroDashboard';
import { Reveal } from '@/components/common/Reveal';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 lg:pt-36">
      {/* background atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent/12 blur-[140px]" />
        <div className="absolute right-[-10%] top-[30%] h-[400px] w-[500px] rounded-full bg-cyan-brand/10 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(126,143,189,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(126,143,189,0.07) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
          }}
        />
      </div>

      <div className="container-orvanta relative grid items-center gap-14 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Career Intelligence, Reimagined
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
              Your future isn&apos;t a guessing game.
              <span className="mt-2 block bg-gradient-to-r from-accent-soft via-accent to-cyan-brand bg-clip-text text-transparent">
                Make your next move intelligent.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
              Understand your skills. Discover relevant opportunities. Build a clear
              path towards your career goals — with AI that turns uncertainty into
              a plan.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="btn-primary px-6 py-3 text-[15px]">
                Build My Career Profile
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/dashboard" className="btn-secondary px-6 py-3 text-[15px]">
                Explore the Platform
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <p className="mt-6 text-xs text-ink-faint">
              Free to start · Built for students and early-career professionals
            </p>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:pl-4"
        >
          <HeroDashboard />
        </motion.div>
      </div>
    </section>
  );
}
