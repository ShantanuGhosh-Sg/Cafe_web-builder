import React, { useState } from 'react';

const CATEGORY_ICONS = {
  Snacks: '🍿', Beverages: '☕', Desserts: '🍮', 'Main Course': '🍛',
  Breakfast: '🥞', Starters: '🥗', Specials: '⭐', Other: '🍽️',
};

export default function MenuSection({ menuItems = [], themeColor = '#D97706' }) {
  const categories = [...new Set(menuItems.map((i) => i.category))];
  const [activeCategory, setActiveCategory] = useState(categories[0] || '');

  const grouped = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  if (menuItems.length === 0) return null;

  return (
    <section className="py-14 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl font-bold text-stone-800 mb-1">Our Menu</h2>
          <p className="text-stone-400 text-sm">Freshly prepared with love every day</p>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200"
              style={
                activeCategory === cat
                  ? { backgroundColor: themeColor, color: '#fff' }
                  : { backgroundColor: '#f5f5f4', color: '#57534e' }
              }
            >
              {CATEGORY_ICONS[cat]} {cat}
              <span
                className="text-xs px-1.5 py-0.5 rounded-full"
                style={
                  activeCategory === cat
                    ? { backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff' }
                    : { backgroundColor: '#e7e5e4', color: '#78716c' }
                }
              >
                {grouped[cat]?.length}
              </span>
            </button>
          ))}
        </div>

        {/* Items grid */}
        {activeCategory && grouped[activeCategory] && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {grouped[activeCategory].map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-4 p-4 rounded-2xl border border-stone-100 hover:border-amber-200 hover:shadow-md transition-all duration-200 bg-white group"
              >
                {/* Image or emoji */}
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                ) : (
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: themeColor + '18' }}
                  >
                    {CATEGORY_ICONS[item.category]}
                  </div>
                )}

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-sm border flex-shrink-0 ${
                            item.isVeg ? 'border-green-500 bg-green-500' : 'border-red-500 bg-red-500'
                          }`}
                        />
                        <h3 className="font-semibold text-stone-800 text-sm leading-tight">{item.name}</h3>
                      </div>
                      {item.description && (
                        <p className="text-xs text-stone-500 leading-snug mt-0.5">{item.description}</p>
                      )}
                    </div>
                    <span
                      className="font-bold text-base whitespace-nowrap flex-shrink-0"
                      style={{ color: themeColor }}
                    >
                      ₹{item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
