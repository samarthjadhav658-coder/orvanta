import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '@/components/common/Logo';

const links = [
  { label: 'Platform', to: '/#platform' },
  { label: 'For Students', to: '/#how-it-works' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Resources', to: '/#why-orvanta' },
];

export default function MarketingNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleNav(to: string) {
    setOpen(false);
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (window.location.pathname !== '/') {
        window.location.href = `/#${id}`;
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-base/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-orvanta flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <Link to="/" aria-label="ORVANTA home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Marketing">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => handleNav(l.to)}
              className="text-sm font-semibold text-ink-dim transition-colors hover:text-ink"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/login" className="btn-ghost">Sign In</Link>
          <Link to="/register" className="btn-primary">
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-ink-dim hover:bg-raised hover:text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-line bg-base/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="container-orvanta flex flex-col gap-1 py-4" aria-label="Mobile">
              {links.map((l) => (
                <button
                  key={l.label}
                  onClick={() => handleNav(l.to)}
                  className="rounded-lg px-3 py-2.5 text-left text-[15px] font-semibold text-ink-dim hover:bg-raised hover:text-ink"
                >
                  {l.label}
                </button>
              ))}
              <div className="mt-3 flex gap-3 border-t border-line pt-4">
                <Link to="/login" className="btn-secondary flex-1" onClick={() => setOpen(false)}>
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary flex-1" onClick={() => setOpen(false)}>
                  Get Started
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export { links as marketingLinks };
