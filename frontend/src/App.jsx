import React, { useState } from 'react';
import Header from './Header/Header';
import SignUp from './SignUp/SignUp';
import UniversitiesPage from './pages/UniversitiesPage';
import CounselorPage from './pages/CounselorPage';
import ActivityPage from './pages/ActivityPage';
import ProfilePage from './pages/ProfilePage';
import PremiumPage from './pages/PremiumPage';

export default function App() {
  const [route, setRoute] = useState(window.location.pathname || '/');

  const go = (path) => {
    window.history.pushState({}, '', path);
    setRoute(path);
  };

  if (route === '/universities') return <UniversitiesPage onNavigate={go} />;
  if (route === '/counselor') return <CounselorPage onNavigate={go} />;
  if (route === '/activity-analysis') return <ActivityPage onNavigate={go} />;
  if (route === '/profile') return <ProfilePage onNavigate={go} />;
  if (route === '/premium') return <PremiumPage onNavigate={go} />;
  if (route === '/signup') return <SignUp />;

  return (
    <div>
      <Header />
      <div style={{ padding: 32 }}>
        <h1>ItStepProject 🚀</h1>
        <p>
          <a href="/signup" onClick={(e) => { e.preventDefault(); go('/signup'); }}>SignUp</a> ·{' '}
          <a href="/universities" onClick={(e) => { e.preventDefault(); go('/universities'); }}>Universities</a> ·{' '}
          <a href="/counselor" onClick={(e) => { e.preventDefault(); go('/counselor'); }}>AI Counselor</a> ·{' '}
          <a href="/activity-analysis" onClick={(e) => { e.preventDefault(); go('/activity-analysis'); }}>Activity Analysis</a> ·{' '}
          <a href="/profile" onClick={(e) => { e.preventDefault(); go('/profile'); }}>Profile</a> ·{' '}
          <a href="/premium" onClick={(e) => { e.preventDefault(); go('/premium'); }}>Premium</a>
        </p>
      </div>
    </div>
  );
}