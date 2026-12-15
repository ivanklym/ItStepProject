import React, { useState } from 'react';
import UniversitiesPage from './pages/UniversitiesPage';
import CounselorPage from './pages/CounselorPage';
import ActivityPage from './pages/ActivityPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(
    window.location.pathname || '/counselor'
  );

  const handleNavigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentRoute(path);
  };

  if (currentRoute === '/universities') {
    return <UniversitiesPage onNavigate={handleNavigate} />;
  }

  if (currentRoute === '/activity-analysis') {
    return <ActivityPage onNavigate={handleNavigate} />;
  }

  return <CounselorPage onNavigate={handleNavigate} />;
}