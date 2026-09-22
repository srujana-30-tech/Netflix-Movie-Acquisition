'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Sliders, RefreshCw, AlertTriangle, TrendingUp, DollarSign, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { api } from '@/lib/api';
import { ScenarioInput, ScenarioOutput } from '@/lib/types';
import { SliderInput } from '@/components/SliderInput';
import { Badge } from '@/components/Badge';

export default function ScenarioPage() {
  const params = useParams();
  const id = (params?.id as string) || 'm1';

  const [inputs, setInputs] = useState<ScenarioInput>({
    rights_cost: 35,
    budget: 85,
    expected_audience_interest: 84,
    opening_weekend: 42,
    rating: 8.2,
    search_interest: 78,
  });

  const [output, setOutput] = useState<ScenarioOutput | null>(null);
  const [calculating, setCalculating] = useState(false);
  const [sourceLabel, setSourceLabel] = useState('Simulated Model');

  // Debounced API call on slider change
  useEffect(() => {
    const handler = setTimeout(async () => {
      setCalculating(true);
      try {
        const res = await api.calculateScenario(inputs);
        setOutput(res.data);
        setSourceLabel(res.sourceLabel);
      } catch (err) {
        console.warn('Scenario recalculation failed.');
      } finally {
        setCalculating(false);
      }
    }, 200);

    return () => clearTimeout(handler);
  }, [inputs]);

  const updateInput = (key: keyof ScenarioInput, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Disclaimer Microcopy */}
      <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Model assumption & scenario math, not an actual Netflix acquisition threshold.</span>
        </div>
        <Badge source={sourceLabel} />
      </div>

      {/* Header */}
      <div className="space-y-2 border-b border-brand-border/60 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan flex items-center justify-center">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Interactive What-If Scenario Simulator
            </h1>
            <p className="text-xs sm:text-sm text-gray-400">
              Adjust licensing rights cost, box office targets, and audience interest parameters to simulate financial acquisition yields.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COL: SLIDERS PANEL */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-4 backdrop-blur-md">
          <h3 className="font-bold text-white text-base border-b border-brand-border/60 pb-3 flex items-center justify-between">
            <span>Simulation Parameter Sliders</span>
            {calculating && <RefreshCw className="w-4 h-4 animate-spin text-brand-cyan" />}
          </h3>

          <div className="space-y-4">
            <SliderInput
              label="Rights / Acquisition Licensing Cost"
              prefix="$"
              unit="M"
              min={5}
              max={150}
              step={1}
              value={inputs.rights_cost}
              onChange={(v) => updateInput('rights_cost', v)}
              description="Target asking price from sales agent"
            />

            <SliderInput
              label="Production Budget"
              prefix="$"
              unit="M"
              min={10}
              max={250}
              step={5}
              value={inputs.budget}
              onChange={(v) => updateInput('budget', v)}
              description="Est. total production budget"
            />

            <SliderInput
              label="Expected Audience Interest Index"
              unit="/100"
              min={10}
              max={100}
              step={1}
              value={inputs.expected_audience_interest}
              onChange={(v) => updateInput('expected_audience_interest', v)}
              description="Target viral demographic score"
            />

            <SliderInput
              label="Opening Weekend Box Office"
              prefix="$"
              unit="M"
              min={0}
              max={120}
              step={1}
              value={inputs.opening_weekend}
              onChange={(v) => updateInput('opening_weekend', v)}
              description="Actual or projected opening collection"
            />

            <SliderInput
              label="Target Audience Rating"
              unit="/10"
              min={1}
              max={10}
              step={0.1}
              value={inputs.rating}
              onChange={(v) => updateInput('rating', v)}
              description="Est. IMDb / Rotten Tomatoes rating"
            />

            <SliderInput
              label="Search Interest Velocity"
              unit="/100"
              min={0}
              max={100}
              step={1}
              value={inputs.search_interest}
              onChange={(v) => updateInput('search_interest', v)}
              description="Google trends & social search score"
            />
          </div>
        </div>

        {/* RIGHT COL: SIMULATED OUTPUT RESULTS */}
        <div className="lg:col-span-5 space-y-6">
          {output ? (
            <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 space-y-6 backdrop-blur-md">
              <h3 className="font-bold text-white text-base border-b border-brand-border/60 pb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brand-cyan" />
                <span>Simulated Financial Output</span>
              </h3>

              {/* Risk Level Output */}
              <div className="p-4 rounded-xl bg-brand-panel border border-brand-border text-center space-y-2">
                <span className="text-xs uppercase text-gray-400 font-semibold">Simulated Acquisition Risk</span>
                <div
                  className={`text-2xl font-black tracking-wider uppercase px-4 py-2 rounded-lg border ${
                    output.risk === 'Low'
                      ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                      : output.risk === 'Medium'
                      ? 'bg-amber-950/80 text-amber-400 border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                      : 'bg-rose-950/80 text-rose-400 border-rose-500/40 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                  }`}
                >
                  {output.risk} Risk Tier
                </div>
              </div>

              {/* Expected Value & Net Revenue */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-brand-panel border border-brand-border space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <TrendingUp className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>Estimated ROI %</span>
                  </div>
                  <div className="text-2xl font-black text-brand-cyan">{output.expected_value}%</div>
                </div>

                <div className="p-4 rounded-xl bg-brand-panel border border-brand-border space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Est. Net Revenue</span>
                  </div>
                  <div className="text-2xl font-black text-emerald-400">${output.net_revenue_estimate}M</div>
                </div>
              </div>

              {/* Break Even */}
              <div className="p-4 rounded-xl bg-brand-panel border border-brand-border flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-indigo-400" />
                  <span>Break-Even Horizon:</span>
                </span>
                <span className="font-bold text-white text-sm">{output.break_even_months} Months</span>
              </div>

              {/* Model Recommendation Paragraph */}
              <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-xs leading-relaxed">
                <strong className="font-semibold text-white">Model Recommendation:</strong> {output.recommendation}
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-brand-card/90 border border-brand-border/80 text-center py-12 text-gray-400 text-xs">
              Calculating scenario simulation output...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
