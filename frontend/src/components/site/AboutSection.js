import React from 'react';

export default function AboutSection({ description, themeColor = '#D97706' }) {
  if (!description) return null;

  return (
    <section className="py-14 px-4" style={{ background: themeColor + '10' }}>
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-display text-3xl font-bold text-stone-800 mb-4">Our Story</h2>
        <div className="w-12 h-1 rounded-full mx-auto mb-6" style={{ backgroundColor: themeColor }} />
        <p className="text-stone-600 leading-relaxed text-lg">{description}</p>
        <div className="mt-6 text-3xl">☕</div>
      </div>
    </section>
  );
}
