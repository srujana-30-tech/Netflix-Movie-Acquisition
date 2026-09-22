import React from 'react';
import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
  variant?: 'card' | 'text' | 'gauge' | 'banner';
}

export const SkeletonLoader: React.FC<SkeletonProps> = ({ className, variant = 'card' }) => {
  if (variant === 'gauge') {
    return (
      <div className={clsx('p-6 rounded-2xl bg-brand-card/60 border border-brand-border/40 animate-pulse flex flex-col items-center justify-between', className)}>
        <div className="h-4 w-28 bg-gray-800 rounded mb-4" />
        <div className="w-28 h-28 rounded-full border-8 border-gray-800 flex items-center justify-center my-3">
          <div className="h-8 w-12 bg-gray-800 rounded" />
        </div>
        <div className="h-3 w-20 bg-gray-800 rounded mt-2" />
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div className={clsx('w-full h-72 sm:h-96 rounded-2xl bg-brand-card/60 border border-brand-border/40 animate-pulse p-6 flex flex-col justify-end space-y-4', className)}>
        <div className="h-6 w-36 bg-gray-800 rounded" />
        <div className="h-10 w-2/3 bg-gray-800 rounded" />
        <div className="h-4 w-1/2 bg-gray-800 rounded" />
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={clsx('space-y-2 animate-pulse', className)}>
        <div className="h-4 bg-gray-800 rounded w-5/6" />
        <div className="h-4 bg-gray-800 rounded w-4/6" />
        <div className="h-4 bg-gray-800 rounded w-3/6" />
      </div>
    );
  }

  return (
    <div className={clsx('rounded-xl bg-brand-card/60 border border-brand-border/40 animate-pulse aspect-[2/3] w-full p-4 flex flex-col justify-end space-y-3', className)}>
      <div className="h-5 bg-gray-800 rounded w-3/4" />
      <div className="h-3 bg-gray-800 rounded w-1/2" />
    </div>
  );
};
