export interface Movie {
  id: string;
  title: string;
  poster_url: string;
  backdrop_url: string;
  genres: string[];
  release_date: string;
  rating: number;
  vote_count?: number;
  runtime?: number;
  director?: string;
  cast?: string[];
  budget?: number;
  overview?: string;
  language?: string;
  country?: string;
  production_company?: string;
  tmdb_id?: number;
}

export interface LiveRefreshMetrics {
  movie_id_or_query: string;
  trailer_views: number;
  search_interest: number; // 0-100 index
  social_mentions: number;
  as_of: string; // Timestamp
  trailer_title?: string;
  trailer_thumbnail?: string;
  youtube_video_id?: string;
  source: 'TMDB + YouTube Data API' | 'Demo Data' | 'TMDB';
  is_demo?: boolean;
}

export interface ScoreHistoryPoint {
  stage: 'Pre-Release' | 'Post-Release';
  audience_interest: number;
  commercial_potential_num: number;
  streaming_fit: number;
  timestamp: string;
}

export interface PredictionResult {
  id: string;
  title: string;
  poster_url: string;
  mode: 'pre' | 'post';
  audience_interest: number; // 0-100 gauge
  commercial_potential: 'Low' | 'Medium' | 'High';
  streaming_fit: number; // 0-100 gauge
  acquisition_risk: 'Low' | 'Medium' | 'High';
  positive_factors: string[];
  risk_factors: string[];
  explanation: string;
  history?: ScoreHistoryPoint[];
  as_of: string;
  is_mock?: boolean;
}

export interface SimilarMovie {
  id: string;
  title: string;
  poster_url: string;
  backdrop_url?: string;
  similarity_score: number; // 0-100
  genre: string[];
  rating: number;
  release_year: number;
  shared_factors: string[];
  overview?: string;
}

export interface ReviewSnippet {
  text: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  author: string;
  date: string;
  source: string;
}

export interface AspectSentiment {
  aspect: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  score: number;
}

export interface SentimentAnalysis {
  movie_id: string;
  positive_pct: number;
  neutral_pct: number;
  negative_pct: number;
  examples: ReviewSnippet[];
  aspects?: AspectSentiment[];
  total_reviews_analyzed: number;
  as_of: string;
}

export interface ScenarioInput {
  rights_cost: number; // in $M (e.g. 5 to 100)
  budget: number; // in $M (e.g. 10 to 250)
  expected_audience_interest: number; // 0 to 100
  opening_weekend: number; // in $M
  rating: number; // 1 to 10
  search_interest: number; // 0 to 100
}

export interface ScenarioOutput {
  risk: 'Low' | 'Medium' | 'High';
  expected_value: number; // Estimated ROI % or value multiplier
  net_revenue_estimate: number; // in $M
  break_even_months: number;
  recommendation: string;
}

export interface FeatureImportanceItem {
  feature: string;
  importance: number; // 0-1 scale
  category: 'Audience' | 'Financial' | 'Talent' | 'Historical';
}

export interface ModelMetric {
  metric: string;
  value: string;
  benchmark: string;
  description: string;
}

export interface ModelInsightsData {
  accuracy: number;
  f1_score: number;
  precision: number;
  recall: number;
  roc_auc: number;
  feature_importance: FeatureImportanceItem[];
  shap_summary: { feature: string; impact: number; direction: 'positive' | 'negative' }[];
  metrics_table: ModelMetric[];
  confusion_matrix: {
    labels: [string, string];
    matrix: [[number, number], [number, number]];
  };
}

export interface AnalyzeFormInput {
  title: string;
  genres: string[];
  language: string;
  country: string;
  runtime: number;
  budget: number;
  director: string;
  cast: string;
  production_company: string;
  release_date: string;
  plot: string;
  mode: 'pre' | 'post';
  opening_weekend?: number;
  critic_rating?: number;
  audience_rating?: number;
  review_count?: number;
  trailer_views?: number;
  search_interest?: number;
  social_mentions?: number;
}
