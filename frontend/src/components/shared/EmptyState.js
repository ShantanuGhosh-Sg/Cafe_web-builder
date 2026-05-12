import React from 'react';

/**
 * EmptyState — shown when a list/section has no items yet.
 */
export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {icon && <div className="text-stone-300 text-5xl mb-4">{icon}</div>}
      <h3 className="font-semibold text-stone-500 mb-1 text-lg">{title}</h3>
      {description && <p className="text-stone-400 text-sm max-w-xs mb-5">{description}</p>}
      {action && action}
    </div>
  );
}
