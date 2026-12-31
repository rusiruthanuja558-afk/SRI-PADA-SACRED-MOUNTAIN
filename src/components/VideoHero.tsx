import { useEffect, useRef } from 'react';
import { ArrowDown, Camera, Compass, Film, Gamepad2 } from 'lucide-react';
import { HERO_VIDEO_CONFIG, MEDIA_ASSETS } from '../config/media';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface VideoHeroProps {
  lang: Language;
  t: TranslationDictionary;
  onOpenGamePage: () => void;
}

export default function VideoHero({ lang, t, onOpenGamePage }: VideoHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Pause muted hero video automatically when scrolled off-screen
  useEffect(() => {
    const videoEl = videoRef.current;
    const sectionEl = sectionRef.current;
    if (!videoEl || !sectionEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          void videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#071525] pt-20 pb-16"
    >
      {/* Background Video (strictly muted) or Real Sri Pada Sunrise Photograph */}
      <div className="absolute inset-0">
        {HERO_VIDEO_CONFIG.mp4Url ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_VIDEO_CONFIG.posterSrc}
            className="h-full w-full object-cover"
          >
            <source src={HERO_VIDEO_CONFIG.mp4Url} type="video/mp4" />
          </video>
        ) : (
          <img
            src={HERO_VIDEO_CONFIG.posterSrc}
            alt={
              lang === 'si'
                ? MEDIA_ASSETS.sunriseSummit.altSi
                : MEDIA_ASSETS.sunriseSummit.altEn
            }
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover scale-[1.03] transition-transform duration-[12000ms] ease-out"
          />
        )}

        {/* Layered Mist Drift */}
        <div
          aria-hidden="true"
          className="animate-mist pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 65%, rgba(244,248,255,0.14) 0%, rgba(16,44,70,0) 70%)',
          }}
        />

        {/* Measured Scrim for 4.5:1+ contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071525]/80 via-[#071525]/45 to-[#071525]" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#FFB65C]">
          RIXORA STUDIO · 2,243 M · 6.8096° N, 80.4994° E
        </p>

        <h1
          className={`mt-5 text-balance font-semibold tracking-wide text-[#F4F8FF] ${
            lang === 'si'
              ? 'font-sinhala text-4xl sm:text-5xl md:text-6xl'
              : 'font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.1em]'
          }`}
        >
          {t.heroTitle}
        </h1>

        <p
          className={`mt-3 text-balance font-medium text-[#FFB65C] ${
            lang === 'si'
              ? 'font-sinhala text-lg sm:text-2xl'
              : 'font-display text-lg sm:text-2xl tracking-[0.26em]'
          }`}
        >
          {t.heroSubtitle}
        </p>

        <p
          className={`mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F4F8FF]/90 ${
            lang === 'si' ? 'font-sinhala' : ''
          }`}
        >
          {t.heroTagline}
        </p>

        {/* Primary & Secondary Liquid Glass Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="#journey"
            className="liquid-btn-gold inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F4F8FF]"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{t.heroBtnJourney}</span>
          </a>

          <a
            href="#gallery"
            className="liquid-btn inline-flex items-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-medium text-[#F4F8FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            <Camera className="h-4 w-4 text-[#FFB65C]" aria-hidden="true" />
            <span>{t.heroBtnExplore}</span>
          </a>

          <a
            href="#films"
            className="liquid-btn inline-flex items-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-medium text-[#F4F8FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            <Film className="h-4 w-4 text-[#87CEEB]" aria-hidden="true" />
            <span>{t.heroBtnFilm}</span>
          </a>

          <button
            type="button"
            onClick={onOpenGamePage}
            className="liquid-btn inline-flex items-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-medium text-[#F4F8FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            <Gamepad2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>{t.heroBtnGame}</span>
          </button>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#journey"
          aria-label={t.heroScrollHint}
          className="mt-14 inline-flex flex-col items-center gap-2 text-xs text-[#F4F8FF]/75 hover:text-[#FFB65C] transition-colors"
        >
          <span className={lang === 'si' ? 'font-sinhala' : ''}>{t.heroScrollHint}</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[#D4AF37]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
