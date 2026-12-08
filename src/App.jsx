import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GraduationCap, Moon, Sun } from 'lucide-react';
import { UNIVERSITIES } from './data/universities';
import FilterBar from './components/FilterBar';
import UniversityCard from './components/UniversityCard';

const FAVORITES_STORAGE_KEY = 'china_unis_favorites_2027';
const THEME_STORAGE_KEY = 'china_unis_theme_2027';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved !== null) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const touchStartX = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
    }
  }, [favorites]);

  const filteredUniversities = useMemo(() => {
    return UNIVERSITIES.filter((uni) => {
      if (showOnlyFavorites && !favorites.includes(uni.id)) {
        return false;
      }
      if (!showOnlyFavorites && selectedCategory !== 'all' && uni.category !== selectedCategory) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, showOnlyFavorites, favorites]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const uniParam = params.get('uni')?.toLowerCase();
    if (uniParam) {
      const foundIdx = UNIVERSITIES.findIndex((u) => u.code.toLowerCase() === uniParam);
      if (foundIdx !== -1) {
        setSelectedCategory('all');
        setShowOnlyFavorites(false);
        setCurrentIndex(foundIdx);
      }
    }
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory, showOnlyFavorites]);

  useEffect(() => {
    if (currentIndex >= filteredUniversities.length) {
      setCurrentIndex(0);
    }
  }, [filteredUniversities.length, currentIndex]);

  const activeUniversity = filteredUniversities[currentIndex] || null;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev < filteredUniversities.length - 1 ? prev + 1 : prev));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diffX) > 60) {
      if (diffX > 0) goNext();
      else goPrev();
    }
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      <header className="bg-white border-b border-stone-200 dark:bg-slate-900 dark:border-slate-800 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-indigo-950 text-amber-300 dark:bg-indigo-600 dark:text-white p-2">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-stone-900 dark:text-white">
                Вузы Китая · Бакалавриат 2027
              </h1>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                Англоязычные гуманитарные и смежные программы · Бюджет до $4 500/год
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? 'Включить светлую тему' : 'Включить ночной режим'}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs sm:text-sm font-medium text-stone-700 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition shrink-0"
          >
            {darkMode ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span className="hidden sm:inline">Дневной режим</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-900" />
                <span className="hidden sm:inline">Ночной режим</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5"
      >
        <FilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          universities={filteredUniversities}
          currentIndex={currentIndex}
          onSelectIndex={setCurrentIndex}
          favorites={favorites}
          showOnlyFavorites={showOnlyFavorites}
          onToggleOnlyFavorites={setShowOnlyFavorites}
        />

        {activeUniversity ? (
          <UniversityCard
            university={activeUniversity}
            isFavorite={favorites.includes(activeUniversity.id)}
            onToggleFavorite={handleToggleFavorite}
            onPrev={goPrev}
            onNext={goNext}
            canPrev={currentIndex > 0}
            canNext={currentIndex < filteredUniversities.length - 1}
          />
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-stone-200 dark:border-slate-800 p-10 text-center space-y-3">
            <p className="text-base font-semibold text-stone-800 dark:text-slate-100">
              В избранном пока нет сохранённых вузов
            </p>
            <p className="text-sm text-stone-500 dark:text-slate-400">
              Нажми на сердечко на карточке любого университета, чтобы добавить его сюда.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowOnlyFavorites(false);
                setSelectedCategory('all');
              }}
              className="rounded-xl bg-indigo-950 dark:bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-900 dark:hover:bg-indigo-500 transition"
            >
              Показать все вузы
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
