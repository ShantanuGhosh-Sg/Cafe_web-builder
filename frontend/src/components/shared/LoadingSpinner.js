import React from 'react';

/**
 * LoadingSpinner — reusable spinner for loading states.
 * Sizes: sm | md | lg
 */
export default function LoadingSpinner({ size = 'md', color = 'amber', text = '' }) {
  const sizes = { sm: 'w-4 h-4 border-2', md: 'w-8 h-8 border-3', lg: 'w-12 h-12 border-4' };
  const colors = {
    amber: 'border-amber-500 border-t-transparent',
    white: 'border-white border-t-transparent',
    stone: 'border-stone-400 border-t-transparent',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizes[size]} ${colors[color]} rounded-full animate-spin`} />
      {text && <p className="text-stone-500 text-sm">{text}</p>}
    </div>
  );
}
