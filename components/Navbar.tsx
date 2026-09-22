'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { Film, Sliders, Activity, Sparkles, PieChart, BarChart3, Search, Radio } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home', icon: Film },
    { href: '/analyze', label: 'Analyze', icon: Search },
    { href: '/result/m1', label: 'Prediction', icon: Sparkles },
    { href: '/similar/m1', label: 'Similar', icon: Activity },
    { href: '/sentiment/m1', label: 'Sentiment', icon: PieChart },
    { href: '/scenario/m1', label: 'Simulator', icon: Sliders },
    { href: '/insights', label: 'Insights', icon: BarChart3 },
  ];

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-brand-dark/90 backdrop-blur-md border-b border-brand-border/60 py-3 shadow-2xl'
          : 'bg-gradient-to-b from-black/90 via-black/40 to-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-cyan to-indigo-600 flex items-center justify-center shadow-cyan-glow group-hover:scale-105 transition-transform duration-200">
            <Film className="w-5 h-5 text-black font-bold" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-brand-cyan transition-colors">
                CINE<span className="text-brand-cyan">SCOPE</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
                PRO
              </span>
            </div>
            <span className="text-[10px] text-gray-400 font-medium">
              Movie Acquisition Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-brand-panel/60 p-1.5 rounded-full border border-brand-border/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-brand-cyan to-blue-500 text-black shadow-cyan-glow'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right System Live Status */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs">
            <Radio className="w-3 h-3 animate-pulse text-emerald-400" />
            <span className="font-mono font-medium">FastAPI Engine Ready</span>
          </div>
          
          <Link
            href="/analyze"
            className="flex items-center gap-2 bg-gradient-to-r from-brand-cyan to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-black font-bold text-xs px-4 py-2 rounded-lg shadow-cyan-glow transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Analyze Movie</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
