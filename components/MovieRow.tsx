'use client';

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '@/lib/types';
import { MovieCard } from './MovieCard';

interface MovieRowProps {
  title: string;
  subtitle?: string;
  movies: Movie[];
  similarScores?: Record<string, number>;
  onSelectMovie?: (movie: Movie) => void;
  badge?: React.ReactNode;
}

export const MovieRow: React.FC<MovieRowProps> = ({
  title,
  subtitle,
  movies,
  similarScores,
  onSelectMovie,
  badge,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount = clientWidth * 0.75;
      rowRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="space-y-3 relative group">
      {/* Header */}
      <div className="flex items-end justify-between px-4 sm:px-0">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              {title}
            </h2>
            {badge}
          </div>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>

        {/* Scroll Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-brand-panel/80 hover:bg-brand-cyan hover:text-black border border-brand-border text-white flex items-center justify-center transition-all duration-200"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-brand-panel/80 hover:bg-brand-cyan hover:text-black border border-brand-border text-white flex items-center justify-center transition-all duration-200"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Carousel Track */}
      <div
        ref={rowRef}
        className="flex items-center gap-4 overflow-x-auto scrollbar-none py-3 px-4 sm:px-0 scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie) => (
          <div key={movie.id} className="w-[180px] sm:w-[220px] shrink-0">
            <MovieCard
              movie={movie}
              similarityScore={similarScores ? similarScores[movie.id] : undefined}
              onSelect={onSelectMovie}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
