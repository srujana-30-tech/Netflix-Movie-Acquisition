'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Search, Play, TrendingUp, ShieldCheck, Film, Star, ArrowRight,
  Activity, PieChart, Sliders, BarChart3, Database, Youtube, RefreshCw, CheckCircle2, AlertTriangle, UserCheck, MessageSquare, ThumbsUp, ThumbsDown, Minus, Cpu, Layers, Table, ChevronDown
} from 'lucide-react';
import { Movie, PredictionResult, SimilarMovie, SentimentAnalysis, ScenarioInput, ScenarioOutput, ModelInsightsData, AnalyzeFormInput, LiveRefreshMetrics } from '@/lib/types';
import { api } from '@/lib/api';
import { MovieRow } from '@/components/MovieRow';
import { Badge } from '@/components/Badge';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import { RadialGauge } from '@/components/RadialGauge';
import { PrePostTimeline } from '@/components/PrePostTimeline';
import { SentimentDonut } from '@/components/SentimentDonut';
import { SliderInput } from '@/components/SliderInput';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const GENRE_OPTIONS = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary',
  'Drama', 'Fantasy', 'History', 'Horror', 'Mystery', 'Romance',
  'Sci-Fi', 'Thriller', 'War', 'Western'
];

export default function UnifiedSinglePageApp() {
  const [activeTab, setActiveTab] = useState<'home' | 'analyze' | 'result' | 'similar' | 'sentiment' | 'scenario' | 'insights'>('home');

  // Home state
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [loadingHome, setLoadingHome] = useState(true);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  // Analyzer state
  const [analyzeForm, setAnalyzeForm] = useState<AnalyzeFormInput>({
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
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isRefreshingLive, setIsRefreshingLive] = useState(false);
  const [liveMetricsBadge, setLiveMetricsBadge] = useState<LiveRefreshMetrics | null>(null);

  // Result state
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  // Similar state
  const [similarList, setSimilarList] = useState<SimilarMovie[]>([]);
  const [expandedSimilarId, setExpandedSimilarId] = useState<string | null>(null);

  // Sentiment state
  const [sentimentData, setSentimentData] = useState<SentimentAnalysis | null>(null);

  // Scenario state
  const [scenarioInputs, setScenarioInputs] = useState<ScenarioInput>({
    rights_cost: 35,
    budget: 85,
    expected_audience_interest: 84,
    opening_weekend: 42,
    rating: 8.2,
    search_interest: 78,
  });
  const [scenarioOutput, setScenarioOutput] = useState<ScenarioOutput | null>(null);

  // Insights state
  const [insightsData, setInsightsData] = useState<ModelInsightsData | null>(null);

  // Initial Data Loading
  useEffect(() => {
    async function initData() {
      setLoadingHome(true);
      const [trendRes, predRes, simRes, sentRes, scnRes, insRes] = await Promise.all([
        api.getTrendingMovies(),
        api.getPredictionById('m1'),
        api.getSimilarMovies('m1'),
        api.getSentiment('m1'),
        api.calculateScenario(scenarioInputs),
        api.getModelInsights(),
      ]);

      setTrendingMovies(trendRes.data);
      setPrediction(predRes.data);
      setSimilarList(simRes.data);
      if (simRes.data.length) setExpandedSimilarId(simRes.data[0].id);
      setSentimentData(sentRes.data);
      setScenarioOutput(scnRes.data);
      setInsightsData(insRes.data);
      setLoadingHome(false);
    }
    initData();
  }, []);

  // Hero Carousel Auto Play
  useEffect(() => {
    if (trendingMovies.length > 1) {
      const timer = setInterval(() => {
        setActiveHeroIndex((prev) => (prev + 1) % trendingMovies.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [trendingMovies]);

  // Handle Scenario Slider Recalculation
  useEffect(() => {
    const handle = setTimeout(async () => {
      const res = await api.calculateScenario(scenarioInputs);
      setScenarioOutput(res.data);
    }, 150);
    return () => clearTimeout(handle);
  }, [scenarioInputs]);

  const activeMovie = trendingMovies[activeHeroIndex] || trendingMovies[0];

  const handleSearchTMDB = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    const res = await api.searchMovies(searchQuery);
    setSearchResults(res.data);
    setIsSearching(false);
  };

  const handleSelectTMDB = (m: Movie) => {
    setAnalyzeForm((prev) => ({
      ...prev,
      title: m.title,
      genres: m.genres || ['Sci-Fi'],
      language: m.language || 'English',
      country: m.country || 'USA',
      runtime: m.runtime || 120,
      budget: m.budget || 75,
      director: m.director || 'A-List Lead',
      cast: m.cast?.join(', ') || 'Lead Cast',
      release_date: m.release_date || '2026-10-15',
      plot: m.overview || '',
    }));
    setSearchResults([]);
  };

  const handlePullLiveData = async () => {
    setIsRefreshingLive(true);
    const res = await api.getLiveRefresh(analyzeForm.title);
    setLiveMetricsBadge(res.data);
    setAnalyzeForm((prev) => ({
      ...prev,
      trailer_views: res.data.trailer_views,
      search_interest: res.data.search_interest,
      social_mentions: res.data.social_mentions,
    }));
    setIsRefreshingLive(false);
  };

  const handleRunPrediction = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.predict(analyzeForm);
    setPrediction(res.data);
    setActiveTab('result');
  };

  const tabs = [
    { id: 'home', label: 'Dashboard', icon: Film },
    { id: 'analyze', label: 'Analyzer', icon: Search },
    { id: 'result', label: 'Prediction', icon: Sparkles },
    { id: 'similar', label: 'Similar Benchmark', icon: Activity },
    { id: 'sentiment', label: 'Sentiment', icon: PieChart },
    { id: 'scenario', label: 'Simulator', icon: Sliders },
    { id: 'insights', label: 'Model Insights', icon: BarChart3 },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* STICKY UNIFIED DASHBOARD TAB BAR */}
      <div className="sticky top-20 z-40 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border/80 py-3 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto scrollbar-none gap-2">
          <div className="flex items-center gap-1 sm:gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-cyan to-blue-500 text-black shadow-cyan-glow scale-105'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2 text-[11px] text-gray-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Unified 1-Link Experience</span>
          </div>
        </div>
      </div>

      {/* TAB 1: HOME DASHBOARD */}
      {activeTab === 'home' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
          {/* Hero Carousel */}
          <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden rounded-3xl mx-4 sm:mx-8 border border-brand-border/60">
            <AnimatePresence mode="wait">
              {activeMovie && (
                <motion.div
                  key={activeMovie.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 z-0"
                >
                  <img
                    src={activeMovie.backdrop_url || activeMovie.poster_url}
                    alt={activeMovie.title}
                    className="w-full h-full object-cover filter brightness-[0.4]"
                  />
                  <div className="absolute inset-0 bg-hero-gradient" />
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 w-full space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-cyan-glow">
                  <Sparkles className="w-3.5 h-3.5" />
                  AI Content Acquisition Platform
                </span>
                <Badge source="TMDB Data" />
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                CineScope — <br />
                <span className="bg-gradient-to-r from-brand-cyan via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Should Netflix Acquire
                </span>{' '}
                This Movie?
              </h1>
              <p className="text-sm sm:text-base text-gray-300 max-w-xl">
                Real-time predictive content acquisition intelligence integrating TMDB metadata, YouTube trailer velocity, and ML streaming fit scores.
              </p>

              {activeMovie && (
                <div className="p-4 rounded-xl bg-brand-panel/80 border border-brand-border max-w-lg space-y-1.5">
                  <div className="flex items-center gap-3 text-xs text-gray-300 font-semibold">
                    <span className="text-white font-bold">{activeMovie.title}</span>
                    <span className="text-amber-400 flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400" /> {activeMovie.rating}</span>
                    <span className="px-2 py-0.5 rounded bg-white/10">{activeMovie.genres[0]}</span>
                  </div>
                  <p className="text-xs text-gray-400 line-clamp-2">{activeMovie.overview}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setActiveTab('analyze')}
                  className="px-7 py-3.5 rounded-xl bg-brand-cyan text-black font-extrabold text-sm shadow-cyan-glow hover:scale-105 transition-all flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Analyze a Movie</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab('result')}
                  className="px-6 py-3.5 rounded-xl bg-brand-panel hover:bg-brand-border border border-brand-border text-white font-bold text-sm transition-all"
                >
                  View Sample Prediction
                </button>
              </div>
            </div>
          </section>

          {/* Stat Strip */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-brand-card/80 border border-brand-border/80 backdrop-blur-md">
              <div className="space-y-1">
                <span className="text-xs text-gray-400 uppercase font-semibold">Analyzed Titles</span>
                <div className="text-2xl font-extrabold text-white">4,850+</div>
                <span className="text-[11px] text-brand-cyan">Global Catalogue</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-gray-400 uppercase font-semibold">Tracked Genres</span>
                <div className="text-2xl font-extrabold text-white">24 Genres</div>
                <span className="text-[11px] text-emerald-400">Action, Sci-Fi, Drama</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-gray-400 uppercase font-semibold">Avg Streaming Fit</span>
                <div className="text-2xl font-extrabold text-white">84.2 / 100</div>
                <span className="text-[11px] text-indigo-400">High Subscriber Yield</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-gray-400 uppercase font-semibold">Live Trending</span>
                <div className="text-2xl font-extrabold text-white flex items-center gap-2">
                  <span>{trendingMovies.length || 5} Titles</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                </div>
                <span className="text-[11px] text-gray-400">Refreshed from TMDB</span>
              </div>
            </div>
          </section>

          {/* Live Trending Row */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <MovieRow
              title="Trending Now (Live TMDB)"
              subtitle="Titles with peak global audience momentum"
              movies={trendingMovies}
              badge={<Badge source="TMDB Data" />}
              onSelectMovie={(m) => {
                setAnalyzeForm((prev) => ({ ...prev, title: m.title }));
                setActiveTab('analyze');
              }}
            />
          </section>
        </motion.div>
      )}

      {/* TAB 2: ANALYZER */}
      {activeTab === 'analyze' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-4 space-y-8">
          <div className="border-b border-brand-border/60 pb-4">
            <h2 className="text-2xl font-extrabold text-white">Acquisition Analyzer Form</h2>
            <p className="text-xs text-gray-400">Auto-fill TMDB data, pull YouTube metrics, and run model predictions.</p>
          </div>

          {/* Search Bar */}
          <div className="p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-200">Search TMDB Catalogue to Auto-Fill</label>
              <Badge source="TMDB API" />
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearchTMDB()}
                placeholder="Search movie title (e.g. Cyberpulse 2099, Dune)..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSearchTMDB}
                disabled={isSearching}
                className="px-6 py-2.5 rounded-xl bg-brand-cyan text-black font-bold text-sm shadow-cyan-glow"
              >
                {isSearching ? 'Searching...' : 'Search'}
              </button>
            </div>

            {searchResults.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {searchResults.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => handleSelectTMDB(m)}
                    className="p-3 rounded-xl bg-brand-panel hover:bg-brand-border border border-brand-border/60 cursor-pointer flex items-center gap-3"
                  >
                    <img src={m.poster_url} alt={m.title} className="w-10 h-14 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-white text-xs truncate">{m.title}</h4>
                      <p className="text-[11px] text-gray-400">{m.release_date?.substring(0, 4)} • Rating: {m.rating}</p>
                    </div>
                    <span className="text-xs text-brand-cyan font-bold">Select</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleRunPrediction} className="space-y-6">
            {/* Mode & Live Pull */}
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-white text-sm">Mode & Live Metrics Pull</h3>
                <p className="text-xs text-gray-400">Pre-Release estimated vs Post-Release verified performance</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAnalyzeForm((prev) => ({ ...prev, mode: prev.mode === 'pre' ? 'post' : 'pre' }))}
                  className="px-4 py-2 rounded-xl bg-brand-panel border border-brand-border text-brand-cyan text-xs font-bold"
                >
                  Mode: {analyzeForm.mode === 'pre' ? 'Pre-Release' : 'Post-Release'}
                </button>
                <button
                  type="button"
                  onClick={handlePullLiveData}
                  disabled={isRefreshingLive}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-indigo-glow"
                >
                  <Youtube className="w-3.5 h-3.5 text-rose-400" />
                  <span>Pull Live Metrics</span>
                </button>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-300">Title</label>
                <input
                  type="text"
                  required
                  value={analyzeForm.title}
                  onChange={(e) => setAnalyzeForm((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-300">Director</label>
                <input
                  type="text"
                  value={analyzeForm.director}
                  onChange={(e) => setAnalyzeForm((prev) => ({ ...prev, director: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-300">Budget ($M)</label>
                <input
                  type="number"
                  value={analyzeForm.budget}
                  onChange={(e) => setAnalyzeForm((prev) => ({ ...prev, budget: Number(e.target.value) }))}
                  className="w-full px-3.5 py-2 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
                />
              </div>
              <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                <label className="text-xs font-semibold text-gray-300">Cast</label>
                <input
                  type="text"
                  value={analyzeForm.cast}
                  onChange={(e) => setAnalyzeForm((prev) => ({ ...prev, cast: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-blue-500 text-black font-extrabold text-base shadow-cyan-glow"
            >
              Run CineScope Model Prediction
            </button>
          </form>
        </motion.div>
      )}

      {/* TAB 3: PREDICTION RESULTS */}
      {activeTab === 'result' && prediction && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Model estimate for demonstration purposes only — not an actual Netflix acquisition decision or affiliated with Netflix.</span>
          </div>

          <div className="p-6 rounded-2xl bg-brand-card border border-brand-border flex items-center justify-between">
            <div>
              <span className="text-xs text-brand-cyan font-bold uppercase">{prediction.mode === 'post' ? 'Post-Release Verified' : 'Pre-Release Analysis'}</span>
              <h2 className="text-3xl font-black text-white">{prediction.title}</h2>
            </div>
            <Badge source="Model Estimate" />
          </div>

          {/* 4 Score Gauges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <RadialGauge score={prediction.audience_interest} title="Audience Interest Index" colorType="cyan" />
            <RadialGauge badgeValue={prediction.commercial_potential} title="Commercial Potential" colorType="emerald" />
            <RadialGauge score={prediction.streaming_fit} title="Streaming Fit Score" colorType="indigo" />
            <RadialGauge badgeValue={prediction.acquisition_risk} title="Acquisition Risk Level" colorType={prediction.acquisition_risk === 'Low' ? 'emerald' : 'crimson'} />
          </div>

          {/* Signals */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border space-y-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Positive Signals</span>
              </h3>
              <ul className="space-y-2 text-xs text-emerald-200">
                {prediction.positive_factors.map((f, i) => (
                  <li key={i} className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20">{f}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border space-y-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>Risk & Cost Factors</span>
              </h3>
              <ul className="space-y-2 text-xs text-rose-200">
                {prediction.risk_factors.map((f, i) => (
                  <li key={i} className="p-2.5 rounded-lg bg-rose-950/30 border border-rose-500/20">{f}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Explanation */}
          <div className="p-6 rounded-2xl bg-brand-panel border border-brand-border space-y-2">
            <h3 className="font-bold text-white text-base">Executive Summary</h3>
            <p className="text-sm text-gray-300 leading-relaxed">{prediction.explanation}</p>
          </div>

          {/* Pre vs Post Timeline */}
          {prediction.history && <PrePostTimeline history={prediction.history} />}
        </motion.div>
      )}

      {/* TAB 4: SIMILAR MOVIES BENCHMARK */}
      {activeTab === 'similar' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="border-b border-brand-border/60 pb-4">
            <h2 className="text-2xl font-extrabold text-white">Similar Content Benchmark Engine</h2>
            <p className="text-xs text-gray-400">Identifies benchmark titles based on genre synergy, plot keywords, and cast overlap.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {similarList.map((movie) => {
              const isExpanded = expandedSimilarId === movie.id;
              return (
                <div key={movie.id} className="p-5 rounded-2xl bg-brand-card border border-brand-border space-y-4">
                  <div
                    onClick={() => setExpandedSimilarId(isExpanded ? null : movie.id)}
                    className="cursor-pointer flex items-center gap-4"
                  >
                    <img src={movie.poster_url} alt={movie.title} className="w-16 h-24 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-white text-base truncate">{movie.title}</h3>
                        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-xs font-bold">{movie.similarity_score}% Match</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{movie.release_year} • Rating: {movie.rating}</p>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="pt-3 border-t border-brand-border text-xs space-y-2">
                      <span className="font-bold text-brand-cyan">Shared Matching Signals:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {movie.shared_factors.map((f, i) => (
                          <span key={i} className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">{f}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* TAB 5: SENTIMENT ANALYSIS */}
      {activeTab === 'sentiment' && sentimentData && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="border-b border-brand-border/60 pb-4">
            <h2 className="text-2xl font-extrabold text-white">Audience Sentiment Analytics</h2>
            <p className="text-xs text-gray-400">NLP sentiment extraction across social media, critic reviews, and discussion threads.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-card border border-brand-border text-center">
              <h3 className="font-bold text-white text-sm mb-2">Overall Sentiment Distribution</h3>
              <SentimentDonut positivePct={sentimentData.positive_pct} neutralPct={sentimentData.neutral_pct} negativePct={sentimentData.negative_pct} />
            </div>

            <div className="lg:col-span-7 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
              <h3 className="font-bold text-white text-sm">Aspect-Level Sentiment Breakdown</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {sentimentData.aspects?.map((aspect, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-brand-panel border border-brand-border flex items-center justify-between">
                    <span className="font-semibold text-white">{aspect.aspect}</span>
                    <span className="capitalize font-bold text-brand-cyan">{aspect.sentiment} ({aspect.score}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 6: SCENARIO SIMULATOR */}
      {activeTab === 'scenario' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Model assumption & scenario math, not an actual Netflix acquisition threshold.</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
              <h3 className="font-bold text-white text-base">Simulation Sliders</h3>
              <SliderInput label="Rights Cost" prefix="$" unit="M" min={5} max={150} value={scenarioInputs.rights_cost} onChange={(v) => setScenarioInputs((p) => ({ ...p, rights_cost: v }))} />
              <SliderInput label="Budget" prefix="$" unit="M" min={10} max={250} value={scenarioInputs.budget} onChange={(v) => setScenarioInputs((p) => ({ ...p, budget: v }))} />
              <SliderInput label="Expected Audience Interest" unit="/100" min={10} max={100} value={scenarioInputs.expected_audience_interest} onChange={(v) => setScenarioInputs((p) => ({ ...p, expected_audience_interest: v }))} />
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-card border border-brand-border space-y-4">
              <h3 className="font-bold text-white text-base">Simulated Financial Output</h3>
              {scenarioOutput && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-brand-panel border border-brand-border text-center">
                    <span className="text-xs text-gray-400 uppercase">Risk Tier</span>
                    <div className="text-2xl font-black text-brand-cyan">{scenarioOutput.risk}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3 bg-brand-panel rounded-xl"><span className="text-xs text-gray-400">ROI</span><div className="text-xl font-bold text-emerald-400">{scenarioOutput.expected_value}%</div></div>
                    <div className="p-3 bg-brand-panel rounded-xl"><span className="text-xs text-gray-400">Net Revenue</span><div className="text-xl font-bold text-cyan-400">${scenarioOutput.net_revenue_estimate}M</div></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 7: MODEL INSIGHTS */}
      {activeTab === 'insights' && insightsData && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="border-b border-brand-border/60 pb-4">
            <h2 className="text-2xl font-extrabold text-white">Model Insights & Explainability Dashboard</h2>
            <p className="text-xs text-gray-400">SHAP summary values, feature importance weights, and confusion matrix.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs">
            <div className="p-4 rounded-xl bg-brand-card border border-brand-border"><span className="text-gray-400">Accuracy</span><div className="text-xl font-black text-brand-cyan">{(insightsData.accuracy * 100).toFixed(1)}%</div></div>
            <div className="p-4 rounded-xl bg-brand-card border border-brand-border"><span className="text-gray-400">F1-Score</span><div className="text-xl font-black text-emerald-400">{(insightsData.f1_score * 100).toFixed(1)}%</div></div>
            <div className="p-4 rounded-xl bg-brand-card border border-brand-border"><span className="text-gray-400">Precision</span><div className="text-xl font-black text-indigo-400">{(insightsData.precision * 100).toFixed(1)}%</div></div>
            <div className="p-4 rounded-xl bg-brand-card border border-brand-border"><span className="text-gray-400">Recall</span><div className="text-xl font-black text-amber-400">{(insightsData.recall * 100).toFixed(1)}%</div></div>
            <div className="p-4 rounded-xl bg-brand-card border border-brand-border col-span-2 sm:col-span-1"><span className="text-gray-400">ROC-AUC</span><div className="text-xl font-black text-rose-400">{insightsData.roc_auc}</div></div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
