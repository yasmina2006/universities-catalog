import React, { useEffect, useState } from 'react';
import { Building2, ImageOff, Maximize2, X } from 'lucide-react';

export default function PhotoGallery({ university }) {
  const [activeTab, setActiveTab] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveTab(0);
    setLightboxOpen(false);
  }, [university.id]);

  const currentPhoto = university.photos[activeTab] || university.photos[0];
  const hasImage = Boolean(currentPhoto?.src) && !failedSrcs[currentPhoto.src];

  const handleError = (src) => {
    if (!src) return;
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-3 bg-stone-100/80 border-b border-stone-200/80 dark:bg-slate-800/70 dark:border-slate-800">
        {university.photos.map((photo, index) => {
          const active = index === activeTab;
          return (
            <button
              key={photo.key}
              type="button"
              onClick={() => setActiveTab(index)}
              className={`rounded-lg px-2.5 py-2 text-xs font-medium transition truncate ${
                active
                  ? 'bg-white text-indigo-950 shadow-sm ring-1 ring-stone-200 dark:bg-slate-900 dark:text-white dark:ring-slate-700'
                  : 'text-stone-600 hover:bg-white/60 hover:text-stone-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {photo.label}
            </button>
          );
        })}
      </div>

      <div className="relative flex-1 min-h-[260px] sm:min-h-[360px] bg-stone-100 dark:bg-slate-950 overflow-hidden group">
        {hasImage ? (
          <>
            <img
              src={currentPhoto.src}
              alt={`${university.name} — ${currentPhoto.label}`}
              onError={() => handleError(currentPhoto.src)}
              onClick={() => setLightboxOpen(true)}
              className="w-full h-full object-cover cursor-zoom-in transition duration-300 group-hover:scale-[1.01]"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Открыть фото во весь экран"
              className="absolute top-3 right-3 rounded-lg bg-black/55 text-white p-2 backdrop-blur-sm hover:bg-black/75 transition"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-black/60 px-3.5 py-2 text-white backdrop-blur-sm">
              <span className="text-xs sm:text-sm font-medium">
                {currentPhoto.label} · {university.cityRu}
              </span>
              <span className="text-[11px] text-stone-200">{university.code.toUpperCase()}</span>
            </div>
          </>
        ) : (
          <div className="w-full h-full min-h-[260px] sm:min-h-[360px] bg-gradient-to-br from-indigo-950 via-slate-800 to-amber-900/80 text-white p-6 flex flex-col items-center justify-center text-center">
            <div className="rounded-full bg-white/10 p-3.5 mb-3">
              {currentPhoto?.src ? (
                <ImageOff className="h-6 w-6 text-amber-300" />
              ) : (
                <Building2 className="h-6 w-6 text-amber-300" />
              )}
            </div>
            <p className="text-sm font-semibold">{university.name}</p>
            <p className="text-xs text-stone-300 mt-1">
              {university.cityRu} · {currentPhoto?.label}
            </p>
            <p className="text-[11px] text-amber-200/90 mt-3 max-w-xs">
              {currentPhoto?.src
                ? `Файл ${currentPhoto.src} не найден в public/images/`
                : `Фото для категории «${currentPhoto?.label}» ещё не добавлено`}
            </p>
          </div>
        )}
      </div>

      {lightboxOpen && hasImage && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Закрыть просмотр"
            className="absolute top-4 right-4 rounded-full bg-white/15 text-white p-2.5 hover:bg-white/25 transition"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={currentPhoto.src}
            alt={`${university.name} — ${currentPhoto.label}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
