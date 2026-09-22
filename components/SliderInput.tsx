'use client';

import React from 'react';

interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  prefix?: string;
  onChange: (val: number) => void;
  description?: string;
}

export const SliderInput: React.FC<SliderInputProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  prefix = '',
  onChange,
  description,
}) => {
  return (
    <div className="p-4 rounded-xl bg-brand-panel/60 border border-brand-border/60 space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-gray-200">{label}</label>
        <span className="font-mono font-bold text-sm text-brand-cyan bg-brand-cyan/10 px-2.5 py-0.5 rounded border border-brand-cyan/20">
          {prefix}{value}{unit}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
      />

      <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
        <span>{prefix}{min}{unit}</span>
        {description && <span className="text-gray-400 font-sans">{description}</span>}
        <span>{prefix}{max}{unit}</span>
      </div>
    </div>
  );
};
