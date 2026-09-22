import React from 'react';
import Link from 'next/link';
import { Film, AlertTriangle, ShieldCheck, Database, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-brand-border/60 text-gray-400 text-sm mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Explicit Disclaimer Banner */}
        <div className="mb-10 p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-3 text-amber-200 text-xs sm:text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-amber-300">Important Acquisition Disclaimer:</strong>{' '}
            CineScope is an independent data science intelligence platform. All scores, gauges, valuations, and risk ratings are model estimates for demonstration and analytics research purposes only — not an actual Netflix acquisition decision or affiliated with Netflix Inc.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-cyan flex items-center justify-center">
                <Film className="w-4 h-4 text-black font-bold" />
              </div>
              <span className="font-bold text-lg text-white">CINE<span className="text-brand-cyan">SCOPE</span></span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Predictive content acquisition analytics powered by machine learning, social sentiment signals, and live streaming metrics.
            </p>
          </div>

          {/* Col 2: Platform Links */}
          <div>
            <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider mb-3">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="hover:text-brand-cyan transition-colors">Home Dashboard</Link></li>
              <li><Link href="/analyze" className="hover:text-brand-cyan transition-colors">Acquisition Analyzer</Link></li>
              <li><Link href="/result/m1" className="hover:text-brand-cyan transition-colors">Prediction Results</Link></li>
              <li><Link href="/similar/m1" className="hover:text-brand-cyan transition-colors">Similar Movies</Link></li>
            </ul>
          </div>

          {/* Col 3: Analytics Suite */}
          <div>
            <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider mb-3">Analytics Tools</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/sentiment/m1" className="hover:text-brand-cyan transition-colors">Audience Sentiment</Link></li>
              <li><Link href="/scenario/m1" className="hover:text-brand-cyan transition-colors">Scenario Simulator</Link></li>
              <li><Link href="/insights" className="hover:text-brand-cyan transition-colors">Model Explainability</Link></li>
            </ul>
          </div>

          {/* Col 4: Data Integrations */}
          <div>
            <h4 className="text-xs font-semibold text-gray-200 uppercase tracking-wider mb-3">Data Integrations</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-gray-300">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                <span>TMDB API v3</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Youtube className="w-3.5 h-3.5 text-rose-400" />
                <span>YouTube Data API v3</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>FastAPI Backend Proxy</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} CineScope Acquisition Engine. Built for Data Science Demonstration.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">API Contract</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
