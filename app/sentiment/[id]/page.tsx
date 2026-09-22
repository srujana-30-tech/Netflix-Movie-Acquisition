'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { PieChart, MessageSquare, ThumbsUp, ThumbsDown, Minus, Sparkles, UserCheck } from 'lucide-react';
import { api } from '@/lib/api';
import { SentimentAnalysis } from '@/lib/types';
import { SentimentDonut } from '@/components/SentimentDonut';
import { Badge } from '@/components/Badge';
import { SkeletonLoader } from '@/components/SkeletonLoader';

export default function SentimentPage() {
  const params = useParams();
  const id = (params?.id as string) || 'm1';

  const [sentimentData, setSentimentData] = useState<SentimentAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [sourceLabel, setSourceLabel] = useState('Demo Data');

  useEffect(() => {
    async function loadSentiment() {
      setLoading(true);
      const res = await api.getSentiment(id);
      setSentimentData(res.data);
      setSourceLabel(res.sourceLabel);
      setLoading(false);
    }
    loadSentiment();
  }, [id]);

  if (loading || !sentimentData) {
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
            <div className="w-10 h-10 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
              <PieChart className="w-5 h-5" />
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Audience Sentiment & Review Analytics
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400">
            Natural Language Processing (NLP) sentiment extraction across social media, critic reviews, and user discussion threads.
          </p>
        </div>
        <Badge source={sourceLabel} timestamp={new Date(sentimentData.as_of).toLocaleTimeString()} />
      </div>

      {/* TOP ROW: DONUT CHART + ASPECT CHIPS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Col: Sentiment Donut */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md text-center">
          <h3 className="font-bold text-white text-base">Overall Sentiment Distribution</h3>
          <p className="text-xs text-gray-400">Based on {sentimentData.total_reviews_analyzed.toLocaleString()} aggregated review signals</p>
          <SentimentDonut
            positivePct={sentimentData.positive_pct}
            neutralPct={sentimentData.neutral_pct}
            negativePct={sentimentData.negative_pct}
          />
        </div>

        {/* Right Col: Feature Detected Aspect-Level Sentiment */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-brand-border/60 pb-3">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              <span>Aspect-Level Category Breakdown</span>
            </h3>
            <span className="text-[11px] text-gray-400 font-mono">NLP Feature Extraction</span>
          </div>

          {sentimentData.aspects && sentimentData.aspects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sentimentData.aspects.map((aspect, idx) => {
                let badgeStyle = 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300';
                let icon = <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" />;
                if (aspect.sentiment === 'neutral') {
                  badgeStyle = 'bg-amber-950/60 border-amber-500/40 text-amber-300';
                  icon = <Minus className="w-3.5 h-3.5 text-amber-400" />;
                } else if (aspect.sentiment === 'negative') {
                  badgeStyle = 'bg-rose-950/60 border-rose-500/40 text-rose-300';
                  icon = <ThumbsDown className="w-3.5 h-3.5 text-rose-400" />;
                }

                return (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border flex items-center justify-between ${badgeStyle}`}
                  >
                    <span className="font-semibold text-xs text-white">{aspect.aspect}</span>
                    <div className="flex items-center gap-1.5 font-bold text-xs">
                      {icon}
                      <span className="capitalize">{aspect.sentiment} ({aspect.score}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-gray-400 italic">Aspect-level breakdown not available for this movie.</p>
          )}
        </div>
      </div>

      {/* BOTTOM ROW: EXAMPLE REVIEW SNIPPETS */}
      <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
        <div className="flex items-center gap-2 border-b border-brand-border/60 pb-3">
          <MessageSquare className="w-5 h-5 text-brand-cyan" />
          <h3 className="font-bold text-white text-base">Verified Audience & Critic Snippets</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sentimentData.examples.map((review, i) => {
            let cardBorder = 'border-emerald-500/30 bg-emerald-950/20 text-emerald-200';
            let tagColor = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
            if (review.sentiment === 'neutral') {
              cardBorder = 'border-amber-500/30 bg-amber-950/20 text-amber-200';
              tagColor = 'bg-amber-500/20 text-amber-400 border-amber-500/40';
            } else if (review.sentiment === 'negative') {
              cardBorder = 'border-rose-500/30 bg-rose-950/20 text-rose-200';
              tagColor = 'bg-rose-500/20 text-rose-400 border-rose-500/40';
            }

            return (
              <div key={i} className={`p-4 rounded-xl border space-y-2.5 ${cardBorder}`}>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-white">
                    <UserCheck className="w-3.5 h-3.5 text-gray-400" />
                    <span>{review.author}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${tagColor}`}>
                    {review.sentiment}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono">
                  <span>Source: {review.source}</span>
                  <span>{review.date}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
