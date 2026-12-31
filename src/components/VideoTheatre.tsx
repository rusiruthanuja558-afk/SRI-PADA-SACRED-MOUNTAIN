import { useState } from 'react';
import { Film, Play, Volume2, VolumeX, X } from 'lucide-react';
import { VIDEO_THEATRE_ITEMS, type VideoMediaConfig } from '../config/media';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface VideoTheatreProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function VideoTheatre({ lang, t }: VideoTheatreProps) {
  const [activeVideo, setActiveVideo] = useState<VideoMediaConfig | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [playerMuted, setPlayerMuted] = useState<boolean>(true);

  const categories = [
    { id: 'all', en: 'All Films', si: 'සියල්ල' },
    { id: 'sunrise', en: 'Sunrise', si: 'හිරු උදාව' },
    { id: 'night', en: 'Night Pilgrimage', si: 'රාත්‍රී වන්දනාව' },
    { id: 'summit', en: 'Sacred Summit', si: 'උඩමළුව' },
    { id: 'nature', en: 'Nature & Wildlife', si: 'සොබාදහම' },
  ];

  const items =
    activeFilter === 'all'
      ? VIDEO_THEATRE_ITEMS
      : VIDEO_THEATRE_ITEMS.filter((v) => v.category === activeFilter);

  const handleOpenVideo = (item: VideoMediaConfig) => {
    setPlayerMuted(true); // Always start muted; user manually enables sound inside player
    setActiveVideo(item);
  };

  return (
    <section
      id="films"
      className="bg-gradient-to-b from-[#071525] to-[#0B1E33] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            {t.theatreEyebrow}
          </p>
          <h2
            className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.theatreTitle}
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed text-[#F4F8FF]/80 ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.theatreLead}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#071525] p-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === cat.id
                  ? 'bg-[#D4AF37] text-[#071525]'
                  : 'text-[#F4F8FF]/80 hover:bg-white/10'
              } ${lang === 'si' ? 'font-sinhala' : ''}`}
            >
              {lang === 'si' ? cat.si : cat.en}
            </button>
          ))}
        </div>

        {/* Video Exhibition Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl border border-white/12 bg-[#071525]/90"
            >
              <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-[#040B14]">
                <img
                  src={item.posterSrc}
                  alt={lang === 'si' ? item.titleSi : item.titleEn}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071525] via-[#071525]/30 to-transparent" />

                <button
                  type="button"
                  aria-label={`${t.theatrePlayBtn}: ${
                    lang === 'si' ? item.titleSi : item.titleEn
                  }`}
                  onClick={() => handleOpenVideo(item)}
                  className="liquid-btn-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-14 w-14 items-center justify-center rounded-full"
                >
                  <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
                </button>

                <span className="absolute bottom-3 right-4 text-xs font-medium tabular-nums text-[#F4F8FF]/90">
                  {item.durationLabel}
                </span>
              </div>

              <div className="p-6">
                <h3
                  className={`text-xl font-semibold text-[#F4F8FF] ${
                    lang === 'si' ? 'font-sinhala' : 'font-display'
                  }`}
                >
                  {lang === 'si' ? item.titleSi : item.titleEn}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed text-[#F4F8FF]/80 ${
                    lang === 'si' ? 'font-sinhala' : ''
                  }`}
                >
                  {lang === 'si' ? item.descriptionSi : item.descriptionEn}
                </p>
                <p className="mt-3 text-xs text-[#FFB65C]/80">
                  {lang === 'si' ? item.attributionSi : item.attributionEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Theatre Player Modal — only place where visitor may enable film audio */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'si' ? activeVideo.titleSi : activeVideo.titleEn}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B14]/95 p-4 sm:p-8"
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#071525] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Film className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span
                  className={`text-sm font-semibold text-[#F4F8FF] ${
                    lang === 'si' ? 'font-sinhala' : 'font-display'
                  }`}
                >
                  {lang === 'si' ? activeVideo.titleSi : activeVideo.titleEn}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {activeVideo.mp4Url && (
                  <button
                    type="button"
                    onClick={() => setPlayerMuted((m) => !m)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F4F8FF] hover:bg-white/15 whitespace-nowrap shrink-0"
                  >
                    {playerMuted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-[#FFB65C]" aria-hidden="true" />
                        <span>{t.theatreEnableSound}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                        <span>{t.theatreMuteSound}</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  aria-label={t.theatreClosePlayer}
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-[#F4F8FF] hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-video w-full overflow-hidden bg-[#040B14]">
              {activeVideo.mp4Url ? (
                <video
                  controls
                  autoPlay
                  muted={playerMuted}
                  playsInline
                  poster={activeVideo.posterSrc}
                  className="h-full w-full object-cover"
                >
                  <source src={activeVideo.mp4Url} type="video/mp4" />
                </video>
              ) : activeVideo.youtubeEmbedUrl ? (
                <iframe
                  title={lang === 'si' ? activeVideo.titleSi : activeVideo.titleEn}
                  src={activeVideo.youtubeEmbedUrl}
                  allow="autoplay; fullscreen; picture-in-picture"
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={activeVideo.posterSrc}
                    alt={lang === 'si' ? activeVideo.titleSi : activeVideo.titleEn}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071525] via-[#071525]/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#071525]/92 p-4">
                    <p className={`text-xs leading-relaxed text-[#F4F8FF]/85 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                      {t.theatreMediaNote}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
