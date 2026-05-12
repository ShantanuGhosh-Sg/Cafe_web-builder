import React from 'react';
import { FiClock } from 'react-icons/fi';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const formatTime = (t) => {
  if (!t) return '';
  const [h, m] = t.split(':');
  const hour = parseInt(h);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12}:${m} ${ampm}`;
};

const today = () => DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

export default function OpeningHoursSection({ openingHours, themeColor = '#D97706' }) {
  if (!openingHours) return null;
  const hasAnyHours = DAYS.some((d) => openingHours[d]);
  if (!hasAnyHours) return null;

  const todayKey = today();

  return (
    <section className="py-14 px-4 bg-white">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl font-bold text-stone-800 mb-1">
            <FiClock className="inline mr-2 mb-1" />Opening Hours
          </h2>
          <p className="text-stone-400 text-sm">We&apos;re open and waiting for you</p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
          {DAYS.map((day, i) => {
            const hours = openingHours[day];
            const isToday = day === todayKey;
            return (
              <div
                key={day}
                className={`flex justify-between items-center px-5 py-3.5 ${
                  i < DAYS.length - 1 ? 'border-b border-stone-100' : ''
                } ${isToday ? 'bg-amber-50' : ''}`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium text-stone-700 capitalize text-sm">{day}</span>
                  {isToday && (
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ backgroundColor: themeColor + '20', color: themeColor }}
                    >
                      Today
                    </span>
                  )}
                </div>
                {hours?.closed ? (
                  <span className="text-red-400 text-sm">Closed</span>
                ) : hours?.open ? (
                  <span className="text-stone-600 text-sm font-medium">
                    {formatTime(hours.open)} – {formatTime(hours.close)}
                  </span>
                ) : (
                  <span className="text-stone-400 text-sm">—</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
