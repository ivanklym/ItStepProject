import React from 'react';
import Brand from '../Brand/Brand';
import DashboardNav from '../DashboardNav/DashboardNav';
import styles from './Sidebar.module.css';

const Sidebar = ({
  onSelect,
  onUpgrade,
  activeId = 'home',
  variant = 'default',
  dense = false,
  className = '',
}) => {
  const rail = variant === 'rail';

  return (
    <aside
      className={`${styles.sidebar} ${rail ? styles.rail : ''} ${
        dense ? styles.dense : ''
      } ${className}`.trim()}
    >
      <Brand compact={rail} markOnly={rail} className={styles.brandSpacing} />

      <nav className={styles.nav} aria-label="Dashboard navigation">
        <ul className={styles.navList}>
          <DashboardNav
            activeId={activeId}
            variant={rail ? 'rail' : 'sidebar'}
            onSelect={onSelect}
          />
        </ul>
      </nav>

      {!rail && (
        <div className={styles.premiumCard}>
          <span className={styles.premiumGlow} aria-hidden="true" />
          <p className={styles.premiumTitle}>Go Premium</p>
          <p className={styles.premiumText}>AI Counselor. Compare і детальний аналіз</p>
          <button type="button" className={styles.upgradeButton} onClick={onUpgrade}>
            Upgrade
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
