import React, { useState } from 'react';
import Layout from '../components/Layout';
import './ActivityPage.css';

const DEFAULT_ANALYSIS = {
  categories: ['Leadership', 'Community Service', 'Initiative'],
  overallScore: 82,
  metrics: [
    { label: 'Impact', value: 74 },
    { label: 'Leadership', value: 90 },
    { label: 'Initiative', value: 84 },
    { label: 'Clarity', value: 68 },
  ],
  improvedVersion:
    'Led a 25-member school parliament; organized 4 charity events that raised $3,200 for local shelters.',
};

export default function ActivityPage({ onNavigate }) {
  const [description, setDescription] = useState(
    'I was president of my school parliament and organized charity events.'
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(DEFAULT_ANALYSIS);
  const [copied, setCopied] = useState(false);

  const isInputValid = description.trim().length >= 10;

  const handleAnalyze = async () => {
    if (!isInputValid || isAnalyzing) return;

    setIsAnalyzing(true);
    setCopied(false);

    // Імітація запиту до backend API (замініть на POST /api/activities/analyze)
    setTimeout(() => {
      setAnalysis({
        categories: ['Leadership', 'Community Service', 'Initiative'],
        overallScore: 85,
        metrics: [
          { label: 'Impact', value: 80 },
          { label: 'Leadership', value: 92 },
          { label: 'Initiative', value: 86 },
          { label: 'Clarity', value: 78 },
        ],
        improvedVersion:
          'Led a 25-member school parliament; organized 4 charity events that raised $3,200 for local shelters.',
      });
      setIsAnalyzing(false);
    }, 800);
  };

  const handleCopy = async () => {
    if (!analysis?.improvedVersion) return;
    try {
      await navigator.clipboard.writeText(analysis.improvedVersion);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <Layout
      activeNav="counselor"
      title="Activity analysis"
      subtitle="AI структурує activity для application"
      onNavigate={onNavigate}
    >
      <div className="activity-grid">
        {/* 1. Input card ("Твій опис") */}
        <section className="act-card">
          <h3>Твій опис</h3>
          <textarea
            className="act-textarea"
            placeholder="Describe your activity..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            type="button"
            className="analyze-btn"
            disabled={!isInputValid || isAnalyzing}
            onClick={handleAnalyze}
          >
            <span>✦</span>
            <span>{isAnalyzing ? 'Analyzing...' : 'Analyze'}</span>
          </button>
        </section>

        {/* 2. Result card ("Результат") */}
        <section className="act-card">
          <h3>Результат</h3>
          <div className="result-content">
            <div className="category-tags">
              {analysis.categories.map((cat) => (
                <span key={cat} className="category-tag">
                  {cat}
                </span>
              ))}
            </div>

            <div
              className="overall-pill-bar"
              role="progressbar"
              aria-valuenow={analysis.overallScore}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="overall-pill-fill"
                style={{ width: `${analysis.overallScore}%` }}
              />
              <span className="overall-pill-text">{analysis.overallScore}%</span>
            </div>
          </div>
        </section>

        {/* 3. Activity strength card ("Сила activity") */}
        <section className="act-card">
          <h3>Сила activity</h3>
          <div className="strength-list">
            {analysis.metrics.map((metric) => (
              <div key={metric.label} className="strength-row">
                <span>{metric.label}</span>
                <div className="strength-track">
                  <div
                    className="strength-fill"
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
                <span className="strength-num">{metric.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Improved version card ("Покращена версія") */}
        <section className="improved-card">
          <div>
            <div className="improved-header">
              <h3>Покращена версія</h3>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopy}
                aria-label="Copy improved version"
              >
                {copied ? '✓ Скопійовано' : 'Копіювати'}
              </button>
            </div>
            <p className="improved-text">{analysis.improvedVersion}</p>
          </div>
        </section>
      </div>
    </Layout>
  );
}