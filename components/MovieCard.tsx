'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Play, Sparkles, Calendar, Clock } from 'lucide-react';
import { Movie } from '@/lib/types';
import { Badge } from './Badge';

interface MovieCardProps {
  movie: Movie;
  similarityScore?: number;
  onSelect?: (movie: Movie) => void;
  aspect?: 'portrait' | 'landscape';
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  similarityScore,
  onSelect,
  aspect = 'portrait',
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -6 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group relative cursor-pointer rounded-xl overflow-hidden bg-brand-card border border-brand-border/60 hover:border-brand-cyan/60 hover:shadow-cyan-glow transition-all duration-300"
      onClick={() => onSelect && onSelect(movie)}
    >
      {/* Image Container */}
      <div className={aspect === 'portrait' ? 'aspect-[2/3] relative w-full' : 'aspect-video relative w-full'}>
        {/* Poster Image */}
        <img
          src={movie.poster_url || movie.backdrop_url}
          alt={movie.title}
          className="w-full h-full object-cover object-center group-hover:brightness-110 transition-all duration-300"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 z-10">
          {similarityScore !== undefined && (
            <div className="px-2 py-0.5 rounded-md bg-emerald-500/90 text-black font-extrabold text-[11px] backdrop-blur-md shadow-md">
              {similarityScore}% Match
            </div>
          )}
          {movie.rating > 0 && (
            <div className="ml-auto px-2 py-0.5 rounded-md bg-black/80 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-1 backdrop-blur-md">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{movie.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Center Hover Action Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="w-12 h-12 rounded-full bg-brand-cyan/90 text-black flex items-center justify-center shadow-cyan-glow transform scale-90 group-hover:scale-100 transition-transform">
            <Sparkles className="w-5 h-5 font-bold" />
          </div>
        </div>

        {/* Bottom Details Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3.5 z-10 space-y-1.5">
          <h3 className="font-bold text-white text-sm sm:text-base leading-tight group-hover:text-brand-cyan transition-colors line-clamp-1">
            {movie.title}
          </h3>

          <div className="flex items-center gap-2 text-[11px] text-gray-300 font-medium">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-gray-400" />
              {movie.release_date?.substring(0, 4) || '2026'}
            </span>
            {movie.runtime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-gray-400" />
                {movie.runtime}m
              </span>
            )}
            {movie.genres?.[0] && (
              <span className="px-1.5 py-0.5 rounded bg-white/10 text-gray-200">
                {movie.genres[0]}
              </span>
            )}
          </div>

          {/* Expanded Hover Metadata */}
          <div className="max-h-0 group-hover:max-h-16 overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100 text-[11px] text-gray-400">
            <p className="line-clamp-2 leading-snug">
              {movie.overview || 'AI model acquisition candidate with high retention metrics.'}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
