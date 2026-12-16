import React from 'react';
import './Layout.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'universities', label: 'Universities', path: '/universities' },
  { id: 'counselor', label: 'AI Counselor', path: '/counselor' },
  { id: 'applications', label: 'Applications', path: '/applications' },
  { id: 'profile', label: 'Profile', path: '/profile' },
];

export default function Layout({
  activeNav = 'counselor',
  title,
  subtitle,
  onNavigate,
  children,
}) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-logo">✦</div>
            <span>US Match</span>
          </div>
          <nav className="nav-list" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => onNavigate?.(item.path, item.id)}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="premium-card">
          <h4>Go Premium</h4>
          <p>AI Counselor, Compare і детальний аналіз</p>
          <button
            type="button"
            className="premium-btn"
            onClick={() => onNavigate?.('/premium')}
          >
            Upgrade
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="page-header">
          <div>
            <h1 className="page-title">{title}</h1>
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </div>
          <div className="header-actions">
            <button type="button" className="notif-btn" aria-label="Notifications">
              🔔
              <span className="notif-dot" />
            </button>
            <div className="user-avatar">L</div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}