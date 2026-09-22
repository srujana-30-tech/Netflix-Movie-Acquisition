'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, RefreshCw, Sparkles, Film, CheckCircle2, AlertCircle, ArrowRight, Database, Youtube } from 'lucide-react';
import { api } from '@/lib/api';
import { Movie, AnalyzeFormInput, LiveRefreshMetrics } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { Badge } from '@/components/Badge';
import { SkeletonLoader } from '@/components/SkeletonLoader';

const GENRE_OPTIONS = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary',
  'Drama', 'Fantasy', 'History', 'Horror', 'Mystery', 'Romance',
  'Sci-Fi', 'Thriller', 'War', 'Western'
];

function AnalyzeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTitleParam = searchParams?.get('title') || '';

  const { analyzeForm, updateAnalyzeForm, setActivePrediction, setLiveMetrics } = useAppStore();

  const [searchQuery, setSearchQuery] = useState(initialTitleParam);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchSource, setSearchSource] = useState('');
  
  const [isRefreshingLive, setIsRefreshingLive] = useState(false);
  const [liveBadge, setLiveBadge] = useState<LiveRefreshMetrics | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto search if query param provided
  useEffect(() => {
    if (initialTitleParam) {
      handleSearch(initialTitleParam);
    }
  }, [initialTitleParam]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    setIsSearching(true);
    setErrorMsg('');
    try {
      const res = await api.searchMovies(query);
      setSearchResults(res.data);
      setSearchSource(res.sourceLabel);
    } catch (err) {
      setErrorMsg('Failed to search TMDB movies.');
    } finally {
      setIsSearching(false);
    }
  };

  const selectTMDBMovie = (movie: Movie) => {
    updateAnalyzeForm({
      title: movie.title,
      genres: movie.genres?.length ? movie.genres : ['Sci-Fi', 'Action'],
      language: movie.language || 'English',
      country: movie.country || 'USA',
      runtime: movie.runtime || 120,
      budget: movie.budget || 75,
      director: movie.director || 'A-List Director',
      cast: movie.cast?.join(', ') || 'Lead Cast',
      production_company: movie.production_company || 'Major Studio',
      release_date: movie.release_date || '2026-10-15',
      plot: movie.overview || '',
    });
    setSearchResults([]);
  };

  const handlePullLiveData = async () => {
    setIsRefreshingLive(true);
    setErrorMsg('');
    try {
      const res = await api.getLiveRefresh(analyzeForm.title || 'Cyberpulse 2099');
      const metrics = res.data;
      setLiveBadge(metrics);
      setLiveMetrics(metrics);
      updateAnalyzeForm({
        trailer_views: metrics.trailer_views,
        search_interest: metrics.search_interest,
        social_mentions: metrics.social_mentions,
      });
    } catch (err) {
      setErrorMsg('Could not retrieve live metrics. Using cached demo data.');
    } finally {
      setIsRefreshingLive(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await api.predict(analyzeForm);
      setActivePrediction(res.data);
      router.push(`/result/${res.data.id || 'm1'}`);
    } catch (err) {
      setErrorMsg('Failed to process prediction. Please check form inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleGenre = (genre: string) => {
    const current = analyzeForm.genres || [];
    if (current.includes(genre)) {
      updateAnalyzeForm({ genres: current.filter((g) => g !== genre) });
    } else {
      updateAnalyzeForm({ genres: [...current, genre] });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2 border-b border-brand-border/60 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan flex items-center justify-center">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Movie Acquisition Analyzer
            </h1>
            <p className="text-xs sm:text-sm text-gray-400">
              Auto-fill metadata from TMDB, pull YouTube trailer metrics, and run CineScope ML models.
            </p>
          </div>
        </div>
      </div>

      {/* STEP 1: TMDB SEARCH BAR */}
      <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold text-gray-200 flex items-center gap-2">
            <Search className="w-4 h-4 text-brand-cyan" />
            <span>Search TMDB Catalogue to Auto-Fill</span>
          </label>
          <Badge source="TMDB API" />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
            placeholder="Type movie title (e.g. Cyberpulse 2099, Dune, Oppenheimer)..."
            className="flex-1 px-4 py-3 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none transition-colors"
          />
          <button
            type="button"
            onClick={() => handleSearch(searchQuery)}
            disabled={isSearching}
            className="px-6 py-3 rounded-xl bg-brand-cyan text-black font-bold text-sm shadow-cyan-glow hover:scale-105 transition-all flex items-center gap-2"
          >
            {isSearching ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span>Search</span>
          </button>
        </div>

        {/* Search Results Grid */}
        {searchResults.length > 0 && (
          <div className="mt-4 space-y-2">
            <span className="text-xs text-gray-400 font-semibold">Select a TMDB match to populate form:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
              {searchResults.map((m) => (
                <div
                  key={m.id}
                  onClick={() => selectTMDBMovie(m)}
                  className="p-3 rounded-xl bg-brand-panel hover:bg-brand-border border border-brand-border/60 hover:border-brand-cyan/60 cursor-pointer flex items-center gap-3 transition-all"
                >
                  <img src={m.poster_url} alt={m.title} className="w-12 h-16 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-white text-sm truncate">{m.title}</h4>
                    <p className="text-xs text-gray-400">{m.release_date?.substring(0, 4)} • Rating: {m.rating}</p>
                    <p className="text-[11px] text-brand-cyan">{m.genres?.slice(0, 2).join(', ')}</p>
                  </div>
                  <span className="text-xs text-brand-cyan font-bold">Select</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FORM & MODE TOGGLE */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* MODE TOGGLE */}
        <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-white text-base">Valuation Mode</h3>
            <p className="text-xs text-gray-400">Choose analysis stage to adjust input feature metrics</p>
          </div>
          <div className="flex items-center bg-brand-panel p-1.5 rounded-xl border border-brand-border">
            <button
              type="button"
              onClick={() => updateAnalyzeForm({ mode: 'pre' })}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                analyzeForm.mode === 'pre'
                  ? 'bg-brand-cyan text-black shadow-cyan-glow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Pre-Release Mode
            </button>
            <button
              type="button"
              onClick={() => updateAnalyzeForm({ mode: 'post' })}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                analyzeForm.mode === 'post'
                  ? 'bg-brand-cyan text-black shadow-cyan-glow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Post-Release Mode
            </button>
          </div>
        </div>

        {/* LIVE DATA PULL ACTION STRIP */}
        <div className="p-6 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <h4 className="font-bold text-white text-sm">Pull Live Social & Trailer Metrics</h4>
            </div>
            <p className="text-xs text-gray-400">
              Fetch live YouTube trailer views, search trends, and social mention velocity for {analyzeForm.title}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={handlePullLiveData}
              disabled={isRefreshingLive}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-indigo-glow transition-all flex items-center gap-2"
            >
              {isRefreshingLive ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Youtube className="w-4 h-4 text-rose-400" />}
              <span>Pull Live Data</span>
            </button>

            {liveBadge && (
              <Badge
                source={liveBadge.source}
                timestamp={new Date(liveBadge.as_of).toLocaleTimeString()}
              />
            )}
          </div>
        </div>

        {/* CORE FORM FIELDS */}
        <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-6">
          <h3 className="font-bold text-white text-base border-b border-brand-border/60 pb-3">
            Movie Metadata & Production Features
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Movie Title *</label>
              <input
                type="text"
                required
                value={analyzeForm.title}
                onChange={(e) => updateAnalyzeForm({ title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
              />
            </div>

            {/* Director */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Director</label>
              <input
                type="text"
                value={analyzeForm.director}
                onChange={(e) => updateAnalyzeForm({ director: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
              />
            </div>

            {/* Release Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Release Date</label>
              <input
                type="date"
                value={analyzeForm.release_date}
                onChange={(e) => updateAnalyzeForm({ release_date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
              />
            </div>

            {/* Budget */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Budget ($ Millions)</label>
              <input
                type="number"
                value={analyzeForm.budget}
                onChange={(e) => updateAnalyzeForm({ budget: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
              />
            </div>

            {/* Runtime */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Runtime (Minutes)</label>
              <input
                type="number"
                value={analyzeForm.runtime}
                onChange={(e) => updateAnalyzeForm({ runtime: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
              />
            </div>

            {/* Country */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">Country of Origin</label>
              <input
                type="text"
                value={analyzeForm.country}
                onChange={(e) => updateAnalyzeForm({ country: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
              />
            </div>
          </div>

          {/* Cast */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300">Main Cast (Comma Separated Tags)</label>
            <input
              type="text"
              value={analyzeForm.cast}
              onChange={(e) => updateAnalyzeForm({ cast: e.target.value })}
              placeholder="Timothée Chalamet, Ana de Armas, Oscar Isaac"
              className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
            />
          </div>

          {/* Genres Multi-Select */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300">Select Primary Genres</label>
            <div className="flex flex-wrap gap-2">
              {GENRE_OPTIONS.map((g) => {
                const selected = analyzeForm.genres?.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => toggleGenre(g)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selected
                        ? 'bg-brand-cyan text-black border border-brand-cyan'
                        : 'bg-brand-panel text-gray-400 border border-brand-border hover:border-gray-500'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plot Textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300">Plot Summary & Keyword Signals</label>
            <textarea
              rows={3}
              value={analyzeForm.plot}
              onChange={(e) => updateAnalyzeForm({ plot: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-brand-cyan focus:outline-none"
            />
          </div>
        </div>

        {/* EXTRA FIELDS FOR POST-RELEASE MODE */}
        {analyzeForm.mode === 'post' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Badge source="Post-Release Performance Inputs" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-amber-200">Opening Weekend ($M)</label>
                <input
                  type="number"
                  step="0.1"
                  value={analyzeForm.opening_weekend || 0}
                  onChange={(e) => updateAnalyzeForm({ opening_weekend: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-amber-400"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-amber-200">Critic Rating (1-10)</label>
                <input
                  type="number"
                  step="0.1"
                  value={analyzeForm.critic_rating || 0}
                  onChange={(e) => updateAnalyzeForm({ critic_rating: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-amber-400"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-amber-200">Audience Rating (1-10)</label>
                <input
                  type="number"
                  step="0.1"
                  value={analyzeForm.audience_rating || 0}
                  onChange={(e) => updateAnalyzeForm({ audience_rating: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-amber-400"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-amber-200">Review Count</label>
                <input
                  type="number"
                  value={analyzeForm.review_count || 0}
                  onChange={(e) => updateAnalyzeForm({ review_count: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-panel border border-brand-border text-white text-sm focus:border-amber-400"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Error Message Alert */}
        {errorMsg && (
          <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-cyan via-cyan-400 to-blue-500 text-black font-extrabold text-base shadow-cyan-glow hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            {submitting ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Running CineScope Model...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Run CineScope Prediction</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-12 text-center text-gray-400">Loading Analyzer...</div>}>
      <AnalyzeContent />
    </Suspense>
  );
}
