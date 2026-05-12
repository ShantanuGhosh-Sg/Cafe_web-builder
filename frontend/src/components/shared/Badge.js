import React from 'react';

const variants = {
  green: 'bg-green-100 text-green-700',
  red: 'bg-red-100 text-red-600',
  amber: 'bg-amber-100 text-amber-700',
  stone: 'bg-stone-100 text-stone-600',
  blue: 'bg-blue-100 text-blue-700',
};

/**
 * Badge — small inline label for status, categories, tags.
 */
export default function Badge({ label, variant = 'stone', dot = false }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full bg-current`} />}
      {label}
    </span>
  );
}
