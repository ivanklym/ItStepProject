import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../routes';
import { BellIcon, SparkleIcon } from '../components/Icons/Icons';
import Brand from '../components/Brand/Brand';
import Sidebar from '../components/Sidebar/Sidebar';
import DashboardNav from '../components/DashboardNav/DashboardNav';
import { analyzeActivity, MAX_LENGTH } from '../services/activityAnalysis';
import styles from './ActivityAnalysis.module.css';

const PLACEHOLDER = 'I was president of my school parliament and organized charity events.';

// Sidebar ids → app routes. Ids without a route show a "coming soon" toast.
const NAV_ROUTES = {
  home: ROUTES.dashboard,
  universities: ROUTES.universities,
  'ai-counselor': ROUTES.activityAnalysis,
};

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="9" y="9" width="11" height="11" rx="2.2" />
    <path d="M5 15V6.2A2.2 2.2 0 0 1 7.2 4H15" />
  </svg>
);

const Bar = ({ value, label, thick = false }) => (
  <div
    className={`${styles.bar} ${thick ? styles.barThick : ''}`.trim()}
    role="progressbar"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={value}
  >
    <span className={styles.barFill} style={{ '--value': `${value}%` }} />
  </div>
);

const Skeleton = ({ lines = 3 }) => (
  <div className={styles.skeleton} aria-hidden="true">
    {Array.from({ length: lines }, (_, index) => <span key={index} />)}
  </div>
);

const ActivityAnalysis = ({ analyze = analyzeActivity }) => {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState('');
  const requestId = useRef(0);

  useEffect(() => () => { requestId.current += 1; }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(''), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const loading = status === 'loading';
  const canAnalyze = text.trim().length > 0 && !loading;

  const runAnalysis = async () => {
    if (!text.trim()) return;
    const id = ++requestId.current;
    setStatus('loading');
    setError('');
    setCopied(false);
    try {
      const response = await analyze(text);
      if (id !== requestId.current) return;
      setResult(response);
      setStatus('success');
    } catch (err) {
      if (id !== requestId.current) return;
      setError(err?.message || 'Something went wrong');
      setStatus('error');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (canAnalyze) runAnalysis();
  };

  const handleNavSelect = (id, label) => {
    const target = NAV_ROUTES[id];
    if (target) navigate(target);
    else setNotice(`${label} is coming soon`);
  };

  const copyImproved = async () => {
    try {
      await navigator.clipboard.writeText(result.improved);
      setCopied(true);
    } catch {
      setNotice('Could not copy — select the text and copy it manually');
    }
  };

  const premium = () => setNotice('Premium is coming soon');
  const showResult = status === 'success' && result;

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <Sidebar activeId="ai-counselor" onSelect={handleNavSelect} onUpgrade={premium} />

        <aside className={styles.rail}>
          <Brand compact className={styles.railBrand} />
          <nav aria-label="Compact navigation">
            <ul className={styles.railList}>
              <DashboardNav activeId="ai-counselor" iconSize={20} onSelect={handleNavSelect} />
            </ul>
          </nav>
          <button type="button" className={styles.railPremium} onClick={premium} aria-label="Go Premium">
            <SparkleIcon size={20} />
          </button>
        </aside>

        <main className={styles.main}>
          <header className={styles.topbar}>
            <div>
              <h1 className={styles.title}>Activity analysis</h1>
              <p className={styles.subtitle}>AI structures your activity for the application</p>
            </div>
            <div className={styles.topActions}>
              <button
                type="button"
                className={styles.iconButton}
                aria-label="Notifications"
                onClick={() => setNotice('Notifications are coming soon')}
              >
                <BellIcon size={19} />
              </button>
              <button
                type="button"
                className={styles.avatar}
                aria-label="Open profile menu"
                onClick={() => setNotice('Profile menu is coming soon')}
              >
                L
              </button>
            </div>
          </header>

          <div className={styles.grid}>
            {/* Your description */}
            <form className={styles.card} onSubmit={handleSubmit}>
              <h2 className={styles.cardTitle}>
                <label htmlFor="activity-text">Your description</label>
              </h2>
              <textarea
                id="activity-text"
                className={styles.textarea}
                value={text}
                maxLength={MAX_LENGTH}
                placeholder={PLACEHOLDER}
                onChange={(event) => setText(event.target.value)}
                aria-describedby="activity-counter"
              />
              <div className={styles.formFooter}>
                <span id="activity-counter" className={styles.counter}>
                  {text.length}/{MAX_LENGTH}
                </span>
                <button type="submit" className={styles.analyzeButton} disabled={!canAnalyze} aria-busy={loading}>
                  {loading ? <span className={styles.spinner} aria-hidden="true" /> : <SparkleIcon size={18} />}
                  {loading ? 'Analyzing…' : 'Analyze'}
                </button>
              </div>
            </form>

            {/* Result */}
            <section className={styles.card} aria-labelledby="result-title" aria-busy={loading}>
              <h2 id="result-title" className={styles.cardTitle}>Result</h2>
              {status === 'idle' && (
                <p className={styles.empty}>Describe an activity and press Analyze to see its score and tags.</p>
              )}
              {loading && <Skeleton lines={3} />}
              {status === 'error' && (
                <div className={styles.error} role="alert">
                  <p>Could not analyze the activity: {error}</p>
                  <button type="button" className={styles.retryButton} onClick={runAnalysis}>Try again</button>
                </div>
              )}
              {showResult && (
                <>
                  <div className={styles.scoreRow}>
                    <Bar value={result.score} label="Overall score" thick />
                    <strong className={styles.scoreValue}>{result.score}%</strong>
                  </div>
                  {result.tags.length > 0 && (
                    <ul className={styles.tags} aria-label="Tags">
                      {result.tags.map((tag) => <li key={tag} className={styles.tag}>{tag}</li>)}
                    </ul>
                  )}
                </>
              )}
            </section>

            {/* Activity strength */}
            <section className={styles.card} aria-labelledby="strength-title" aria-busy={loading}>
              <h2 id="strength-title" className={styles.cardTitle}>Activity strength</h2>
              {status === 'idle' && <p className={styles.empty}>Impact, leadership, initiative and clarity will appear here.</p>}
              {status === 'error' && <p className={styles.empty}>No data yet.</p>}
              {loading && <Skeleton lines={4} />}
              {showResult && (
                <ul className={styles.criteria}>
                  {result.criteria.map(({ id, label, value }) => (
                    <li key={id} className={styles.criterion}>
                      <span className={styles.criterionLabel}>{label}</span>
                      <Bar value={value} label={label} />
                      <span className={styles.criterionValue}>{value}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Improved version */}
            <section className={`${styles.card} ${styles.improvedCard}`} aria-labelledby="improved-title" aria-busy={loading}>
              <div className={styles.improvedHeader}>
                <h2 id="improved-title" className={styles.cardTitle}>Improved version</h2>
                {showResult && (
                  <button type="button" className={styles.copyButton} onClick={copyImproved}>
                    <CopyIcon />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                )}
              </div>
              {(status === 'idle' || status === 'error') && (
                <p className={styles.improvedEmpty}>An application-ready version of your text will appear here.</p>
              )}
              {loading && <Skeleton lines={3} />}
              {showResult && (
                <>
                  <p className={styles.improvedText}>{result.improved}</p>
                  {result.tip && <p className={styles.tip}>{result.tip}</p>}
                </>
              )}
            </section>
          </div>
        </main>
      </div>

      <div className={styles.toast} role="status" hidden={!notice}>
        {notice}
      </div>
    </div>
  );
};

export default ActivityAnalysis;
