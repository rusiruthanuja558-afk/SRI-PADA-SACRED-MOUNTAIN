import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Gamepad2,
  Keyboard,
  Loader2,
  Maximize2,
  Minimize2,
  Play,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../config/media';
import type { Language, TranslationDictionary } from '../i18n/translations';
import { SRI_PADA_GAME_URL } from '../utils/mountainMath';

interface SriPadaGameSectionProps {
  lang: Language;
  t: TranslationDictionary;
  onOpenGamePage: () => void;
}

/**
 * Main-page showcase section linking into the dedicated Sri Pada 1600 Play Game page.
 */
export function SriPadaGameSection({ lang, t, onOpenGamePage }: SriPadaGameSectionProps) {
  return (
    <section
      id="sripada-1600"
      className="bg-gradient-to-b from-[#0B1E33] to-[#071525] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            {t.gameEyebrow}
          </p>
          <h2
            className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.gameTitle}
          </h2>
          <p
            className={`mt-3 text-base text-[#FFB65C] ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.gameSubtitle}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#050E1A] shadow-2xl grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative lg:col-span-6 min-h-[280px] sm:min-h-[380px] flex flex-col">
            <div className="flex-1 overflow-hidden">
              <img
                src={MEDIA_ASSETS.nightPilgrimage.src!}
                alt={
                  lang === 'si'
                    ? MEDIA_ASSETS.nightPilgrimage.altSi
                    : MEDIA_ASSETS.nightPilgrimage.altEn
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="border-t border-white/10 bg-[#050E1A] px-4 py-2 text-[11px] text-[#F4F8FF]/65">
              {lang === 'si'
                ? MEDIA_ASSETS.nightPilgrimage.creditSi
                : MEDIA_ASSETS.nightPilgrimage.creditEn}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 bg-[#071525]">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
                {t.gameReadyBadge}
              </p>
              <p
                className={`mt-4 text-sm sm:text-base leading-relaxed text-[#F4F8FF]/85 ${
                  lang === 'si' ? 'font-sinhala' : ''
                }`}
              >
                {t.gameIntro}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#0B1E33] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FFB65C]">
                    <Keyboard className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className={lang === 'si' ? 'font-sinhala' : ''}>{t.gameKeyboardTitle}</span>
                  </div>
                  <p className={`mt-2 text-xs leading-relaxed text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {t.gameKeyboardNote}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B1E33] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#87CEEB]">
                    <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className={lang === 'si' ? 'font-sinhala' : ''}>{t.gameTouchTitle}</span>
                  </div>
                  <p className={`mt-2 text-xs leading-relaxed text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {t.gameTouchNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenGamePage}
                  className="liquid-btn-gold inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t.gameOpenPageBtn}</span>
                </button>

                <a
                  href={SRI_PADA_GAME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-[#F4F8FF] whitespace-nowrap shrink-0"
                >
                  <span>{t.gameOpenOriginalBtn}</span>
                  <ExternalLink className="h-4 w-4 text-[#FFB65C]" aria-hidden="true" />
                </a>
              </div>

              <p className={`text-xs text-[#F4F8FF]/70 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                {t.gameCreatorCredit}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SriPadaGamePageProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  onBackToWebsite: () => void;
}

/**
 * Dedicated "Sri Pada 1600 – Play Game" full-page experience inside the website.
 * Loads the live iframe from https://sripada1600.online/ ONLY when the visitor presses Play Game.
 */
export function SriPadaGamePage({
  lang,
  onToggleLanguage,
  t,
  onBackToWebsite,
}: SriPadaGamePageProps) {
  const [hasPressedPlay, setHasPressedPlay] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (stageRef.current?.requestFullscreen) {
          await stageRef.current.requestFullscreen();
        }
      } catch {
        // CSS fixed fullscreen fallback already active
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore exit error
      }
    }
  };

  return (
    <div
      data-testid="sripada-1600-page"
      className="min-h-screen flex flex-col bg-[#040B14] text-[#F4F8FF]"
    >
      {/* Dedicated Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#071525]/95 backdrop-blur-md px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToWebsite}
            className="liquid-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium text-[#F4F8FF] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 text-[#FFB65C]" aria-hidden="true" />
            <span>{t.gameBackBtn}</span>
          </button>

          <h1
            className={`hidden md:block text-sm font-semibold tracking-wider text-[#D4AF37] whitespace-nowrap ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.gameTitle}
          </h1>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center rounded-lg border border-white/20 bg-[#040B14] p-0.5"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  lang === 'en' ? 'bg-[#D4AF37] text-[#071525]' : 'text-[#F4F8FF]/80'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('si')}
                aria-pressed={lang === 'si'}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap font-sinhala ${
                  lang === 'si' ? 'bg-[#D4AF37] text-[#071525]' : 'text-[#F4F8FF]/80'
                }`}
              >
                සිං
              </button>
            </div>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium text-[#F4F8FF] hover:bg-white/15 whitespace-nowrap shrink-0"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.gameExitFullscreenBtn}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.gameFullscreenBtn}</span>
                </>
              )}
            </button>

            <a
              href={SRI_PADA_GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn-gold inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">{t.gameOpenOriginalBtn}</span>
              <span className="sm:hidden">sripada1600.online</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Play Viewport Container */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-8">
        <div
          ref={stageRef}
          className={`relative overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#050E1A] shadow-2xl ${
            isFullscreen ? 'fixed inset-0 z-50 rounded-none border-0 flex flex-col' : 'flex-1 min-h-[540px] sm:min-h-[620px] flex flex-col'
          }`}
        >
          {isFullscreen && (
            <div className="flex items-center justify-between border-b border-white/15 bg-[#071525] px-4 py-2.5">
              <button
                type="button"
                onClick={onBackToWebsite}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-1.5 text-xs text-[#F4F8FF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.gameBackBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs text-[#F4F8FF]"
              >
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.gameExitFullscreenBtn}</span>
              </button>
            </div>
          )}

          {hasPressedPlay ? (
            <div className="relative flex flex-1 flex-col bg-[#040B14]">
              {!iframeLoaded && (
                <div
                  role="status"
                  aria-live="polite"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#040B14]/90 p-6 text-center"
                >
                  <Loader2 className="h-9 w-9 animate-spin text-[#D4AF37]" aria-hidden="true" />
                  <p className={`mt-4 text-sm font-medium text-[#F4F8FF] ${lang === 'si' ? 'font-sinhala' : ''}`}>
                    {t.gameLoadingText}
                  </p>
                </div>
              )}

              <iframe
                title="Sri Pada 1600"
                src={SRI_PADA_GAME_URL}
                onLoad={() => setIframeLoaded(true)}
                allow="fullscreen; gamepad"
                className="flex-1 h-full min-h-[540px] w-full border-0"
              />
            </div>
          ) : (
            /* Pre-launch screen: iframe stays unmounted until Play Game is pressed */
            <div className="relative flex flex-1 flex-col items-center justify-center p-6 sm:p-12 text-center">
              <img
                src={MEDIA_ASSETS.nightPilgrimage.src!}
                alt={
                  lang === 'si'
                    ? MEDIA_ASSETS.nightPilgrimage.altSi
                    : MEDIA_ASSETS.nightPilgrimage.altEn
                }
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040B14] via-[#071525]/80 to-[#040B14]/90" />

              <div className="relative z-10 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                  {t.gameReadyBadge}
                </p>
                <h2
                  className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
                    lang === 'si' ? 'font-sinhala' : 'font-display'
                  }`}
                >
                  {t.gameTitle}
                </h2>
                <p
                  className={`mt-4 text-sm sm:text-base leading-relaxed text-[#F4F8FF]/85 ${
                    lang === 'si' ? 'font-sinhala' : ''
                  }`}
                >
                  {t.gameSubtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIframeLoaded(false);
                      setHasPressedPlay(true);
                    }}
                    className="liquid-btn-gold inline-flex items-center gap-2.5 rounded-xl px-8 py-4 text-base font-semibold whitespace-nowrap shrink-0"
                  >
                    <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                    <span>{t.gamePlayBtn}</span>
                  </button>

                  <a
                    href={SRI_PADA_GAME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-btn inline-flex items-center gap-2 rounded-xl px-5 py-4 text-sm font-medium text-[#F4F8FF] whitespace-nowrap shrink-0"
                  >
                    <span>{t.gameOpenOriginalBtn}</span>
                    <ExternalLink className="h-4 w-4 text-[#FFB65C]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Authentic Controls & Attribution Strip Below Game Frame */}
        <section
          aria-label={t.gameControlsHeading}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-white/12 bg-[#071525] p-5 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FFB65C]">
              <Keyboard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className={lang === 'si' ? 'font-sinhala' : ''}>{t.gameKeyboardTitle}</span>
            </div>
            <p className={`mt-1.5 text-xs leading-relaxed text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
              {t.gameKeyboardNote}
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#87CEEB]">
              <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className={lang === 'si' ? 'font-sinhala' : ''}>{t.gameTouchTitle}</span>
            </div>
            <p className={`mt-1.5 text-xs leading-relaxed text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
              {t.gameTouchNote}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-2 border-t border-white/10 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
            <div className="flex items-start gap-2 text-xs text-[#F4F8FF]/75">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37] mt-0.5" aria-hidden="true" />
              <p className={`leading-relaxed ${lang === 'si' ? 'font-sinhala' : ''}`}>
                {t.gameCreatorCredit}
              </p>
            </div>
            <p className={`text-[11px] leading-relaxed text-[#F4F8FF]/60 ${lang === 'si' ? 'font-sinhala' : ''}`}>
              {t.gameEmbedNotice}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
