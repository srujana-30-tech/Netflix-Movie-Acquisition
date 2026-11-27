'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Search, Star, ArrowRight, Activity, PieChart, Sliders, BarChart3,
  TrendingUp, ShieldCheck, Film, ExternalLink
} from 'lucide-react';
import { Movie } from '@/lib/types';
import { api } from '@/lib/api';
import { MovieRow } from '@/components/MovieRow';
import { Badge } from '@/components/Badge';
import { SkeletonLoader } from '@/components/SkeletonLoader';

export default function HomeDashboard() {
  const router = useRouter();
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [loadingHome, setLoadingHome] = useState(true);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  useEffect(() => {
    async function initData() {
      setLoadingHome(true);
      try {
        const trendRes = await api.getTrendingMovies();
        setTrendingMovies(trendRes.data);
      } catch (err) {
        console.error('Failed to load trending movies', err);
      } finally {
        setLoadingHome(false);
      }
    }
    initData();
  }, []);

  useEffect(() => {
    if (trendingMovies.length > 1) {
      const timer = setInterval(() => {
        setActiveHeroIndex((prev) => (prev + 1) % trendingMovies.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [trendingMovies]);

  const activeMovie = trendingMovies[activeHeroIndex] || trendingMovies[0];

  const handleSelectMovie = (m: Movie) => {
    router.push(`/analyze?title=${encodeURIComponent(m.title)}`);
  };

  const featureModules = [
    {
      title: 'Acquisition Analyzer',
      description: 'Search TMDB catalogue, auto-fill production metadata, pull live social & search metrics.',
      icon: Search,
      href: '/analyze',
      color: 'from-cyan-500 to-blue-600',
      badge: 'TMDB API',
    },
    {
      title: 'Prediction Results Engine',
      description: 'View 4 ML score gauges (Audience Interest, Commercial Potential, Streaming Fit & Acquisition Risk).',
      icon: Sparkles,
      href: '/result/m1',
      color: 'from-blue-500 to-indigo-600',
      badge: 'XGBoost & Random Forest',
    },
    {
      title: 'Similar Content Benchmark',
      description: 'Benchmark movie candidates against historical catalog hits with shared matching signals.',
      icon: Activity,
      href: '/similar/m1',
      color: 'from-emerald-500 to-teal-600',
      badge: 'Cosine Similarity',
    },
    {
      title: 'Audience Sentiment Analytics',
      description: 'NLP aspect-level sentiment breakdown across social discussions and critic reviews.',
      icon: PieChart,
      href: '/sentiment/m1',
      color: 'from-amber-500 to-orange-600',
      badge: 'BERT NLP Model',
    },
    {
      title: 'What-If Scenario Simulator',
      description: 'Interactive parameter sliders for licensing rights costs, box office targets, and ROI yield.',
      icon: Sliders,
      href: '/scenario/m1',
      color: 'from-purple-500 to-pink-600',
      badge: 'Financial Simulator',
    },
    {
      title: 'Model Insights Dashboard',
      description: 'SHAP feature importance rankings, confusion matrix heatmap, and accuracy evaluation metrics.',
      icon: BarChart3,
      href: '/insights',
      color: 'from-rose-500 to-red-600',
      badge: 'Explainable AI',
    },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Carousel */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden rounded-3xl mx-4 sm:mx-8 border border-brand-border/60 shadow-2xl">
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
                className="w-full h-full object-cover filter brightness-[0.35]"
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
            <Badge source="TMDB Live Data" />
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            CineScope — <br />
            <span className="bg-gradient-to-r from-brand-cyan via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Should Netflix Acquire
            </span>{' '}
            This Movie?
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-xl">
            Real-time predictive content acquisition intelligence integrating TMDB metadata, social search momentum, and ML streaming fit scores.
          </p>

          {activeMovie && (
            <div className="p-4 rounded-xl bg-brand-panel/80 border border-brand-border/80 backdrop-blur-md max-w-lg space-y-1.5 shadow-lg">
              <div className="flex items-center gap-3 text-xs text-gray-300 font-semibold">
                <span className="text-white font-bold">{activeMovie.title}</span>
                <span className="text-amber-400 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400" /> {activeMovie.rating}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/10">{activeMovie.genres?.[0] || 'Drama'}</span>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2">{activeMovie.overview}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/analyze"
              className="px-7 py-3.5 rounded-xl bg-brand-cyan text-black font-extrabold text-sm shadow-cyan-glow hover:scale-105 transition-all flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Analyze a Movie</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/result/m1"
              className="px-6 py-3.5 rounded-xl bg-brand-panel hover:bg-brand-border border border-brand-border text-white font-bold text-sm transition-all"
            >
              View Sample Prediction
            </Link>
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
        {loadingHome ? (
          <SkeletonLoader variant="banner" />
        ) : (
          <MovieRow
            title="Trending Now (Live TMDB)"
            subtitle="Titles with peak global audience momentum — click to analyze"
            movies={trendingMovies}
            badge={<Badge source="TMDB Data" />}
            onSelectMovie={handleSelectMovie}
          />
        )}
      </section>

      {/* Feature Modules Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-4">
        <div className="border-b border-brand-border/60 pb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Acquisition Intelligence Modules</h2>
            <p className="text-xs text-gray-400">Comprehensive AI toolset for streaming content evaluation.</p>
          </div>
          <Badge source="CineScope Pro Suite" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.title}
                href={mod.href}
                className="group p-6 rounded-2xl bg-brand-card/90 hover:bg-brand-panel border border-brand-border/80 hover:border-brand-cyan/60 transition-all duration-300 backdrop-blur-md space-y-4 flex flex-col justify-between shadow-lg hover:shadow-cyan-glow/20"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center shadow-lg text-black font-bold group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10">
                      {mod.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white group-hover:text-brand-cyan transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <div className="flex items-center text-xs font-bold text-brand-cyan group-hover:translate-x-1 transition-transform gap-1.5 pt-2">
                  <span>Explore Module</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
