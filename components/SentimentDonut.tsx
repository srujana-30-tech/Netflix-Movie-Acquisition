'use client';

import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

interface SentimentDonutProps {
  positivePct: number;
  neutralPct: number;
  negativePct: number;
}

export const SentimentDonut: React.FC<SentimentDonutProps> = ({
  positivePct,
  neutralPct,
  negativePct,
}) => {
  const data = [
    { name: 'Positive', value: positivePct, color: '#10b981' },
    { name: 'Neutral', value: neutralPct, color: '#f59e0b' },
    { name: 'Negative', value: negativePct, color: '#f43f5e' },
  ];

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#12121c" strokeWidth={3} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: '#181824', borderColor: '#262638', borderRadius: '8px', color: '#fff' }}
              formatter={(val: number) => [`${val}%`, 'Share']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Center Donut Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-4">
        <span className="text-3xl font-extrabold text-white tracking-tight">{positivePct}%</span>
        <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Positive</span>
      </div>

      {/* Legend list */}
      <div className="flex items-center justify-center gap-6 mt-2 text-xs font-semibold">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-gray-300">{item.name}:</span>
            <span className="text-white font-bold">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
