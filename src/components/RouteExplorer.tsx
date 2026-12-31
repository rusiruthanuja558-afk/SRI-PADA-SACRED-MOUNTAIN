import { useState } from 'react';
import { AlertTriangle, Camera, Clock, Compass, Mountain, ShieldAlert } from 'lucide-react';
import { PILGRIMAGE_ROUTES } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface RouteExplorerProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function RouteExplorer({ lang, t }: RouteExplorerProps) {
  const [selectedId, setSelectedId] = useState(PILGRIMAGE_ROUTES[0].id);
  const activeRoute =
    PILGRIMAGE_ROUTES.find((r) => r.id === selectedId) ?? PILGRIMAGE_ROUTES[0];

  return (
    <section
      id="routes"
      className="bg-[#071525] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            {t.routesEyebrow}
          </p>
          <h2
            className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.routesTitle}
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed text-[#F4F8FF]/80 ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.routesLead}
          </p>
        </div>

        {/* Route Selector Tabs */}
        <div
          role="tablist"
          aria-label={t.routesTitle}
          className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-white/12 bg-[#0B1E33] p-2"
        >
          {PILGRIMAGE_ROUTES.map((route) => {
            const isSelected = route.id === activeRoute.id;
            return (
              <button
                key={route.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(route.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#D4AF37] text-[#071525]'
                    : 'text-[#F4F8FF]/80 hover:bg-white/10 hover:text-[#F4F8FF]'
                } ${lang === 'si' ? 'font-sinhala' : ''}`}
              >
                {lang === 'si' ? route.nameSi : route.nameEn}
              </button>
            );
          })}
        </div>

        {/* Active Route Detail Frame */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 rounded-3xl border border-white/15 bg-[#0B1E33]/85 p-5 sm:p-8">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#071525]">
              {activeRoute.imageSrc && !activeRoute.isPhotoPlaceholder ? (
                <>
                  <img
                    src={activeRoute.imageSrc}
                    alt={lang === 'si' ? activeRoute.nameSi : activeRoute.nameEn}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-64 sm:h-72 w-full object-cover"
                  />
                  <p className="border-t border-white/10 bg-[#050E1A]/90 px-4 py-2 text-[11px] text-[#F4F8FF]/70">
                    {lang === 'si' ? activeRoute.imageCreditSi : activeRoute.imageCreditEn}
                  </p>
                </>
              ) : (
                <div className="flex h-64 sm:h-72 flex-col items-center justify-center border border-dashed border-[#FFB65C]/40 bg-[#050E1A] p-6 text-center">
                  <Camera className="h-9 w-9 text-[#FFB65C]/80" aria-hidden="true" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#FFB65C]">
                    {t.photoPlaceholderBadge}
                  </p>
                  <p className={`mt-2 text-xs text-[#F4F8FF]/75 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {lang === 'si' ? activeRoute.imageCreditSi : activeRoute.imageCreditEn}
                  </p>
                </div>
              )}
            </div>

            {/* Animated SVG Elevation Profile Diagram */}
            <div className="rounded-2xl border border-white/10 bg-[#071525]/90 p-4">
              <div className="flex items-center justify-between text-xs text-[#F4F8FF]/70">
                <span>{lang === 'si' ? activeRoute.startingPointSi : activeRoute.startingPointEn}</span>
                <span className="font-semibold text-[#D4AF37] tabular-nums">2,243 m</span>
              </div>
              <svg
                viewBox="0 0 320 76"
                className="mt-3 w-full h-16 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#87CEEB" />
                    <stop offset="100%" stopColor="#FFB65C" />
                  </linearGradient>
                </defs>
                <path
                  d={
                    activeRoute.id === 'nallathanniya'
                      ? 'M 8 64 Q 110 56, 190 42 T 310 12'
                      : activeRoute.id === 'palabaddala'
                      ? 'M 8 68 C 95 66, 165 55, 225 36 S 275 18, 310 12'
                      : activeRoute.id === 'kuruwita'
                      ? 'M 8 68 C 85 60, 155 48, 215 34 S 275 16, 310 12'
                      : 'M 8 62 Q 120 48, 200 36 T 310 12'
                  }
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="8" cy="64" r="4" fill="#87CEEB" />
                <circle cx="310" cy="12" r="5" fill="#D4AF37" />
              </svg>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#FFB65C]">
                <span>{lang === 'si' ? activeRoute.difficultySi : activeRoute.difficultyEn}</span>
              </div>

              <h3
                className={`mt-2 text-2xl sm:text-3xl font-semibold text-[#F4F8FF] ${
                  lang === 'si' ? 'font-sinhala' : 'font-display'
                }`}
              >
                {lang === 'si' ? activeRoute.nameSi : activeRoute.nameEn}
              </h3>

              <p
                className={`mt-3 text-base leading-relaxed text-[#F4F8FF]/85 ${
                  lang === 'si' ? 'font-sinhala' : ''
                }`}
              >
                {lang === 'si' ? activeRoute.overviewSi : activeRoute.overviewEn}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-white/10 pt-5">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#F4F8FF]/60">
                    <Compass className="h-3.5 w-3.5 text-[#87CEEB]" aria-hidden="true" />
                    <span>{t.routesStartLabel}</span>
                  </dt>
                  <dd className={`mt-1 text-sm font-medium text-[#F4F8FF] ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {lang === 'si' ? activeRoute.startingPointSi : activeRoute.startingPointEn}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#F4F8FF]/60">
                    <Mountain className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>{t.routesDistanceLabel}</span>
                  </dt>
                  <dd className={`mt-1 text-sm font-medium tabular-nums text-[#F4F8FF] ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {lang === 'si' ? activeRoute.distanceNoteSi : activeRoute.distanceNoteEn}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#F4F8FF]/60">
                    <Clock className="h-3.5 w-3.5 text-[#FFB65C]" aria-hidden="true" />
                    <span>{t.routesDurationLabel}</span>
                  </dt>
                  <dd className={`mt-1 text-sm font-medium text-[#F4F8FF] ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {lang === 'si' ? activeRoute.durationNoteSi : activeRoute.durationNoteEn}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#F4F8FF]/60">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#87CEEB]" aria-hidden="true" />
                    <span>{t.routesTerrainLabel}</span>
                  </dt>
                  <dd className={`mt-1 text-sm text-[#F4F8FF]/85 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {lang === 'si' ? activeRoute.terrainSi : activeRoute.terrainEn}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-white/10 pt-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#FFB65C]">{t.routesWeatherLabel}</p>
                  <p className={`mt-1 text-sm text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {lang === 'si' ? activeRoute.weatherSi : activeRoute.weatherEn}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#87CEEB]">{t.routesSafetyLabel}</p>
                  <p className={`mt-1 text-sm text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {lang === 'si' ? activeRoute.safetySi : activeRoute.safetyEn}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#FFB65C]/25 bg-[#071525]/80 p-4">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB65C]" aria-hidden="true" />
              <p className={`text-xs leading-relaxed text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                {t.routesOfficialNotice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
