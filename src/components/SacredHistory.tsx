import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HISTORY_MILESTONES } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

gsap.registerPlugin(ScrollTrigger);

interface SacredHistoryProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function SacredHistory({ lang, t }: SacredHistoryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.history-milestone-card');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.4, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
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
      id="history"
      ref={sectionRef}
      className="bg-gradient-to-b from-[#0B1E33] to-[#071525] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            {t.historyEyebrow}
          </p>
          <h2
            className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.historyTitle}
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed text-[#F4F8FF]/80 ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.historyLead}
          </p>
        </div>

        {/* Vertical Golden Timeline */}
        <div className="relative mt-14 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 sm:left-4 w-px bg-gradient-to-b from-[#D4AF37] via-[#FFB65C]/60 to-[#D4AF37]/20"
          />

          <div className="space-y-8">
            {HISTORY_MILESTONES.map((milestone) => (
              <article
                key={milestone.id}
                className="history-milestone-card relative rounded-2xl border border-white/12 bg-[#0D2137]/80 p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[37px] top-7 h-3 w-3 rounded-full border-2 border-[#D4AF37] bg-[#071525]"
                />

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#FFB65C]">
                  <span className="font-semibold tabular-nums">
                    {lang === 'si' ? milestone.eraLabelSi : milestone.eraLabelEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F4F8FF]/65">
                    {lang === 'si' ? milestone.sourceNoteSi : milestone.sourceNoteEn}
                  </span>
                </div>

                <h3
                  className={`mt-2.5 text-xl sm:text-2xl font-semibold text-[#F4F8FF] ${
                    lang === 'si' ? 'font-sinhala' : 'font-display'
                  }`}
                >
                  {lang === 'si' ? milestone.titleSi : milestone.titleEn}
                </h3>

                <p
                  className={`mt-3 text-sm sm:text-base leading-relaxed text-[#F4F8FF]/85 ${
                    lang === 'si' ? 'font-sinhala' : ''
                  }`}
                >
                  {lang === 'si' ? milestone.detailSi : milestone.detailEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
