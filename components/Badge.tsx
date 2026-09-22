import React from 'react';
import { clsx } from 'clsx';
import { Database, Youtube, Cpu, Info, CheckCircle2 } from 'lucide-react';

export type SourceType = 'TMDB' | 'YouTube' | 'Model Estimate' | 'Demo Data' | 'Live Data';

interface BadgeProps {
  source: SourceType | string;
  timestamp?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ source, timestamp, className, size = 'sm' }) => {
  let bg = 'bg-slate-800/80 border-slate-700 text-slate-300';
  let icon = <Info className="w-3.5 h-3.5 text-slate-400" />;

  if (source.includes('TMDB')) {
    bg = 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300 shadow-[0_0_12px_rgba(0,229,255,0.15)]';
    icon = <Database className="w-3.5 h-3.5 text-cyan-400" />;
  } else if (source.includes('YouTube')) {
    bg = 'bg-rose-950/60 border-rose-500/40 text-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.15)]';
    icon = <Youtube className="w-3.5 h-3.5 text-rose-400" />;
  } else if (source.includes('Model') || source.includes('CineScope')) {
    bg = 'bg-indigo-950/60 border-indigo-500/40 text-indigo-300 shadow-[0_0_12px_rgba(99,102,241,0.15)]';
    icon = <Cpu className="w-3.5 h-3.5 text-indigo-400" />;
  } else if (source.includes('Demo') || source.includes('Mock')) {
    bg = 'bg-amber-950/60 border-amber-500/40 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.15)]';
    icon = <Info className="w-3.5 h-3.5 text-amber-400" />;
  } else if (source.includes('Live')) {
    bg = 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.15)]';
    icon = <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
  }

  const padding = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <div
      className={clsx(
        'inline-flex items-center gap-1.5 font-medium rounded-full border backdrop-blur-md transition-all duration-200',
        bg,
        padding,
        className
      )}
    >
      {icon}
      <span>Source: {source}</span>
      {timestamp && (
        <span className="opacity-70 text-[10px] border-l border-current/20 pl-1.5 ml-0.5">
          {timestamp}
        </span>
      )}
    </div>
  );
};
