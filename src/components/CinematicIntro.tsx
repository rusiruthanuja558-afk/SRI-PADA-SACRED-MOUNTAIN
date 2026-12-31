import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/media';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface CinematicIntroProps {
  lang: Language;
  t: TranslationDictionary;
  onComplete: () => void;
}

const INTRO_STORAGE_KEY = 'sripada_intro_seen_v1';

export function shouldSkipIntroInitially(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // Ignore storage restriction
  }
}

export default function CinematicIntro({ lang, t, onComplete }: CinematicIntroProps) {
  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5>(1);

  useEffect(() => {
    const timers: number[] = [];
    timers.push(window.setTimeout(() => setScene(2), 1300));
    timers.push(window.setTimeout(() => setScene(3), 2700));
    timers.push(window.setTimeout(() => setScene(4), 4100));
    timers.push(window.setTimeout(() => setScene(5), 5400));
    timers.push(
      window.setTimeout(() => {
        markIntroSeen();
        onComplete();
      }, 6100)
    );
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete]);

  const handleSkip = () => {
    markIntroSeen();
    onComplete();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.brandFull}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#040B14] transition-opacity duration-700 ${
        scene === 5 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Scene 2+ atmospheric mountain backdrop */}
      <div
        className={`absolute inset-0 transition-all duration-[1800ms] ease-out ${
          scene >= 2 ? 'opacity-45 scale-105' : 'opacity-0 scale-100'
        }`}
      >
        <img
          src={MEDIA_ASSETS.nightPilgrimage.src!}
          alt={lang === 'si' ? MEDIA_ASSETS.nightPilgrimage.altSi : MEDIA_ASSETS.nightPilgrimage.altEn}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040B14]/85 via-[#071525]/55 to-[#040B14]" />
      </div>

      {/* Golden ambient radial sweep */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          scene >= 3 ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(212,175,55,0.16) 0%, rgba(7,21,37,0) 62%)',
        }}
      />

      {/* Central typography choreography */}
      <div className="relative z-10 flex max-w-3xl flex-col items-center px-6 text-center">
        {/* Scene 1: RIXORA STUDIO PRESENTS */}
        <div
          className={`transition-all duration-1000 ${
            scene === 1
              ? 'opacity-100 translate-y-0'
              : scene >= 2
              ? 'opacity-80 -translate-y-4'
              : 'opacity-0 translate-y-3'
          }`}
        >
          <p className="font-display text-sm sm:text-base tracking-[0.38em] text-[#D4AF37]">
            RIXORA STUDIO
          </p>
          <p className="mt-2 text-xs tracking-[0.3em] text-[#F4F8FF]/70">
            {t.presents}
          </p>
        </div>

        {/* Scene 3: SRI PADA SACRED MOUNTAIN */}
        <div
          className={`mt-8 transition-all duration-1000 ${
            scene >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold tracking-[0.12em] text-[#F4F8FF]">
            SRI PADA
          </h1>
          <p className="mt-2 font-display text-sm sm:text-lg tracking-[0.28em] text-[#FFB65C]">
            SACRED MOUNTAIN
          </p>
        </div>

        {/* Scene 4: Sinhala Title */}
        <div
          className={`mt-6 transition-all duration-1000 ${
            scene >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="font-sinhala text-xl sm:text-2xl font-medium text-[#F4F8FF]/95">
            ශ්‍රී පාදස්ථානය
          </p>
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="liquid-btn fixed bottom-8 right-8 z-20 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-[#F4F8FF] focus-visible:outline-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
      >
        <span>{t.skipIntro}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
