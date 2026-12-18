import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import './UniversitiesPage.css';

const FILTERS = ['All', 'Intl. Relations', 'Financial aid', 'Medium size', 'Near big city'];

const UNIVERSITIES_DATA = [
  {
    id: 'lakeview',
    letter: 'L',
    color: '#2563eb',
    name: 'Lakeview University',
    location: 'Chicago, IL',
    chance: 'Target',
    match: 91,
    acceptance: '38%',
    tuition: '$52k',
    aid: 'Strong',
    tags: ['All', 'Intl. Relations', 'Financial aid', 'Medium size', 'Near big city'],
    breakdown: [
      { label: 'Major fit', value: 96 },
      { label: 'GPA and SAT', value: 88 },
      { label: 'Financial aid', value: 92 },
      { label: 'Extracurriculars', value: 84 },
      { label: 'Size and location', value: 90 },
    ],
  },
  {
    id: 'riverton',
    letter: 'R',
    color: '#f97316',
    name: 'Riverton University',
    location: 'Washington, DC',
    chance: 'Target',
    match: 86,
    acceptance: '41%',
    tuition: '$47k',
    aid: 'Good',
    tags: ['All', 'Intl. Relations', 'Near big city'],
    breakdown: [
      { label: 'Major fit', value: 91 },
      { label: 'GPA and SAT', value: 85 },
      { label: 'Financial aid', value: 80 },
      { label: 'Extracurriculars', value: 86 },
      { label: 'Size and location', value: 88 },
    ],
  },
  {
    id: 'harborside',
    letter: 'H',
    color: '#8b5cf6',
    name: 'Harborside College',
    location: 'Boston, MA',
    chance: 'Reach',
    match: 84,
    acceptance: '24%',
    tuition: '$58k',
    aid: 'Strong',
    tags: ['All', 'Financial aid', 'Medium size'],
    breakdown: [
      { label: 'Major fit', value: 89 },
      { label: 'GPA and SAT', value: 78 },
      { label: 'Financial aid', value: 90 },
      { label: 'Extracurriculars', value: 82 },
      { label: 'Size and location', value: 81 },
    ],
  },
];

export default function UniversitiesPage({ onNavigate }) {
  const [query, setQuery] = useState(
    'Medium-sized university near a big city with strong International Relations...'
  );
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedUni, setSelectedUni] = useState(UNIVERSITIES_DATA[0]);
  const [favorites, setFavorites] = useState({});
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);

  // Блокування скролу основного вікна, коли відкрито bottom sheet у портретному режимі
  useEffect(() => {
    const isPortrait = window.innerWidth <= 768;
    if (isMobileSheetOpen && isPortrait) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileSheetOpen]);

  const filteredList = UNIVERSITIES_DATA.filter((uni) => {
    const matchesChip = activeFilter === 'All' || uni.tags.includes(activeFilter);
    return matchesChip;
  });

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectUni = (uni) => {
    setSelectedUni(uni);
    if (window.innerWidth <= 768) {
      setIsMobileSheetOpen(true);
    }
  };

  return (
    <Layout
      activeNav="universities"
      title="Universities"
      subtitle="Пошук, фільтри та AI matching"
      onNavigate={onNavigate}
    >
      <div className="uni-search-bar">
        <span>✦</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Describe your ideal university..."
        />
        <button type="button" className="match-btn">
          Match me
        </button>
      </div>

      <div className="filter-chips" role="group" aria-label="University filters">
        {FILTERS.map((chip) => (
          <button
            key={chip}
            type="button"
            className={`chip-btn ${activeFilter === chip ? 'active' : ''}`}
            onClick={() => setActiveFilter(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="uni-split-layout">
        <div className="uni-list">
          {filteredList.map((uni) => {
            const isSelected = selectedUni?.id === uni.id;
            const isFav = Boolean(favorites[uni.id]);
            return (
              <article
                key={uni.id}
                className={`uni-card ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelectUni(uni)}
              >
                <div className="uni-card-top">
                  <div className="uni-info">
                    <div className="uni-badge-icon" style={{ backgroundColor: uni.color }}>
                      {uni.letter}
                    </div>
                    <div>
                      <h3 className="uni-name">{uni.name}</h3>
                      <p className="uni-location">📍 {uni.location}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`fav-btn ${isFav ? 'is-fav' : ''}`}
                    onClick={(e) => toggleFavorite(e, uni.id)}
                    aria-label={`Save ${uni.name} to favorites`}
                  >
                    {isFav ? '♥' : '♡'}
                  </button>
                </div>

                <div className="uni-card-mid">
                  <span className={`chance-pill ${uni.chance.toLowerCase()}`}>
                    {uni.chance}
                  </span>
                  <div className="match-ring-wrap">
                    <span>Match</span>
                    <div className="match-circle">{uni.match}%</div>
                  </div>
                </div>

                <div className="uni-stats">
                  <div>
                    <div className="stat-label">Acceptance</div>
                    <div className="stat-value">{uni.acceptance}</div>
                  </div>
                  <div>
                    <div className="stat-label">Tuition</div>
                    <div className="stat-value">{uni.tuition}</div>
                  </div>
                  <div>
                    <div className="stat-label">Aid</div>
                    <div className="stat-value">{uni.aid}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Option B Bottom Sheet у портретному режимі / Sticky панель на десктопі */}
        {selectedUni && (
          <>
            {isMobileSheetOpen && (
              <div
                className="sheet-backdrop"
                onClick={() => setIsMobileSheetOpen(false)}
              />
            )}
            <aside
              className="breakdown-card"
              style={{
                display:
                  typeof window !== 'undefined' &&
                  window.innerWidth <= 768 &&
                  !isMobileSheetOpen
                    ? 'none'
                    : 'block',
              }}
            >
              <div className="breakdown-header">
                <div className="breakdown-ring">{selectedUni.match}%</div>
                <div>
                  <h3>Why {selectedUni.match}% match</h3>
                  <p className="uni-location">{selectedUni.name}</p>
                </div>
                <button
                  type="button"
                  className="sheet-close-btn"
                  onClick={() => setIsMobileSheetOpen(false)}
                  aria-label="Close match breakdown"
                >
                  ✕
                </button>
              </div>

              <div className="metric-rows">
                {selectedUni.breakdown.map((item) => (
                  <div key={item.label} className="metric-row">
                    <span>{item.label}</span>
                    <div className="metric-bar-bg">
                      <div
                        className="metric-bar-fill"
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                    <span className="metric-score">{item.value}</span>
                  </div>
                ))}
              </div>

              <button type="button" className="open-uni-btn">
                Open university
              </button>
            </aside>
          </>
        )}
      </div>
    </Layout>
  );
}