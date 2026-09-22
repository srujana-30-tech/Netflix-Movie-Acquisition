import axios from 'axios';
import {
  Movie,
  LiveRefreshMetrics,
  PredictionResult,
  SimilarMovie,
  SentimentAnalysis,
  ScenarioInput,
  ScenarioOutput,
  ModelInsightsData,
  AnalyzeFormInput,
} from './types';
import {
  MOCK_TRENDING_MOVIES,
  MOCK_LIVE_METRICS,
  MOCK_PREDICTIONS,
  MOCK_SIMILAR_MOVIES,
  MOCK_SENTIMENT,
  MOCK_SCENARIO_CALCULATOR,
  MOCK_MODEL_INSIGHTS,
} from './mockData';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
const FORCE_MOCK = process.env.NEXT_PUBLIC_FORCE_MOCK === 'true';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 4000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface ApiResponse<T> {
  data: T;
  isMock: boolean;
  sourceLabel: string;
  error?: string;
}

export const api = {
  /**
   * Fetch Live Trending Movies
   */
  async getTrendingMovies(): Promise<ApiResponse<Movie[]>> {
    if (FORCE_MOCK) {
      return { data: MOCK_TRENDING_MOVIES, isMock: true, sourceLabel: 'Demo Data' };
    }
    try {
      const res = await apiClient.get<Movie[]>('/live/trending');
      return { data: res.data, isMock: false, sourceLabel: 'Live TMDB API' };
    } catch (err) {
      console.warn('FastAPI /live/trending offline. Falling back to Mock Data.', err);
      return { data: MOCK_TRENDING_MOVIES, isMock: true, sourceLabel: 'Demo Data' };
    }
  },

  /**
   * Search Movies via TMDB / FastAPI
   */
  async searchMovies(query: string): Promise<ApiResponse<Movie[]>> {
    if (!query.trim()) {
      return { data: [], isMock: true, sourceLabel: 'Demo Data' };
    }
    if (FORCE_MOCK) {
      const filtered = MOCK_TRENDING_MOVIES.filter((m) =>
        m.title.toLowerCase().includes(query.toLowerCase())
      );
      return { data: filtered.length ? filtered : MOCK_TRENDING_MOVIES, isMock: true, sourceLabel: 'Demo Data' };
    }
    try {
      const res = await apiClient.get<Movie[]>(`/movies/search`, { params: { query } });
      return { data: res.data, isMock: false, sourceLabel: 'TMDB Data' };
    } catch (err) {
      console.warn(`FastAPI /movies/search offline for "${query}". Falling back to mock matching.`, err);
      const filtered = MOCK_TRENDING_MOVIES.filter((m) =>
        m.title.toLowerCase().includes(query.toLowerCase())
      );
      return {
        data: filtered.length ? filtered : [MOCK_TRENDING_MOVIES[0]],
        isMock: true,
        sourceLabel: 'Demo Data',
      };
    }
  },

  /**
   * Fetch Live Refresh Trailer & Social Metrics
   */
  async getLiveRefresh(queryOrId: string): Promise<ApiResponse<LiveRefreshMetrics>> {
    if (FORCE_MOCK) {
      const mock = MOCK_LIVE_METRICS[queryOrId] || MOCK_LIVE_METRICS.default;
      return { data: { ...mock, movie_id_or_query: queryOrId, as_of: new Date().toISOString() }, isMock: true, sourceLabel: 'Demo Data' };
    }
    try {
      const res = await apiClient.get<LiveRefreshMetrics>(`/live/refresh/${encodeURIComponent(queryOrId)}`);
      return { data: res.data, isMock: false, sourceLabel: 'YouTube Data API' };
    } catch (err) {
      console.warn(`FastAPI /live/refresh/${queryOrId} offline. Falling back to Mock Metrics.`, err);
      const mock = MOCK_LIVE_METRICS[queryOrId] || MOCK_LIVE_METRICS.default;
      return {
        data: { ...mock, movie_id_or_query: queryOrId, as_of: new Date().toISOString() },
        isMock: true,
        sourceLabel: 'Demo Data',
      };
    }
  },

  /**
   * Run Model Prediction (Pre or Post Release)
   */
  async predict(formData: AnalyzeFormInput): Promise<ApiResponse<PredictionResult>> {
    const endpoint = formData.mode === 'post' ? '/predict/post' : '/predict/pre';
    if (FORCE_MOCK) {
      const mockResult: PredictionResult = {
        id: `pred_${Date.now()}`,
        title: formData.title || 'Untitled Project',
        poster_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
        mode: formData.mode,
        audience_interest: formData.mode === 'post' ? Math.min(99, (formData.audience_rating || 85) + 5) : 84,
        commercial_potential: (formData.budget || 50) > 100 ? 'High' : 'Medium',
        streaming_fit: formData.mode === 'post' ? 91 : 82,
        acquisition_risk: (formData.budget || 50) > 120 ? 'Medium' : 'Low',
        positive_factors: [
          `Strong genre affinity for ${formData.genres?.join(', ') || 'Sci-Fi'}`,
          `High trailer momentum (${formData.trailer_views ? (formData.trailer_views / 1e6).toFixed(1) + 'M views' : 'Strong trailer engagement'})`,
          `Proven director track record (${formData.director || 'A-List Lead'})`,
          `Favorable release window alignment (${formData.release_date || 'Q4 2026'})`,
        ],
        risk_factors: [
          formData.budget > 100 ? `High production budget ($${formData.budget}M)` : 'Competitive release frame density',
          'Potential international dubbing overhead',
        ],
        explanation: `CineScope ML model evaluates ${formData.title} with a ${formData.mode === 'post' ? 'Post-Release verified' : 'Pre-Release estimated'} Streaming Fit index of ${formData.mode === 'post' ? '91' : '82'}/100 based on title metrics, director track record, and social velocity parameters.`,
        as_of: new Date().toISOString(),
        history: [
          { stage: 'Pre-Release', audience_interest: 82, commercial_potential_num: 78, streaming_fit: 80, timestamp: '2026-03-01' },
          { stage: 'Post-Release', audience_interest: 91, commercial_potential_num: 92, streaming_fit: 91, timestamp: new Date().toISOString().split('T')[0] }
        ],
        is_mock: true,
      };
      return { data: mockResult, isMock: true, sourceLabel: 'Model Estimate (Demo)' };
    }
    try {
      const res = await apiClient.post<PredictionResult>(endpoint, formData);
      return { data: res.data, isMock: false, sourceLabel: 'Model Estimate' };
    } catch (err) {
      console.warn(`FastAPI ${endpoint} offline. Falling back to Mock Prediction.`, err);
      const mockResult: PredictionResult = MOCK_PREDICTIONS.m1;
      return {
        data: {
          ...mockResult,
          title: formData.title || mockResult.title,
          mode: formData.mode,
        },
        isMock: true,
        sourceLabel: 'Model Estimate (Demo)',
      };
    }
  },

  /**
   * Fetch Prediction Details by ID
   */
  async getPredictionById(id: string): Promise<ApiResponse<PredictionResult>> {
    if (FORCE_MOCK || MOCK_PREDICTIONS[id]) {
      const item = MOCK_PREDICTIONS[id] || MOCK_PREDICTIONS.m1;
      return { data: item, isMock: true, sourceLabel: 'Model Estimate (Demo)' };
    }
    try {
      const res = await apiClient.get<PredictionResult>(`/movies/${id}/prediction`);
      return { data: res.data, isMock: false, sourceLabel: 'Model Estimate' };
    } catch (err) {
      console.warn(`FastAPI /movies/${id}/prediction offline. Returning fallback.`, err);
      return { data: MOCK_PREDICTIONS.m1, isMock: true, sourceLabel: 'Model Estimate (Demo)' };
    }
  },

  /**
   * Fetch Similar Movies
   */
  async getSimilarMovies(id: string): Promise<ApiResponse<SimilarMovie[]>> {
    if (FORCE_MOCK || MOCK_SIMILAR_MOVIES[id]) {
      const list = MOCK_SIMILAR_MOVIES[id] || MOCK_SIMILAR_MOVIES.m1;
      return { data: list, isMock: true, sourceLabel: 'Demo Data' };
    }
    try {
      const res = await apiClient.get<SimilarMovie[]>(`/similar/${id}`);
      return { data: res.data, isMock: false, sourceLabel: 'Live TMDB API' };
    } catch (err) {
      console.warn(`FastAPI /similar/${id} offline. Returning Mock Similar Movies.`, err);
      return { data: MOCK_SIMILAR_MOVIES.m1, isMock: true, sourceLabel: 'Demo Data' };
    }
  },

  /**
   * Fetch Sentiment Analysis
   */
  async getSentiment(id: string): Promise<ApiResponse<SentimentAnalysis>> {
    if (FORCE_MOCK || MOCK_SENTIMENT[id]) {
      const sentiment = MOCK_SENTIMENT[id] || MOCK_SENTIMENT.m1;
      return { data: sentiment, isMock: true, sourceLabel: 'Demo Data' };
    }
    try {
      const res = await apiClient.get<SentimentAnalysis>(`/sentiment/${id}`);
      return { data: res.data, isMock: false, sourceLabel: 'Live Sentiment Pipeline' };
    } catch (err) {
      console.warn(`FastAPI /sentiment/${id} offline. Returning Mock Sentiment.`, err);
      return { data: MOCK_SENTIMENT.m1, isMock: true, sourceLabel: 'Demo Data' };
    }
  },

  /**
   * Run Interactive Scenario Simulation
   */
  async calculateScenario(input: ScenarioInput): Promise<ApiResponse<ScenarioOutput>> {
    if (FORCE_MOCK) {
      const calc = MOCK_SCENARIO_CALCULATOR(input);
      return { data: calc, isMock: true, sourceLabel: 'Simulated Model' };
    }
    try {
      const res = await apiClient.post<ScenarioOutput>('/scenario', input);
      return { data: res.data, isMock: false, sourceLabel: 'CineScope Model' };
    } catch (err) {
      console.warn('FastAPI /scenario offline. Calculating local scenario.', err);
      const calc = MOCK_SCENARIO_CALCULATOR(input);
      return { data: calc, isMock: true, sourceLabel: 'Simulated Model' };
    }
  },

  /**
   * Fetch Model Insights & Explainability Data
   */
  async getModelInsights(): Promise<ApiResponse<ModelInsightsData>> {
    if (FORCE_MOCK) {
      return { data: MOCK_MODEL_INSIGHTS, isMock: true, sourceLabel: 'Demo Model Analytics' };
    }
    try {
      const res = await apiClient.get<ModelInsightsData>('/insights');
      return { data: res.data, isMock: false, sourceLabel: 'FastAPI ML Model' };
    } catch (err) {
      console.warn('FastAPI /insights offline. Returning Mock Model Insights.', err);
      return { data: MOCK_MODEL_INSIGHTS, isMock: true, sourceLabel: 'Demo Model Analytics' };
    }
  },
};
