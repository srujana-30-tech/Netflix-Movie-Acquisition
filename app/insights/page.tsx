'use client';

import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BarChart3, ShieldCheck, Cpu, ArrowUpRight, ArrowDownRight, Layers, Table } from 'lucide-react';
import { api } from '@/lib/api';
import { ModelInsightsData } from '@/lib/types';
import { Badge } from '@/components/Badge';
import { SkeletonLoader } from '@/components/SkeletonLoader';

export default function InsightsPage() {
  const [insights, setInsights] = useState<ModelInsightsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [sourceLabel, setSourceLabel] = useState('Demo Model Analytics');

  useEffect(() => {
    async function loadInsights() {
      setLoading(true);
      const res = await api.getModelInsights();
      setInsights(res.data);
      setSourceLabel(res.sourceLabel);
      setLoading(false);
    }
    loadInsights();
  }, []);

  if (loading || !insights) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-6">
        <SkeletonLoader variant="banner" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkeletonLoader />
          <SkeletonLoader />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-brand-border/60 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-950/40 border border-indigo-500/40 text-indigo-400 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Model Insights & Explainability Dashboard
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400">
            SHAP (SHapley Additive exPlanations) values, feature importance rankings, and classifier performance benchmarks.
          </p>
        </div>
        <Badge source={sourceLabel} />
      </div>

      {/* TOP STAT STRIP */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="p-4 rounded-xl bg-brand-card/90 border border-brand-border/80 text-center space-y-1">
          <span className="text-xs text-gray-400 uppercase font-semibold">Accuracy</span>
          <div className="text-2xl font-black text-brand-cyan">{(insights.accuracy * 100).toFixed(1)}%</div>
        </div>
        <div className="p-4 rounded-xl bg-brand-card/90 border border-brand-border/80 text-center space-y-1">
          <span className="text-xs text-gray-400 uppercase font-semibold">F1-Score</span>
          <div className="text-2xl font-black text-emerald-400">{(insights.f1_score * 100).toFixed(1)}%</div>
        </div>
        <div className="p-4 rounded-xl bg-brand-card/90 border border-brand-border/80 text-center space-y-1">
          <span className="text-xs text-gray-400 uppercase font-semibold">Precision</span>
          <div className="text-2xl font-black text-indigo-400">{(insights.precision * 100).toFixed(1)}%</div>
        </div>
        <div className="p-4 rounded-xl bg-brand-card/90 border border-brand-border/80 text-center space-y-1">
          <span className="text-xs text-gray-400 uppercase font-semibold">Recall</span>
          <div className="text-2xl font-black text-amber-400">{(insights.recall * 100).toFixed(1)}%</div>
        </div>
        <div className="p-4 rounded-xl bg-brand-card/90 border border-brand-border/80 text-center space-y-1 col-span-2 sm:col-span-1">
          <span className="text-xs text-gray-400 uppercase font-semibold">ROC-AUC</span>
          <div className="text-2xl font-black text-rose-400">{insights.roc_auc}</div>
        </div>
      </div>

      {/* FEATURE IMPORTANCE BAR CHART */}
      <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-brand-border/60 pb-3">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Cpu className="w-4 h-4 text-brand-cyan" />
            <span>Feature Importance Weight Rankings</span>
          </h3>
          <span className="text-xs text-gray-400 font-mono">Relative Predictive Weight</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={insights.feature_importance}
              layout="vertical"
              margin={{ top: 10, right: 30, left: 60, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#262638" horizontal={false} />
              <XAxis type="number" domain={[0, 0.35]} stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <YAxis dataKey="feature" type="category" stroke="#9ca3af" tick={{ fill: '#d1d5db', fontSize: 11 }} width={180} />
              <Tooltip
                contentStyle={{ backgroundColor: '#181824', borderColor: '#262638', borderRadius: '8px', color: '#fff' }}
                formatter={(val: number) => [`${(val * 100).toFixed(1)}%`, 'Weight']}
              />
              <Bar dataKey="importance" fill="#00e5ff" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SHAP SUMMARY & CONFUSION MATRIX GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SHAP Impact Signals */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <Layers className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-white text-base">SHAP Summary Feature Impacts</h3>
          </div>

          <div className="space-y-3">
            {insights.shap_summary.map((shap, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-brand-panel border border-brand-border/60 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-gray-200">{shap.feature}</span>
                <div className="flex items-center gap-2">
                  {shap.direction === 'positive' ? (
                    <span className="px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-bold flex items-center gap-1">
                      <ArrowUpRight className="w-3.5 h-3.5" /> +{(shap.impact * 100).toFixed(0)}% Impact
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded bg-rose-950/80 border border-rose-500/40 text-rose-400 font-bold flex items-center gap-1">
                      <ArrowDownRight className="w-3.5 h-3.5" /> -{(Math.abs(shap.impact) * 100).toFixed(0)}% Impact
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Confusion Matrix Heatmap */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
          <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
            <Table className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-base">Confusion Matrix Heatmap</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-center text-xs">
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 space-y-1">
              <span className="text-emerald-400 font-bold uppercase text-[10px]">True Positives (Acquire)</span>
              <div className="text-3xl font-black text-white">{insights.confusion_matrix.matrix[1][1]}</div>
              <span className="text-[10px] text-gray-400">Correctly Flagged Lucrative</span>
            </div>

            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 space-y-1">
              <span className="text-rose-400 font-bold uppercase text-[10px]">False Positives (Pass Over)</span>
              <div className="text-3xl font-black text-white">{insights.confusion_matrix.matrix[0][1]}</div>
              <span className="text-[10px] text-gray-400">Overestimated Yield</span>
            </div>

            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 space-y-1">
              <span className="text-rose-400 font-bold uppercase text-[10px]">False Negatives (Missed)</span>
              <div className="text-3xl font-black text-white">{insights.confusion_matrix.matrix[1][0]}</div>
              <span className="text-[10px] text-gray-400">Missed Opportunity</span>
            </div>

            <div className="p-4 rounded-xl bg-indigo-950/60 border border-indigo-500/40 space-y-1">
              <span className="text-indigo-400 font-bold uppercase text-[10px]">True Negatives (Skip)</span>
              <div className="text-3xl font-black text-white">{insights.confusion_matrix.matrix[0][0]}</div>
              <span className="text-[10px] text-gray-400">Correctly Avoided Risk</span>
            </div>
          </div>
        </div>
      </div>

      {/* METRICS BENCHMARK TABLE */}
      <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
        <h3 className="font-bold text-white text-base border-b border-brand-border/60 pb-3">
          Model Evaluation Metrics vs Industry Benchmarks
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-brand-border text-gray-400 uppercase">
                <th className="py-3 px-4">Metric</th>
                <th className="py-3 px-4">CineScope Score</th>
                <th className="py-3 px-4">Industry Baseline</th>
                <th className="py-3 px-4">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/40 text-gray-200">
              {insights.metrics_table.map((m, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-bold text-white">{m.metric}</td>
                  <td className="py-3 px-4 font-extrabold text-brand-cyan">{m.value}</td>
                  <td className="py-3 px-4 font-mono text-gray-400">{m.benchmark}</td>
                  <td className="py-3 px-4 text-gray-300">{m.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
