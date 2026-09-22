import {
  Movie,
  LiveRefreshMetrics,
  PredictionResult,
  SimilarMovie,
  SentimentAnalysis,
  ScenarioOutput,
  ScenarioInput,
  ModelInsightsData,
} from './types';

export const MOCK_TRENDING_MOVIES: Movie[] = [
  {
    id: 'm1',
    title: 'Cyberpulse 2099',
    poster_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    backdrop_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop',
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    release_date: '2026-11-15',
    rating: 8.6,
    vote_count: 14200,
    runtime: 142,
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Ana de Armas', 'Oscar Isaac'],
    budget: 180,
    overview: 'In a rain-drenched cyberpunk megalopolis, a rogue synthetic intelligence agent uncovers a secret government protocol capable of rebooting human consciousness.',
    language: 'English',
    country: 'USA',
    production_company: 'Neon Horizon Pictures',
    tmdb_id: 101,
  },
  {
    id: 'm2',
    title: 'Shadows of Kyoto',
    poster_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    backdrop_url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600&auto=format&fit=crop',
    genres: ['Drama', 'History', 'Action'],
    release_date: '2026-08-20',
    rating: 8.9,
    vote_count: 9800,
    runtime: 156,
    director: 'Takashi Miike',
    cast: ['Hiroyuki Sanada', 'Tadanobu Asano', 'Rinko Kikuchi'],
    budget: 65,
    overview: 'During the feudal turmoil of 16th century Japan, a disgraced ronin must protect an orphaned heir carrying ancient imperial seal documents.',
    language: 'Japanese',
    country: 'Japan',
    production_company: 'Toho & Co.',
    tmdb_id: 102,
  },
  {
    id: 'm3',
    title: 'Echoes in the Deep',
    poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    backdrop_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop',
    genres: ['Sci-Fi', 'Mystery', 'Horror'],
    release_date: '2026-10-04',
    rating: 7.9,
    vote_count: 6400,
    runtime: 118,
    director: 'Guillermo del Toro',
    cast: ['Lupita Nyong’o', 'Doug Jones', 'Javier Bardem'],
    budget: 85,
    overview: 'A deep-sea research team operating 10,000 meters underwater intercepts alien sub-crustal audio transmissions that slowly induce vivid collective hallucinations.',
    language: 'English',
    country: 'UK / Canada',
    production_company: 'Abyssal Media',
    tmdb_id: 103,
  },
  {
    id: 'm4',
    title: 'The Solstice Protocol',
    poster_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    backdrop_url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop',
    genres: ['Thriller', 'Crime', 'Drama'],
    release_date: '2026-05-12',
    rating: 8.2,
    vote_count: 11200,
    runtime: 128,
    director: 'David Fincher',
    cast: ['Michael Fassbender', 'Florence Pugh', 'Daniel Kaluuya'],
    budget: 95,
    overview: 'A forensic financial analyst stumbles across a shadowy international conglomerate utilizing quantum trading algorithms to destabilize sovereign central banks.',
    language: 'English',
    country: 'USA',
    production_company: 'Apex Noir Studios',
    tmdb_id: 104,
  },
  {
    id: 'm5',
    title: 'Valence',
    poster_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    backdrop_url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600&auto=format&fit=crop',
    genres: ['Sci-Fi', 'Adventure'],
    release_date: '2026-07-02',
    rating: 8.4,
    vote_count: 15300,
    runtime: 160,
    director: 'Christopher Nolan',
    cast: ['John David Washington', 'Elizabeth Debicki', 'Robert Pattinson'],
    budget: 210,
    overview: 'When Earth’s magnetic sphere collapses into localized gravity fractures, a crew of theoretical astrophysicists embarks on a sub-orbital repair mission.',
    language: 'English',
    country: 'USA / UK',
    production_company: 'Syncopy Film',
    tmdb_id: 105,
  }
];

export const MOCK_LIVE_METRICS: Record<string, LiveRefreshMetrics> = {
  default: {
    movie_id_or_query: 'Cyberpulse 2099',
    trailer_views: 14850000,
    search_interest: 88,
    social_mentions: 432000,
    as_of: new Date().toISOString(),
    trailer_title: 'Cyberpulse 2099 — Official Final Trailer [HD]',
    trailer_thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop',
    youtube_video_id: 'dQw4w9WgXcQ',
    source: 'TMDB + YouTube Data API',
    is_demo: true,
  }
};

export const MOCK_PREDICTIONS: Record<string, PredictionResult> = {
  m1: {
    id: 'm1',
    title: 'Cyberpulse 2099',
    poster_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    mode: 'post',
    audience_interest: 92,
    commercial_potential: 'High',
    streaming_fit: 88,
    acquisition_risk: 'Low',
    positive_factors: [
      'Top-tier A-list director track record (Denis Villeneuve)',
      'High viral velocity on trailer release (+14.8M views in 7 days)',
      'Strong Sci-Fi genre synergy with core streaming demographics',
      'Overwhelmingly positive social sentiment (84% positive)',
    ],
    risk_factors: [
      'High production budget ($180M) requires premium licensing tier',
      'Slight runtime length (142 mins) may impact completion rate',
    ],
    explanation: 'CineScope Model calculates a strong overall Streaming Fit index of 88/100. High audience retention drivers coupled with proven director pedigree significantly mitigate licensing cost risks. Estimated top 5% global streaming performer for Sci-Fi thriller categories.',
    history: [
      { stage: 'Pre-Release', audience_interest: 84, commercial_potential_num: 80, streaming_fit: 81, timestamp: '2026-03-15' },
      { stage: 'Post-Release', audience_interest: 92, commercial_potential_num: 94, streaming_fit: 88, timestamp: '2026-09-17' },
    ],
    as_of: '2026-09-17T22:00:00Z',
    is_mock: true,
  },
  m2: {
    id: 'm2',
    title: 'Shadows of Kyoto',
    poster_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    mode: 'pre',
    audience_interest: 86,
    commercial_potential: 'High',
    streaming_fit: 91,
    acquisition_risk: 'Low',
    positive_factors: [
      'High global cross-over appeal for Japanese period action',
      'Modest production cost ($65M) delivers high ROI margin',
      'Extremely high completion rate likelihood based on pacing analysis',
    ],
    risk_factors: [
      'Subtitled release may slightly narrow immediate casual viewing tier',
    ],
    explanation: 'Exceptional streaming value proposition. With a low acquisition barrier relative to critical score momentum, Shadows of Kyoto exhibits strong multi-market engagement indicators across both Asian and Western subscriber segments.',
    history: [
      { stage: 'Pre-Release', audience_interest: 86, commercial_potential_num: 88, streaming_fit: 91, timestamp: '2026-08-10' },
    ],
    as_of: '2026-09-17T22:00:00Z',
    is_mock: true,
  }
};

export const MOCK_SIMILAR_MOVIES: Record<string, SimilarMovie[]> = {
  m1: [
    {
      id: 'sm1',
      title: 'Blade Runner 2049',
      poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
      similarity_score: 94,
      genre: ['Sci-Fi', 'Mystery', 'Drama'],
      rating: 8.0,
      release_year: 2017,
      shared_factors: ['Cyberpunk Aesthetic', 'Neon Visual Style', 'Denis Villeneuve', 'AI Consciousness Motif'],
      overview: 'Young Blade Runner K’s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.'
    },
    {
      id: 'sm2',
      title: 'Ex Machina',
      poster_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
      similarity_score: 89,
      genre: ['Sci-Fi', 'Thriller'],
      rating: 7.7,
      release_year: 2014,
      shared_factors: ['Synthetic Intelligence', 'Psychological Tension', 'Oscar Isaac', 'High Completion Rate'],
      overview: 'A programmer is selected to participate in a ground-breaking experiment in synthetic intelligence.'
    },
    {
      id: 'sm3',
      title: 'Dune: Part Two',
      poster_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
      similarity_score: 85,
      genre: ['Sci-Fi', 'Adventure'],
      rating: 8.6,
      release_year: 2024,
      shared_factors: ['Timothée Chalamet', 'Denis Villeneuve', 'Epic Scale', 'High Search Volume'],
      overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.'
    },
    {
      id: 'sm4',
      title: 'Altered Carbon',
      poster_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop',
      similarity_score: 82,
      genre: ['Sci-Fi', 'Action', 'Mystery'],
      rating: 7.9,
      release_year: 2018,
      shared_factors: ['Body Swapping Tech', 'Neo-Noir Detective', 'Dystopian Cityscape'],
      overview: 'Set in a future where consciousness is digitized and stored, a prisoner returns to life in a new body to solve a mind-bending murder.'
    }
  ]
};

export const MOCK_SENTIMENT: Record<string, SentimentAnalysis> = {
  m1: {
    movie_id: 'm1',
    positive_pct: 78,
    neutral_pct: 14,
    negative_pct: 8,
    total_reviews_analyzed: 4520,
    as_of: new Date().toISOString(),
    aspects: [
      { aspect: 'Visual Effects & Worldbuilding', sentiment: 'positive', score: 96 },
      { aspect: 'Cinematography', sentiment: 'positive', score: 94 },
      { aspect: 'Lead Performances', sentiment: 'positive', score: 88 },
      { aspect: 'Pacing & Runtime', sentiment: 'negative', score: 42 },
      { aspect: 'Musical Score', sentiment: 'positive', score: 90 },
    ],
    examples: [
      {
        text: 'Cyberpulse 2099 is a visual masterpiece. Denis Villeneuve proves once again why he is the master of modern high-concept sci-fi cinema.',
        sentiment: 'positive',
        author: 'Film Inquiry',
        date: '2026-09-15',
        source: 'Rotten Tomatoes Verified Critic'
      },
      {
        text: 'Stunning cinematography and mind-bending worldbuilding. Timothée Chalamet delivers a hauntingly vulnerable performance.',
        sentiment: 'positive',
        author: 'CinemaBlend',
        date: '2026-09-14',
        source: 'Twitter / X Trend Analysis'
      },
      {
        text: 'The visual effects are breathtaking, though the third act feels slightly stretched at 142 minutes.',
        sentiment: 'neutral',
        author: 'Variety Tech',
        date: '2026-09-12',
        source: 'Letterboxd Review'
      },
      {
        text: 'Slightly slow start in the first 20 minutes before the main plot kicks into high gear.',
        sentiment: 'negative',
        author: 'ScreenRant',
        date: '2026-09-10',
        source: 'IMDb User Review'
      }
    ]
  }
};

export const MOCK_SCENARIO_CALCULATOR = (input: ScenarioInput): ScenarioOutput => {
  const roi = ((input.expected_audience_interest * 1.8 + input.search_interest * 0.9 + input.rating * 12) / (input.rights_cost * 1.5)) * 10;
  const netRev = Math.round((input.rights_cost * (roi / 100 + 1.2)) * 10) / 10;
  const breakEven = Math.max(1, Math.round(18 - (roi / 10)));
  
  let risk: 'Low' | 'Medium' | 'High' = 'Medium';
  if (roi > 140 && input.rights_cost < 45) risk = 'Low';
  else if (roi < 90 || input.rights_cost > 75) risk = 'High';

  let rec = 'Recommended Acquisition — Strong expected subscriber retention and positive net valuation margin.';
  if (risk === 'High') rec = 'High Risk Acquisition — Rights valuation exceeds projected 12-month subscriber lifetime value yield.';
  else if (risk === 'Low') rec = 'Optimal Tier-1 Target — Exceptionally favorable risk-to-reward streaming yield.';

  return {
    risk,
    expected_value: Math.round(roi),
    net_revenue_estimate: netRev,
    break_even_months: breakEven,
    recommendation: rec,
  };
};

export const MOCK_MODEL_INSIGHTS: ModelInsightsData = {
  accuracy: 0.912,
  f1_score: 0.895,
  precision: 0.924,
  recall: 0.871,
  roc_auc: 0.948,
  feature_importance: [
    { feature: 'Director Historical Completion ROI', importance: 0.28, category: 'Talent' },
    { feature: '7-Day Trailer Velocity (YouTube)', importance: 0.22, category: 'Audience' },
    { feature: 'Genre Fit Index (Sci-Fi/Action)', importance: 0.18, category: 'Historical' },
    { feature: 'Social Sentiment Index', importance: 0.14, category: 'Audience' },
    { feature: 'Production Budget Ratio', importance: 0.11, category: 'Financial' },
    { feature: 'Star Cast Social Footprint', importance: 0.07, category: 'Talent' },
  ],
  shap_summary: [
    { feature: 'Director Track Record (>= 8.0 avg)', impact: 0.34, direction: 'positive' },
    { feature: 'Trailer Views (> 10M in week 1)', impact: 0.28, direction: 'positive' },
    { feature: 'Social Sentiment (> 75% positive)', impact: 0.21, direction: 'positive' },
    { feature: 'High Acquisition Cost (> $60M)', impact: -0.19, direction: 'negative' },
    { feature: 'Long Runtime (> 150 mins)', impact: -0.08, direction: 'negative' },
  ],
  metrics_table: [
    { metric: 'Model Accuracy', value: '91.2%', benchmark: '84.0%', description: 'Percentage of overall correct acquisition outcome predictions.' },
    { metric: 'Precision (High Performing Acquisitions)', value: '92.4%', benchmark: '81.5%', description: 'Ratio of true lucrative acquisitions among predicted candidates.' },
    { metric: 'Recall (Opportunity Capture)', value: '87.1%', benchmark: '79.0%', description: 'Ratio of profitable titles correctly flagged for acquisition.' },
    { metric: 'F1-Score Balance', value: '89.5%', benchmark: '80.2%', description: 'Harmonic mean of model precision and recall.' },
    { metric: 'ROC-AUC Curve', value: '0.948', benchmark: '0.860%', description: 'Overall classifier discrimination ability between high and low yield titles.' },
  ],
  confusion_matrix: {
    labels: ['Actual Skip', 'Actual Acquire'],
    matrix: [
      [412, 34],  // True Neg, False Pos
      [48, 386]   // False Neg, True Pos
    ]
  }
};
