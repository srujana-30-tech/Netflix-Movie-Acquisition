'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Sparkles, Star, Calendar, ChevronDown, CheckCircle2, Film } from 'lucide-react';
import { api } from '@/lib/api';
import { SimilarMovie } from '@/lib/types';
import { Badge } from '@/components/Badge';
import { SkeletonLoader } from '@/components/SkeletonLoader';

export default function SimilarPage() {
  const params = useParams();
  const id = (params?.id as string) || 'm1';

  const [similarList, setSimilarList] = useState<SimilarMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [sourceLabel, setSourceLabel] = useState('Demo Data');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    async function loadSimilar() {
      setLoading(true);
      const res = await api.getSimilarMovies(id);
      setSimilarList(res.data);
      setSourceLabel(res.sourceLabel);
      if (res.data.length > 0) {
        setExpandedId(res.data[0].id);
      }
      setLoading(false);
    }
    loadSimilar();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-6">
        <SkeletonLoader variant="banner" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <SkeletonLoader />
          <SkeletonLoader />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-brand-border/60 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Similar Content Benchmark Engine
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400">
            Identifies historical title performance benchmarks based on genre synergy, plot keywords, and cast overlap.
          </p>
        </div>
        <Badge source={sourceLabel} />
      </div>

      {/* SIMILAR MOVIES GRID WITH EXPANDABLE WHY IT'S SIMILAR PANELS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {similarList.map((movie) => {
          const isExpanded = expandedId === movie.id;
          return (
            <div
              key={movie.id}
              className={`lg:col-span-6 rounded-2xl bg-brand-card border transition-all duration-300 ${
                isExpanded ? 'border-brand-cyan shadow-cyan-glow' : 'border-brand-border hover:border-gray-600'
              }`}
            >
              {/* Card Header Row */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : movie.id)}
                className="p-5 cursor-pointer flex items-center gap-4"
              >
                <img
                  src={movie.poster_url}
                  alt={movie.title}
                  className="w-20 h-28 object-cover rounded-xl shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-white text-lg truncate">{movie.title}</h3>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-extrabold text-xs shrink-0">
                      {movie.similarity_score}% Match
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      {movie.release_year}
                    </span>
                    <span className="flex items-center gap-1 text-amber-300 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {movie.rating}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {movie.genre.map((g) => (
                      <span key={g} className="px-2 py-0.5 rounded bg-white/10 text-gray-300 text-[10px] font-medium">
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pl-2">
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180 text-brand-cyan' : ''}`} />
                </div>
              </div>

              {/* EXPANDABLE "WHY IT'S SIMILAR" DETAILS PANEL */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-brand-border/60 p-5 bg-brand-panel/60 rounded-b-2xl space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-brand-cyan uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Why It&apos;s Similar</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {movie.overview || 'Matches core demographic engagement profiles and director visual style.'}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Shared Matching Signals:</span>
                      <div className="flex flex-wrap gap-2">
                        {movie.shared_factors.map((factor, i) => (
                          <div
                            key={i}
                            className="px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 text-xs font-medium flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
