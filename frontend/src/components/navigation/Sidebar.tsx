
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Target,
  Map,
  MessagesSquare,
  ClipboardList,
  User,
  LogOut,
  X,
} from 'lucide-react';
import Logo from '@/components/common/Logo';
import { useAuth } from '@/context/AuthContext';

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/resume-analysis', label: 'Resume Intelligence', icon: FileText },
  { to: '/job-matches', label: 'Job Matches', icon: Briefcase },
  { to: '/skill-gap', label: 'Skill Gap', icon: Target },
  { to: '/career-roadmap', label: 'Career Roadmap', icon: Map },
  { to: '/interview-prep', label: 'Interview Prep', icon: MessagesSquare },
  { to: '/applications', label: 'Applications', icon: ClipboardList },
  { to: '/profile', label: 'Profile', icon: User },
];

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate('/login', { replace: true });
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-base/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-soft transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Application navigation"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <Link to="/" aria-label="ORVANTA home">
            <Logo />
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-dim hover:bg-raised hover:text-ink lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          className="flex-1 space-y-1 overflow-y-auto p-3"
          aria-label="Application"
        >
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-accent/15 text-accent-soft'
                    : 'text-ink-dim hover:bg-raised hover:text-ink'
                }`
              }
            >
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-line p-3">
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-dim transition-colors hover:bg-raised hover:text-ink"
          >
            <LogOut className="h-[18px] w-[18px]" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
