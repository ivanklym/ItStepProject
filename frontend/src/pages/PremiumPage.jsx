import React, { useState } from 'react';
import Layout from '../components/Layout';
import './PremiumPage.css';

const FREE_FEATURES = [
  'Створення профілю',
  'Базовий пошук',
  'Обмежена кількість AI matches',
  'Application tracker',
];

const PRO_FEATURES = [
  'Більше AI matches',
  'AI Counselor',
  'Compare',
  'Детальний аналіз профілю й університетів',
  'Персональний список і розширений tracker',
];

export default function PremiumPage({ onNavigate }) {
  const [isSubscribed, setIsSubscribed] = useState(false);

  return (
    <Layout
      active="profile"
      title="Premium"
      subtitle="Більше матчів і персональний AI-радник"
      onNavigate={onNavigate}
    >
      <div className="plans-grid">
        {/* Free Card */}
        <section className="plan-card free">
          <div>
            <div className="plan-name">Free</div>
            <div className="plan-price">$0</div>
            <ul className="plan-features">
              {FREE_FEATURES.map((feat) => (
                <li key={feat}>
                  <span className="check-dot">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="plan-cta current" disabled={!isSubscribed} onClick={() => setIsSubscribed(false)}>
            {isSubscribed ? 'Перейти на Free' : 'Поточний план'}
          </button>
        </section>

        {/* Premium Card */}
        <section className="plan-card pro">
          <div>
            <span className="best-badge">Best value</span>
            <div className="plan-name">Premium</div>
            <div className="plan-price">
              $9.99 <span>/ місяць</span>
            </div>
            <ul className="plan-features">
              {PRO_FEATURES.map((feat) => (
                <li key={feat}>
                  <span className="check-dot">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="plan-cta upgrade" onClick={() => setIsSubscribed(true)}>
            {isSubscribed ? '✓ Premium активовано' : 'Спробувати Premium'}
          </button>
        </section>
      </div>
    </Layout>
  );
}