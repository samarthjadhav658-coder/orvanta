import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthProvider } from '@/context/AuthContext';
import AppLayout from '@/layouts/AppLayout';
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';
import ResumeAnalysisPage from '@/pages/ResumeAnalysisPage';
import JobMatchesPage from '@/pages/JobMatchesPage';
import SkillGapPage from '@/pages/SkillGapPage';
import CareerRoadmapPage from '@/pages/CareerRoadmapPage';
import InterviewPrepPage from '@/pages/InterviewPrepPage';
import ApplicationsPage from '@/pages/ApplicationsPage';
import ProfilePage from '@/pages/ProfilePage';
import ProtectedRoute from '@/components/ProtectedRoute';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-base px-4 text-center">
      <p className="font-display text-7xl font-bold text-accent/40">404</p>
      <h1 className="font-display text-2xl font-bold text-ink">This page drifted off the map.</h1>
      <p className="max-w-sm text-sm text-ink-dim">
        The page you&apos;re looking for doesn&apos;t exist. Head back and pick up
        your journey where you left it.
      </p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  );
}


function AppRoutes() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected student workspace */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><DashboardPage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/resume-analysis"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><ResumeAnalysisPage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/job-matches"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><JobMatchesPage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/skill-gap"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><SkillGapPage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/career-roadmap"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><CareerRoadmapPage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/interview-prep"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><InterviewPrepPage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/applications"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><ApplicationsPage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Page><ProfilePage /></Page>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}


export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
