import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Brand from '../Brand/Brand';
import DashboardNav from '../DashboardNav/DashboardNav';
import { BellIcon } from '../Icons/Icons';
import { ROUTES } from '../../routes';
import '../../pages/Universities.css';

export default function MatchLayout({ title, subtitle, activeId, children }) {
  const navigate = useNavigate();
  const [notice, setNotice] = useState('');
  function selectPage(id, label) {
    const routes = { home: ROUTES.dashboard, universities: ROUTES.universities, 'ai-counselor': ROUTES.counselor };
    if (routes[id]) navigate(routes[id]);
    else setNotice(`${label} — незабаром`);
  }
  return (
    <div className="universities">
      <aside className="universities__sidebar">
        <Brand />
        <nav aria-label="Main navigation">
          <ul className="universities__nav-list"><DashboardNav activeId={activeId} onSelect={selectPage} /></ul>
        </nav>
        <div className="universities__premium">
          <strong>Go Premium</strong>
          <p>AI Counselor, Compare і детальний аналіз</p>
          <button type="button" onClick={() => setNotice('Premium — незабаром')}>Upgrade</button>
        </div>
      </aside>
      <main className="universities__main">
        <header className="universities__header">
          <div><h1>{title}</h1><p>{subtitle}</p></div>
          <div className="universities__account">
            <button type="button" className="universities__notification" aria-label="Notifications" onClick={() => setNotice('Нових сповіщень немає')}><BellIcon /></button>
            <span className="universities__avatar" aria-label="Profile initial L">L</span>
          </div>
        </header>
        {children}
        {notice && <p className="universities__notice" role="status">{notice}</p>}
      </main>
    </div>
  );
}
