'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface RadialGaugeProps {
  score?: number; // 0 - 100
  badgeValue?: 'Low' | 'Medium' | 'High';
  title: string;
  subtitle?: string;
  colorType?: 'cyan' | 'emerald' | 'amber' | 'crimson' | 'indigo';
  size?: number;
}

export const RadialGauge: React.FC<RadialGaugeProps> = ({
  score,
  badgeValue,
  title,
  subtitle,
  colorType = 'cyan',
  size = 140,
}) => {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (score !== undefined) {
      let start = 0;
      const duration = 1200; // ms
      const startTime = performance.now();

      const updateCount = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(easeOut * score);
        setDisplayScore(currentVal);

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      };

      requestAnimationFrame(updateCount);
    }
  }, [score]);

  // Color schemes
  const colorMap = {
    cyan: { stroke: '#00e5ff', text: 'text-brand-cyan', bgGlow: 'shadow-[0_0_30px_rgba(0,229,255,0.2)]' },
    emerald: { stroke: '#10b981', text: 'text-emerald-400', bgGlow: 'shadow-[0_0_30px_rgba(16,185,129,0.2)]' },
    amber: { stroke: '#f59e0b', text: 'text-amber-400', bgGlow: 'shadow-[0_0_30px_rgba(245,158,11,0.2)]' },
    crimson: { stroke: '#f43f5e', text: 'text-rose-400', bgGlow: 'shadow-[0_0_30px_rgba(244,63,94,0.2)]' },
    indigo: { stroke: '#6366f1', text: 'text-indigo-400', bgGlow: 'shadow-[0_0_30px_rgba(99,102,241,0.2)]' },
  };

  const activeColor = colorMap[colorType];

  // Radial Math
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = score !== undefined ? circumference - (score / 100) * circumference : 0;

  // Badge Color Map
  const badgeColors = {
    Low: 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
    Medium: 'bg-amber-950/80 text-amber-400 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.3)]',
    High: 'bg-rose-950/80 text-rose-400 border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.3)]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={clsx(
        'p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 flex flex-col items-center justify-between text-center relative overflow-hidden backdrop-blur-md transition-all duration-300 hover:border-brand-border',
        activeColor.bgGlow
      )}
    >
      <h3 className="font-bold text-gray-200 text-sm tracking-wide mb-1">{title}</h3>
      {subtitle && <p className="text-[11px] text-gray-400 mb-4">{subtitle}</p>}

      {/* Numeric Gauge SVG */}
      {score !== undefined ? (
        <div className="relative flex items-center justify-center my-3" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background Ring */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#1f1f2e"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {/* Animated Score Progress Ring */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={activeColor.stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: progressOffset }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          {/* Center Count-up Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={clsx('text-3xl sm:text-4xl font-extrabold tracking-tight', activeColor.text)}>
              {displayScore}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mt-0.5">
              / 100
            </span>
          </div>
        </div>
      ) : badgeValue ? (
        /* Badge View for Commercial Potential & Risk */
        <div className="my-6 flex flex-col items-center justify-center">
          <div
            className={clsx(
              'px-6 py-3 rounded-xl border text-xl font-extrabold tracking-wider uppercase transition-transform transform hover:scale-105',
              badgeColors[badgeValue]
            )}
          >
            {badgeValue}
          </div>
        </div>
      ) : null}

      <div className="mt-2 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/10">
        Model Estimate
      </div>
    </motion.div>
  );
};
