import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

gsap.registerPlugin(ScrollTrigger);

interface PhotoGalleryProps {
  lang: Language;
  t: TranslationDictionary;
}

const CATEGORIES: Array<{ id: GalleryCategory; en: string; si: string }> = [
  { id: 'all', en: 'All Photographs', si: 'සියල්ල' },
  { id: 'mountain', en: 'Sri Pada Mountain', si: 'ශ්‍රී පාද කන්ද' },
  { id: 'summit', en: 'Summit', si: 'උඩමළුව' },
  { id: 'sunrise', en: 'Sunrise', si: 'හිරු උදාව' },
  { id: 'night', en: 'Night Pilgrimage', si: 'රාත්‍රී වන්දනාව' },
  { id: 'steps', en: 'Pilgrimage Steps', si: 'පඩිපෙළ' },
  { id: 'shrine', en: 'Sacred Shrine', si: 'පූජනීය විහාරය' },
  { id: 'nallathanniya', en: 'Nallathanniya & Hatton', si: 'නල්ලතන්නිය සහ හැටන්' },
  { id: 'ratnapura', en: 'Ratnapura Route', si: 'රත්නපුර මාර්ගය' },
  { id: 'forest', en: 'Forests & Mist', si: 'වනාන්තර සහ මීදුම' },
];

export default function PhotoGallery({ lang, t }: PhotoGalleryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const realPhotos = GALLERY_ITEMS.filter((item) => Boolean(item.src) && !item.isPlaceholder);

  const filteredItems: GalleryItem[] =
    category === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.categories.includes(category));

  // GSAP smooth scroll reveal & subtle parallax without altering photo colors or appearance
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-reveal-card',
        { opacity: 0.4, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gallery-grid-wrap',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.to('.gallery-parallax-bg', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [category]);

  const navigablePhotos = filteredItems.filter((item) => Boolean(item.src));

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null || navigablePhotos.length === 0
            ? 0
            : (prev + 1) % navigablePhotos.length
        );
        setZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null || navigablePhotos.length === 0
            ? 0
            : (prev - 1 + navigablePhotos.length) % navigablePhotos.length
        );
        setZoomed(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, navigablePhotos.length]);

  const openPhotoLightbox = (item: GalleryItem) => {
    if (!item.src) return;
    const idx = navigablePhotos.findIndex((p) => p.id === item.id);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  const activeLightboxItem =
    lightboxIndex !== null ? navigablePhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#102C46] via-[#0B1E33] to-[#071525] py-20 sm:py-28 border-t border-white/10"
    >
      {/* Subtle atmospheric parallax backdrop */}
      <div
        aria-hidden="true"
        className="gallery-parallax-bg pointer-events-none absolute -top-24 inset-x-0 h-96 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 30%, rgba(255,182,92,0.16) 0%, rgba(7,21,37,0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            {t.galleryEyebrow}
          </p>
          <h2
            className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.galleryTitle}
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed text-[#F4F8FF]/80 ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.galleryLead}
          </p>
        </div>

        {/* Featured Panoramic Slider (Verified Real Sri Pada Photographs) */}
        <div className="mt-10">
          <Swiper
            modules={[Navigation, Pagination, EffectCoverflow]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView={1.12}
            breakpoints={{
              768: { slidesPerView: 1.55 },
              1024: { slidesPerView: 1.85 },
            }}
            coverflowEffect={{
              rotate: 10,
              stretch: 0,
              depth: 110,
              modifier: 1,
              slideShadows: true,
            }}
            navigation
            pagination={{ clickable: true }}
            className="rounded-3xl pb-10"
          >
            {realPhotos.map((item) => (
              <SwiperSlide key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    const idx = GALLERY_ITEMS.filter((g) => Boolean(g.src)).findIndex(
                      (g) => g.id === item.id
                    );
                    if (idx >= 0) setLightboxIndex(idx);
                  }}
                  className="group relative block w-full overflow-hidden rounded-3xl border border-white/15 bg-[#050E1A] text-left"
                >
                  <img
                    src={item.src!}
                    alt={lang === 'si' ? item.titleSi : item.titleEn}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-64 sm:h-96 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071525]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p
                        className={`text-base sm:text-lg font-semibold text-[#F4F8FF] ${
                          lang === 'si' ? 'font-sinhala' : 'font-display'
                        }`}
                      >
                        {lang === 'si' ? item.titleSi : item.titleEn}
                      </p>
                      <p className="mt-1 text-xs text-[#F4F8FF]/75">
                        {lang === 'si' ? item.creditSi : item.creditEn}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#071525]/75 text-[#F4F8FF]">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.galleryTitle}
          className="mt-8 flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#071525]/90 p-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#D4AF37] text-[#071525]'
                    : 'text-[#F4F8FF]/80 hover:bg-white/10 hover:text-[#F4F8FF]'
                } ${lang === 'si' ? 'font-sinhala' : ''}`}
              >
                {lang === 'si' ? cat.si : cat.en}
              </button>
            );
          })}
        </div>

        {/* Masonry / Editorial Grid */}
        <div className="gallery-grid-wrap mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) =>
            item.isPlaceholder || !item.src ? (
              <article
                key={item.id}
                className="gallery-reveal-card flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[#FFB65C]/45 bg-[#071525]/90 p-6"
              >
                <div>
                  <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#050E1A] px-4 text-center">
                    <Camera className="h-8 w-8 text-[#FFB65C]/80" aria-hidden="true" />
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#FFB65C]">
                      {t.photoPlaceholderBadge}
                    </p>
                    <p className="mt-1.5 text-[11px] text-[#F4F8FF]/65">
                      {t.photoPlaceholderHint}
                    </p>
                  </div>

                  <h3
                    className={`mt-5 text-base font-semibold text-[#F4F8FF] ${
                      lang === 'si' ? 'font-sinhala' : 'font-display'
                    }`}
                  >
                    {lang === 'si' ? item.titleSi : item.titleEn}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed text-[#F4F8FF]/75 ${
                      lang === 'si' ? 'font-sinhala' : ''
                    }`}
                  >
                    {lang === 'si'
                      ? item.placeholderNoteSi ?? item.captionSi
                      : item.placeholderNoteEn ?? item.captionEn}
                  </p>
                </div>

                <p className="mt-4 text-[11px] text-[#FFB65C]/85">
                  {lang === 'si' ? item.creditSi : item.creditEn}
                </p>
              </article>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => openPhotoLightbox(item)}
                className="gallery-reveal-card group overflow-hidden rounded-2xl border border-white/12 bg-[#071525]/85 text-left transition-colors hover:border-[#D4AF37]/45"
              >
                <div className="overflow-hidden bg-[#050E1A]">
                  <img
                    src={item.src}
                    alt={lang === 'si' ? item.titleSi : item.titleEn}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3
                    className={`text-base font-semibold text-[#F4F8FF] ${
                      lang === 'si' ? 'font-sinhala' : 'font-display'
                    }`}
                  >
                    {lang === 'si' ? item.titleSi : item.titleEn}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed text-[#F4F8FF]/75 ${
                      lang === 'si' ? 'font-sinhala' : ''
                    }`}
                  >
                    {lang === 'si' ? item.captionSi : item.captionEn}
                  </p>
                  <p className="mt-3 text-[11px] text-[#FFB65C]/85">
                    {lang === 'si' ? item.creditSi : item.creditEn}
                  </p>
                </div>
              </button>
            )
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeLightboxItem && activeLightboxItem.src && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'si' ? activeLightboxItem.titleSi : activeLightboxItem.titleEn}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#040B14]/95 p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-medium tabular-nums text-[#F4F8FF]/70">
              {lightboxIndex + 1} / {navigablePhotos.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-[#F4F8FF] hover:bg-white/15"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>

              <button
                type="button"
                aria-label={t.galleryClose}
                onClick={() => {
                  setLightboxIndex(null);
                  setZoomed(false);
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-[#F4F8FF] hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <button
              type="button"
              aria-label={t.galleryPrev}
              onClick={() => {
                setLightboxIndex(
                  (lightboxIndex - 1 + navigablePhotos.length) % navigablePhotos.length
                );
                setZoomed(false);
              }}
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#071525]/80 text-[#F4F8FF] hover:border-[#D4AF37]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={activeLightboxItem.src}
              alt={lang === 'si' ? activeLightboxItem.titleSi : activeLightboxItem.titleEn}
              referrerPolicy="no-referrer"
              className={`max-h-[72vh] w-auto rounded-2xl object-contain transition-transform duration-300 ${
                zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
              onClick={() => setZoomed((z) => !z)}
            />

            <button
              type="button"
              aria-label={t.galleryNext}
              onClick={() => {
                setLightboxIndex((lightboxIndex + 1) % navigablePhotos.length);
                setZoomed(false);
              }}
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#071525]/80 text-[#F4F8FF] hover:border-[#D4AF37]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto max-w-2xl text-center">
            <h3
              className={`text-lg font-semibold text-[#F4F8FF] ${
                lang === 'si' ? 'font-sinhala' : 'font-display'
              }`}
            >
              {lang === 'si' ? activeLightboxItem.titleSi : activeLightboxItem.titleEn}
            </h3>
            <p className={`mt-1 text-sm text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
              {lang === 'si' ? activeLightboxItem.captionSi : activeLightboxItem.captionEn}
            </p>
            <p className="mt-1.5 text-xs text-[#FFB65C]">
              {lang === 'si' ? activeLightboxItem.creditSi : activeLightboxItem.creditEn}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
