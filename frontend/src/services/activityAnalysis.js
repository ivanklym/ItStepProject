// Activity analysis service.
// There is no AI endpoint on the backend yet, so this runs a local heuristic
// with a short delay. Keep the response shape when switching to the real API:
// { score, tags: string[], criteria: [{ id, label, value }], improved, tip }

const TAG_KEYWORDS = {
  Leadership: ['president', 'captain', 'led', 'lead', 'leader', 'head', 'chair', 'founder', 'founded', 'managed', 'coordinat'],
  'Community Service': ['charity', 'volunteer', 'community', 'donat', 'fundrais', 'shelter', 'nonprofit', 'non-profit', 'helped'],
  Initiative: ['organized', 'organised', 'founded', 'started', 'created', 'launched', 'initiated', 'built', 'established'],
  Awards: ['award', 'won', 'winner', 'prize', 'medal', 'olympiad', 'finalist', 'champion', 'place'],
  Research: ['research', 'study', 'experiment', 'paper', 'published', 'lab', 'analysis'],
  Teamwork: ['team', 'together', 'collaborat', 'members', 'club', 'committee', 'parliament'],
  Arts: ['music', 'art', 'theater', 'theatre', 'dance', 'paint', 'design', 'film'],
  Sports: ['sport', 'football', 'basketball', 'swim', 'athlet', 'tournament', 'coach'],
};

const VERB_UPGRADES = [
  [/\bI was (the )?president of\b/gi, 'As President of'],
  [/\bwas (a )?member of\b/gi, 'actively contributed to'],
  [/\bhelped (to )?/gi, 'contributed to '],
  [/\bdid\b/gi, 'carried out'],
  [/\bmade\b/gi, 'created'],
  [/\bgot\b/gi, 'earned'],
];

const MAX_LENGTH = 600;

const clamp = (value) => Math.max(0, Math.min(100, Math.round(value)));
const countHits = (text, words) => words.filter((word) => text.includes(word)).length;

export function analyzeText(input) {
  const text = input.trim();
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  const hasNumbers = /\d/.test(text);

  const tags = Object.entries(TAG_KEYWORDS)
    .map(([tag, keywords]) => [tag, countHits(lower, keywords)])
    .filter(([, hits]) => hits > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([tag]) => tag);

  const leadershipHits = countHits(lower, TAG_KEYWORDS.Leadership);
  const initiativeHits = countHits(lower, TAG_KEYWORDS.Initiative);
  const impactHits = countHits(lower, [...TAG_KEYWORDS['Community Service'], ...TAG_KEYWORDS.Awards]);

  const criteria = [
    { id: 'impact', label: 'Impact', value: clamp(45 + impactHits * 15 + (hasNumbers ? 20 : 0) + Math.min(words, 40) / 4) },
    { id: 'leadership', label: 'Leadership', value: clamp(40 + leadershipHits * 25 + Math.min(words, 30) / 3) },
    { id: 'initiative', label: 'Initiative', value: clamp(45 + initiativeHits * 20 + Math.min(words, 30) / 3) },
    { id: 'clarity', label: 'Clarity', value: clamp(words < 6 ? 40 : 70 + Math.min(words, 60) / 3 - (words > 120 ? 15 : 0)) },
  ];

  const score = clamp(criteria.reduce((sum, { value }) => sum + value, 0) / criteria.length);

  const tip = hasNumbers
    ? ''
    : 'Add numbers: how many people took part, how many events you ran and what changed as a result.';

  return { score, tags, criteria, improved: improveText(text), tip };
}

function improveText(text) {
  let improved = text.replace(/\s+/g, ' ');
  for (const [pattern, replacement] of VERB_UPGRADES) improved = improved.replace(pattern, replacement);
  improved = improved.charAt(0).toUpperCase() + improved.slice(1);
  improved = improved.replace(/As President of ([^,.]+?) and /i, 'As President of $1, I ');
  if (!/[.!?]$/.test(improved)) improved += '.';
  return improved;
}

export function analyzeActivity(text, { delay = 900 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!text.trim()) reject(new Error('Опис порожній'));
      else resolve(analyzeText(text));
    }, delay);
  });
}

export { MAX_LENGTH };
