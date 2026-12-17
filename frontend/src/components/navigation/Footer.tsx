import { Link } from 'react-router-dom';
import Logo from '@/components/common/Logo';

const columns = [
  {
    heading: 'Platform',
    links: [
      { label: 'Resume Intelligence', to: '/resume-analysis' },
      { label: 'Job Matching', to: '/job-matches' },
      { label: 'Skill Gap Analysis', to: '/skill-gap' },
      { label: 'Career Roadmap', to: '/career-roadmap' },
    ],
  },
  {
    heading: 'Product',
    links: [
      { label: 'Interview Prep', to: '/interview-prep' },
      { label: 'Application Tracker', to: '/applications' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Student Profile', to: '/profile' },
    ],
  },
  {
    heading: 'About',
    links: [
      { label: 'How It Works', to: '/#how-it-works' },
      { label: 'Why ORVANTA', to: '/#why-orvanta' },
      { label: 'Contact', to: '/#why-orvanta' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-soft/60">
      <div className="container-orvanta py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-dim">
              Navigate your future. ORVANTA helps students and early-career
              professionals build a clear, intelligent path from skills to careers.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-ink-faint">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm font-medium text-ink-dim transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-faint">
            © {new Date().getFullYear()} ORVANTA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/" className="text-xs font-medium text-ink-faint transition-colors hover:text-ink-dim">
              Privacy Policy
            </Link>
            <Link to="/" className="text-xs font-medium text-ink-faint transition-colors hover:text-ink-dim">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
