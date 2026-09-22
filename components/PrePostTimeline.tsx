'use client';

import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ScoreHistoryPoint } from '@/lib/types';
import { History, TrendingUp } from 'lucide-react';

interface PrePostTimelineProps {
  history: ScoreHistoryPoint[];
}

export const PrePostTimeline: React.FC<PrePostTimelineProps> = ({ history }) => {
  if (!history || history.length === 0) return null;

  const formattedData = history.map((item) => ({
    stage: item.stage,
    'Audience Interest': item.audience_interest,
    'Streaming Fit': item.streaming_fit,
    'Commercial Potential': item.commercial_potential_num,
  }));

  return (
    <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">Prediction Score History</h3>
            <p className="text-xs text-gray-400">Pre-Release estimate vs Post-Release verified performance</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Score Revision: +7 pts</span>
        </div>
      </div>

      <div className="h-48 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={formattedData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#262638" vertical={false} />
            <XAxis dataKey="stage" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <YAxis domain={[0, 100]} stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#181824', borderColor: '#262638', borderRadius: '8px', color: '#fff' }}
            />
            <Line type="monotone" dataKey="Streaming Fit" stroke="#00e5ff" strokeWidth={3} dot={{ r: 6, fill: '#00e5ff' }} />
            <Line type="monotone" dataKey="Audience Interest" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
            <Line type="monotone" dataKey="Commercial Potential" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
