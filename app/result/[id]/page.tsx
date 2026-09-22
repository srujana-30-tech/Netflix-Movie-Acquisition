'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, AlertTriangle, ShieldAlert, Sliders, PieChart, Activity, ArrowRight, Share2, Download } from 'lucide-react';
import { api } from '@/lib/api';
import { PredictionResult } from '@/lib/types';
import { RadialGauge } from '@/components/RadialGauge';
import { PrePostTimeline } from '@/components/PrePostTimeline';
import { Badge } from '@/components/Badge';
import { SkeletonLoader } from '@/components/SkeletonLoader';
import { useAppStore } from '@/lib/store';

export default function ResultPage() {
  const params = useParams();
  const id = (params?.id as string) || 'm1';
  const { activePrediction } = useAppStore();

  const [prediction, setPrediction] = useState<PredictionResult | null>(activePrediction);
  const [loading, setLoading] = useState(!activePrediction);
  const [sourceLabel, setSourceLabel] = useState('Model Estimate');

  useEffect(() => {
    async function loadResult() {
      setLoading(true);
      const res = await api.getPredictionById(id);
      setPrediction(res.data);
      setSourceLabel(res.sourceLabel);
      setLoading(false);
    }
    loadResult();
  }, [id]);

  if (loading || !prediction) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-6">
        <SkeletonLoader variant="banner" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkeletonLoader variant="gauge" />
          <SkeletonLoader variant="gauge" />
          <SkeletonLoader variant="gauge" />
          <SkeletonLoader variant="gauge" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Explicit Disclaimer Banner */}
      <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 flex items-start gap-3 text-amber-200 text-xs sm:text-sm shadow-lg">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-amber-300">
            Model Estimate Notice:
          </p>
          <p className="text-xs text-amber-200/90 leading-relaxed">
            Model estimate for demonstration purposes only — not an actual Netflix acquisition decision or affiliated with Netflix.
          </p>
        </div>
      </div>

      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-brand-card/90 border border-brand-border/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 backdrop-blur-md">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan text-xs font-bold uppercase tracking-wider">
              {prediction.mode === 'post' ? 'Post-Release Verified' : 'Pre-Release Analysis'}
            </span>
            <Badge source={sourceLabel} timestamp={new Date(prediction.as_of).toLocaleTimeString()} />
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {prediction.title}
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 font-medium">
            Acquisition Recommendation & Streaming Fit Intelligence
          </p>
        </div>

        {/* Quick Action Navigation Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/similar/${prediction.id}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-panel hover:bg-brand-border border border-brand-border text-white text-xs font-semibold transition-all"
          >
            <Activity className="w-4 h-4 text-brand-cyan" />
            <span>Similar Movies</span>
          </Link>
          <Link
            href={`/sentiment/${prediction.id}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-panel hover:bg-brand-border border border-brand-border text-white text-xs font-semibold transition-all"
          >
            <PieChart className="w-4 h-4 text-emerald-400" />
            <span>Sentiment</span>
          </Link>
          <Link
            href={`/scenario/${prediction.id}`}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-cyan to-indigo-600 text-black font-bold text-xs shadow-cyan-glow hover:scale-105 transition-all"
          >
            <Sliders className="w-4 h-4" />
            <span>Simulate Rights Cost</span>
          </Link>
        </div>
      </div>

      {/* FOUR ANIMATED SCORE GAUGES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <RadialGauge
          score={prediction.audience_interest}
          title="Audience Interest Index"
          subtitle="Viral trailer velocity & social hype"
          colorType="cyan"
        />
        <RadialGauge
          badgeValue={prediction.commercial_potential}
          title="Commercial Potential"
          subtitle="Theatrical & licensing ROI yield"
          colorType={prediction.commercial_potential === 'High' ? 'emerald' : 'amber'}
        />
        <RadialGauge
          score={prediction.streaming_fit}
          title="Streaming Fit Score"
          subtitle="Subscriber retention probability"
          colorType="indigo"
        />
        <RadialGauge
          badgeValue={prediction.acquisition_risk}
          title="Acquisition Risk Level"
          subtitle="Rights cost vs downside potential"
          colorType={prediction.acquisition_risk === 'Low' ? 'emerald' : 'crimson'}
        />
      </div>

      {/* SIGNALS & EXECUTIVE EXPLANATION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col: Positive Factors */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-base">Positive Acquisition Signals</h3>
          </div>
          <ul className="space-y-3">
            {prediction.positive_factors.map((factor, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-emerald-200 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                <span>{factor}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right Col: Risk Factors */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <h3 className="font-bold text-white text-base">Risk & Cost Constraints</h3>
          </div>
          <ul className="space-y-3">
            {prediction.risk_factors.map((factor, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/20 text-rose-200 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                <span>{factor}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* PLAIN LANGUAGE EXECUTIVE EXPLANATION */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-brand-card via-brand-panel to-brand-card border border-brand-border/80 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-cyan" />
          <h3 className="font-bold text-white text-lg">CineScope AI Executive Summary</h3>
        </div>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          {prediction.explanation}
        </p>
      </div>

      {/* PRE vs POST COMPARISON TIMELINE */}
      {prediction.history && prediction.history.length > 0 && (
        <PrePostTimeline history={prediction.history} />
      )}
    </div>
  );
}
