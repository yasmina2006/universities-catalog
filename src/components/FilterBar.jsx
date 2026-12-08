import React from 'react';
import { Heart } from 'lucide-react';
import { CATEGORIES } from '../data/universities';

export default function FilterBar({
  selectedCategory,
  onSelectCategory,
  universities,
  currentIndex,
  onSelectIndex,
  favorites,
  showOnlyFavorites,
  onToggleOnlyFavorites,
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = !showOnlyFavorites && selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onToggleOnlyFavorites(false);
                  onSelectCategory(cat.id);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition ${
                  active
                    ? 'bg-indigo-950 text-white dark:bg-indigo-600 shadow-sm'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-300 hover:bg-stone-50 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onToggleOnlyFavorites(!showOnlyFavorites)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition ${
              showOnlyFavorites
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-300 hover:bg-stone-50 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800'
            }`}
          >
            <Heart className="h-3.5 w-3.5" fill={showOnlyFavorites ? 'currentColor' : 'none'} />
            <span>Избранное ({favorites.length})</span>
          </button>
        </div>

        {universities.length > 0 && (
          <span className="text-xs font-medium text-stone-500 dark:text-slate-400">
            Вуз {currentIndex + 1} из {universities.length}
          </span>
        )}
      </div>

      {universities.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {universities.map((uni, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={uni.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  isCurrent
                    ? 'bg-amber-100 text-amber-950 ring-1 ring-amber-400 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-500/50'
                    : 'bg-stone-200/70 text-stone-600 hover:bg-stone-200 dark:bg-slate-800/80 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {uni.code.toUpperCase()} · {uni.cityRu}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
