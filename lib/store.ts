import { create } from 'zustand';
import { Movie, PredictionResult, AnalyzeFormInput, LiveRefreshMetrics } from './types';
import { MOCK_TRENDING_MOVIES, MOCK_PREDICTIONS } from './mockData';

interface AppState {
  activeMovie: Movie;
  activePrediction: PredictionResult | null;
  liveMetrics: LiveRefreshMetrics | null;
  analyzeForm: AnalyzeFormInput;
  setActiveMovie: (movie: Movie) => void;
  setActivePrediction: (prediction: PredictionResult) => void;
  setLiveMetrics: (metrics: LiveRefreshMetrics) => void;
  updateAnalyzeForm: (partial: Partial<AnalyzeFormInput>) => void;
  resetAnalyzeForm: () => void;
}

const initialFormState: AnalyzeFormInput = {
  title: 'Cyberpulse 2099',
  genres: ['Sci-Fi', 'Action', 'Thriller'],
  language: 'English',
  country: 'USA',
  runtime: 142,
  budget: 180,
  director: 'Denis Villeneuve',
  cast: 'Timothée Chalamet, Ana de Armas, Oscar Isaac',
  production_company: 'Neon Horizon Pictures',
  release_date: '2026-11-15',
  plot: 'In a rain-drenched cyberpunk megalopolis, a rogue synthetic intelligence agent uncovers a secret government protocol capable of rebooting human consciousness.',
  mode: 'post',
  opening_weekend: 68.5,
  critic_rating: 8.8,
  audience_rating: 9.1,
  review_count: 4520,
  trailer_views: 14850000,
  search_interest: 88,
  social_mentions: 432000,
};

export const useAppStore = create<AppState>((set) => ({
  activeMovie: MOCK_TRENDING_MOVIES[0],
  activePrediction: MOCK_PREDICTIONS.m1,
  liveMetrics: null,
  analyzeForm: initialFormState,
  setActiveMovie: (movie) => set({ activeMovie: movie }),
  setActivePrediction: (prediction) => set({ activePrediction: prediction }),
  setLiveMetrics: (metrics) => set({ liveMetrics: metrics }),
  updateAnalyzeForm: (partial) =>
    set((state) => ({
      analyzeForm: { ...state.analyzeForm, ...partial },
    })),
  resetAnalyzeForm: () => set({ analyzeForm: initialFormState }),
}));
