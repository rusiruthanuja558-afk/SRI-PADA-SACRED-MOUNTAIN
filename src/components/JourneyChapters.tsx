import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_CHAPTERS } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

gsap.registerPlugin(ScrollTrigger);

interface JourneyChaptersProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function JourneyChapters({ lang, t }: JourneyChaptersProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.journey-chapter-row');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              end: 'top 45%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#071525] via-[#091A2E] to-[#102C46] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            {t.journeyEyebrow}
          </p>
          <h2
            className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.journeyHeading}
          </h2>
        </div>

        {/* 6 Chapters */}
        <div className="mt-14 space-y-16 sm:space-y-24">
          {JOURNEY_CHAPTERS.map((ch, idx) => {
            const isReversed = idx % 2 === 1;
            const isSunrise = ch.theme === 'sunrise';
            const isNight = ch.theme === 'night';

            return (
              <article
                key={ch.id}
                className={`journey-chapter-row grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 rounded-3xl p-5 sm:p-8 border transition-colors ${
                  isSunrise
                    ? 'bg-gradient-to-br from-[#2B2014]/70 via-[#102C46]/70 to-[#071525]/85 border-[#FFB65C]/30'
                    : isNight
                    ? 'bg-[#050E1A]/90 border-white/10'
                    : 'bg-[#0D2137]/65 border-white/12'
                }`}
              >
                <div
                  className={`lg:col-span-7 flex flex-col overflow-hidden rounded-2xl bg-[#071525] border border-white/10 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="flex-1 overflow-hidden">
                    <img
                      src={ch.imageSrc}
                      alt={lang === 'si' ? ch.titleSi : ch.titleEn}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-64 sm:h-80 lg:h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <p className="border-t border-white/10 bg-[#050E1A]/90 px-4 py-2 text-[11px] text-[#F4F8FF]/65">
                    {lang === 'si' ? ch.imageCreditSi : ch.imageCreditEn}
                  </p>
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col justify-between py-2 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#FFB65C]">
                      <span>
                        {t.journeyChapterLabel} {ch.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {lang === 'si' ? ch.metricLabelSi : ch.metricLabelEn}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 text-2xl sm:text-3xl font-semibold text-[#F4F8FF] ${
                        lang === 'si' ? 'font-sinhala' : 'font-display'
                      }`}
                    >
                      {lang === 'si' ? ch.titleSi : ch.titleEn}
                    </h3>

                    <p
                      className={`mt-4 text-base leading-relaxed text-[#F4F8FF]/85 ${
                        lang === 'si' ? 'font-sinhala' : ''
                      }`}
                    >
                      {lang === 'si' ? ch.bodySi : ch.bodyEn}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-5 flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#F4F8FF]/60">
                      {lang === 'si' ? ch.metricLabelSi : ch.metricLabelEn}
                    </span>
                    <span className="font-display text-xl font-semibold tabular-nums text-[#D4AF37]">
                      {ch.metricValue}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Chapter 06 Sunrise Culmination Banner */}
        <div className="mt-20 rounded-3xl border border-[#FFB65C]/35 bg-gradient-to-r from-[#071525] via-[#261E16] to-[#102C46] px-6 py-12 sm:px-12 sm:py-16 text-center shadow-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#FFB65C]">
            06 · {lang === 'si' ? 'සමනල ගිර මත අරුණෝදය' : 'IRA SEWAYA'}
          </p>
          <h3
            className={`mt-4 text-balance text-2xl sm:text-4xl md:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display tracking-wider'
            }`}
          >
            {t.sunriseBannerTitle}
          </h3>
          <p
            className={`mx-auto mt-4 max-w-2xl text-base text-[#F4F8FF]/85 ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.sunriseBannerSubtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
