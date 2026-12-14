import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../routes';
import { BellIcon, CheckIcon } from '../components/Icons/Icons';
import Sidebar from '../components/Sidebar/Sidebar';
import styles from './ApplicationDetail.module.css';

const STAGES = [
  { id: 'researching', label: 'Researching', done: true },
  { id: 'preparing', label: 'Preparing — зараз', done: true },
  { id: 'started', label: 'Started' },
  { id: 'submitted', label: 'Submitted' },
  { id: 'decision', label: 'Decision' },
];

const CHECKLIST = [
  { id: 'common-app', label: 'Common App profile', done: true },
  { id: 'scores', label: 'SAT scores sent', done: true },
  { id: 'essay', label: 'Personal essay' },
  { id: 'recommendation', label: 'Recommendation letters' },
];

const ApplicationDetail = () => {
  const navigate = useNavigate();
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(''), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const announce = (message) => setNotice(message);

  const handleNavSelect = (id, label) => {
    if (id === 'applications') return;
    if (id === 'home') {
      navigate(ROUTES.dashboard);
      return;
    }
    announce(`${label} is coming soon`);
  };

  const navProps = {
    activeId: 'applications',
    onSelect: handleNavSelect,
    onUpgrade: () => announce('Premium is coming soon'),
  };

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <Sidebar {...navProps} dense />
        <Sidebar {...navProps} variant="rail" />

        <div className={styles.contentColumn}>
          <main className={styles.main}>
            <header className={styles.topbar}>
              <div>
                <h1 className={styles.title}>Lakeview University</h1>
                <p className={styles.subtitle}>Early Action · November 1</p>
              </div>

              <div className={styles.topActions}>
                <button
                  type="button"
                  className={styles.iconButton}
                  aria-label="Notifications"
                  onClick={() => announce('Notifications are coming soon')}
                >
                  <BellIcon size={18} />
                  <span className={styles.notificationDot} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.avatar}
                  aria-label="Open profile menu"
                  onClick={() => announce('Profile menu is coming soon')}
                >
                  L
                </button>
              </div>
            </header>

            <div className={styles.grid}>
              <section className={styles.card} aria-labelledby="stages-title">
                <h2 id="stages-title" className={styles.cardTitle}>
                  Етапи
                </h2>

                <ol className={styles.stages}>
                  {STAGES.map((stage) => (
                    <li
                      key={stage.id}
                      className={`${styles.stage} ${stage.done ? styles.stageDone : ''}`.trim()}
                    >
                      <span className={styles.marker} aria-hidden="true" />
                      <span className={styles.stageLabel}>{stage.label}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <div className={styles.right}>
                <section className={styles.card} aria-labelledby="checklist-title">
                  <h2 id="checklist-title" className={styles.cardTitle}>
                    Checklist
                  </h2>

                  <ul className={styles.checklist}>
                    {CHECKLIST.map((item) => (
                      <li key={item.id} className={styles.checkItem}>
                        <span
                          className={`${styles.checkMark} ${item.done ? styles.checkDone : ''}`.trim()}
                          aria-hidden="true"
                        >
                          {item.done && <CheckIcon size={11} />}
                        </span>
                        <span className={styles.checkLabel}>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className={styles.deadlineCard} aria-labelledby="deadline-label">
                  <p id="deadline-label" className={styles.deadlineLabel}>
                    By the deadline
                  </p>
                  <p className={styles.deadlineValue}>14 days</p>
                </section>
              </div>
            </div>
          </main>
        </div>
      </div>

      {notice && (
        <div className={styles.toast} role="status">
          {notice}
        </div>
      )}
    </div>
  );
};

export default ApplicationDetail;
