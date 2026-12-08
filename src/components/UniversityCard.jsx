import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Heart,
  MapPin,
  Plane,
  Share2,
  Wallet,
} from 'lucide-react';
import PhotoGallery from './PhotoGallery';

const INFO_TABS = [
  { id: 'programs', label: 'Программы', icon: BookOpen },
  { id: 'requirements', label: 'Требования и CSCA', icon: ClipboardCheck },
  { id: 'documents', label: 'Документы', icon: FileText },
  { id: 'deadlines', label: 'Дедлайны 2027', icon: Calendar },
  { id: 'city', label: 'О городе', icon: MapPin },
];

export default function UniversityCard({
  university,
  isFavorite,
  onToggleFavorite,
  onPrev,
  onNext,
  canPrev,
  canNext,
}) {
  const [infoTab, setInfoTab] = useState('programs');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInfoTab('programs');
    setCopied(false);
  }, [university.id]);

  const handleShare = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('uni', university.code);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="bg-white dark:bg-slate-900 rounded-2xl border border-stone-200/90 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-stone-200/80 dark:border-slate-800">
          <PhotoGallery university={university} />
        </div>

        <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200/80 dark:text-amber-300 dark:bg-amber-500/15 dark:border-amber-500/30 rounded-full px-2.5 py-0.5 w-fit">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {university.cityRu} ({university.city})
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-2 leading-snug">
                  {university.name}
                </h2>
                <p className="text-sm text-stone-500 dark:text-slate-400">{university.nameRu}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleShare}
                  title="Скопировать ссылку на вуз"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 transition"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">Скопировано</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Поделиться</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(university.id)}
                  aria-label="Добавить в избранное"
                  className={`rounded-xl border p-2 transition ${
                    isFavorite
                      ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-400'
                      : 'border-stone-200 text-stone-500 hover:bg-stone-50 hover:text-stone-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Heart className="h-4 w-4" fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {university.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-stone-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-stone-50 dark:bg-slate-800/60 border border-stone-200/70 dark:border-slate-800 p-3.5">
              <div className="flex items-start gap-2.5">
                <Wallet className="h-4 w-4 text-indigo-900 dark:text-indigo-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-stone-500 dark:text-slate-400 font-medium">
                    Контракт в год
                  </p>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">
                    {university.tuitionUsd}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-slate-400">{university.tuitionCny}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-amber-700 dark:text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-stone-500 dark:text-slate-400 font-medium">
                    Жизнь в городе
                  </p>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">
                    {university.livingCost}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-slate-400">Быт и питание</p>
                </div>
              </div>
            </div>

            {university.travel && (
              <div className="rounded-xl bg-stone-50 dark:bg-slate-800/60 border border-stone-200/70 dark:border-slate-800 p-3.5 flex items-start gap-2.5">
                <Plane className="h-4 w-4 text-indigo-900 dark:text-indigo-400 mt-0.5 shrink-0" />
                <div className="space-y-0.5">
                  <p className="text-[11px] uppercase tracking-wide text-stone-500 dark:text-slate-400 font-medium">
                    Дорога от Москвы
                  </p>
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">
                    {university.travel.distanceKm} · {university.travel.ticketPrice}
                  </p>
                  {university.travel.notes && (
                    <p className="text-xs text-stone-500 dark:text-slate-400">
                      {university.travel.notes}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div>
              <div className="flex gap-1 overflow-x-auto border-b border-stone-200 dark:border-slate-800 pb-2">
                {INFO_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = infoTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setInfoTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'bg-indigo-950 text-white dark:bg-indigo-600'
                          : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3.5 min-h-[130px] text-sm text-stone-700 dark:text-slate-300">
                {infoTab === 'programs' && (
                  <div className="space-y-2.5">
                    <ul className="space-y-1.5 list-disc pl-5">
                      {university.programs.map((program) => (
                        <li key={program} className="leading-relaxed">
                          {program}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-start gap-2 rounded-lg bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200/60 dark:border-amber-500/25 p-2.5 text-xs text-stone-700 dark:text-amber-200/90">
                      <Award className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span>{university.grants}</span>
                    </div>
                  </div>
                )}

                {infoTab === 'requirements' && (
                  <div className="space-y-2">
                    <p>
                      <span className="font-semibold text-stone-900 dark:text-white">
                        Английский язык:{' '}
                      </span>
                      {university.requirements.language}
                    </p>
                    <p>
                      <span className="font-semibold text-stone-900 dark:text-white">
                        Экзамен CSCA:{' '}
                      </span>
                      {university.requirements.csca}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-slate-400 leading-relaxed pt-1">
                      {university.requirements.notes}
                    </p>
                  </div>
                )}

                {infoTab === 'documents' && university.documents && (
                  <div className="space-y-2.5">
                    <ul className="space-y-1.5 list-disc pl-5 text-xs sm:text-sm">
                      {university.documents.items.map((doc) => (
                        <li key={doc} className="leading-relaxed">
                          {doc}
                        </li>
                      ))}
                    </ul>
                    {university.documents.extra && (
                      <div className="rounded-lg bg-stone-50 dark:bg-slate-800/60 p-2.5 border border-stone-200/70 dark:border-slate-800 text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                        {university.documents.extra}
                      </div>
                    )}
                  </div>
                )}

                {infoTab === 'deadlines' && (
                  <div className="space-y-2.5">
                    <div className="rounded-lg bg-stone-50 dark:bg-slate-800/60 p-3 border border-stone-200/70 dark:border-slate-800">
                      <p className="text-xs font-semibold text-stone-900 dark:text-white">
                        Гранты и стипендии
                      </p>
                      <p className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 mt-0.5">
                        {university.deadlines.grants}
                      </p>
                    </div>
                    <div className="rounded-lg bg-stone-50 dark:bg-slate-800/60 p-3 border border-stone-200/70 dark:border-slate-800">
                      <p className="text-xs font-semibold text-stone-900 dark:text-white">
                        Платный контракт
                      </p>
                      <p className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 mt-0.5">
                        {university.deadlines.contract}
                      </p>
                    </div>
                  </div>
                )}

                {infoTab === 'city' && (
                  <p className="leading-relaxed text-stone-700 dark:text-slate-300">
                    {university.description}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-stone-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-slate-700 px-4 py-2 text-sm font-medium text-stone-800 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Назад</span>
            </button>

            <span className="text-xs text-stone-400 dark:text-slate-500 hidden sm:inline">
              Стрелки ← → или свайп
            </span>

            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-950 dark:bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-900 dark:hover:bg-indigo-500 disabled:opacity-40 disabled:pointer-events-none transition"
            >
              <span>Вперёд</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
