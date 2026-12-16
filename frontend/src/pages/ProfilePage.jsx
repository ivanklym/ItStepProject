import React, { useState } from 'react';
import Layout from '../components/Layout';
import './ProfilePage.css';

const STATS = [
  { label: 'GPA', value: '3.8' },
  { label: 'SAT', value: '1450' },
  { label: 'DET', value: '130' },
  { label: 'Major', value: 'Intl. Relations' },
];

const INITIAL_ACTIVITIES = [
  { id: 1, title: 'School parliament president', category: 'Leadership', duration: '3 years' },
  { id: 2, title: 'Charity events organizer', category: 'Community Service', duration: '120 hours' },
];

export default function ProfilePage({ onNavigate }) {
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);

  const handleAddActivity = () => {
    const title = window.prompt('Назва активності:');
    if (!title?.trim()) return;
    setActivities((prev) => [
      ...prev,
      { id: Date.now(), title: title.trim(), category: 'Initiative', duration: '1 year' },
    ]);
  };

  return (
    <Layout
      active="profile"
      title="Profile"
      subtitle="Твої дані та налаштування"
      onNavigate={onNavigate}
    >
      <section className="profile-hero">
        <div className="profile-user">
          <div className="profile-avatar-lg">L</div>
          <div>
            <h2>Leo</h2>
            <p>leo@example.com · Free plan</p>
          </div>
        </div>
        <div className="completion-ring" aria-label="Profile completion 82%">
          82%
        </div>
      </section>

      <section className="metrics-grid">
        {STATS.map((item) => (
          <div key={item.label} className="metric-box">
            <small>{item.label}</small>
            <strong>{item.value}</strong>
          </div>
        ))}
      </section>

      <section>
        <div className="activities-header">
          <h3>Activities</h3>
          <button type="button" className="add-act-btn" onClick={handleAddActivity}>
            + Add
          </button>
        </div>

        <div className="activities-cards">
          {activities.map((act) => (
            <article key={act.id} className="act-item-card">
              <h4>{act.title}</h4>
              <div className="act-badges">
                <span className="badge-blue">{act.category}</span>
                <span className="badge-gray">{act.duration}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}