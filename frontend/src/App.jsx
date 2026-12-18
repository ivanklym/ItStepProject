import React from 'react';
import { Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { ROUTES } from './routes';
import Header from './Header/Header';
import SignUp from './SignUp/SignUp';
import SignIn from './SignIn/SignIn';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Universities from './pages/Universities';
import Compare from './pages/Compare';
import UniversitiesPage from './pages/UniversitiesPage';
import CounselorPage from './pages/CounselorPage';
import ActivityPage from './pages/ActivityPage';
import ProfilePage from './pages/ProfilePage';
import PremiumPage from './pages/PremiumPage';

function OnboardingPage() {
  const navigate = useNavigate();
  return <Onboarding onComplete={() => navigate(ROUTES.dashboard)} />;
}

function WithNavigate({ Component }) {
  const navigate = useNavigate();
  return <Component onNavigate={(path) => navigate(path)} />;
}

function HomePage() {
  return (
    <div>
      <Header />
      <div style={{ padding: 32 }}>
        <h1>ItStepProject 🚀</h1>
        <p>
          <Link to={ROUTES.signUp}>SignUp</Link> ·{' '}
          <Link to={ROUTES.signIn}>SignIn</Link> ·{' '}
          <Link to={ROUTES.onboarding}>Onboarding</Link> ·{' '}
          <Link to={ROUTES.dashboard}>Dashboard</Link> ·{' '}
          <Link to={ROUTES.universities}>Universities</Link> ·{' '}
          <Link to={ROUTES.compare}>Compare</Link> ·{' '}
          <Link to="/universities-page">Universities Page</Link> ·{' '}
          <Link to="/counselor">AI Counselor</Link> ·{' '}
          <Link to="/activity-analysis">Activity Analysis</Link> ·{' '}
          <Link to="/profile">Profile</Link> ·{' '}
          <Link to="/premium">Premium</Link>
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path={ROUTES.signUp} element={<SignUp />} />
      <Route path={ROUTES.signIn} element={<SignIn />} />
      <Route path={ROUTES.onboarding} element={<OnboardingPage />} />
      <Route path={ROUTES.dashboard} element={<Dashboard />} />
      <Route path={ROUTES.universities} element={<Universities />} />
      <Route path={ROUTES.compare} element={<Compare />} />
      <Route path="/universities-page" element={<WithNavigate Component={UniversitiesPage} />} />
      <Route path="/counselor" element={<WithNavigate Component={CounselorPage} />} />
      <Route path="/activity-analysis" element={<WithNavigate Component={ActivityPage} />} />
      <Route path="/profile" element={<WithNavigate Component={ProfilePage} />} />
      <Route path="/premium" element={<WithNavigate Component={PremiumPage} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}