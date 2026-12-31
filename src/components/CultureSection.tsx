import { CULTURAL_TRADITIONS } from '../data/sriPadaData';
import { MEDIA_ASSETS } from '../config/media';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface CultureSectionProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function CultureSection({ lang, t }: CultureSectionProps) {
  return (
    <section
      id="culture"
      className="bg-gradient-to-b from-[#071525] to-[#102C46] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              {t.cultureEyebrow}
            </p>
            <h2
              className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
                lang === 'si' ? 'font-sinhala' : 'font-display'
              }`}
            >
              {t.cultureTitle}
            </h2>
            <p
              className={`mt-4 max-w-2xl text-base leading-relaxed text-[#F4F8FF]/85 ${
                lang === 'si' ? 'font-sinhala' : ''
              }`}
            >
              {t.cultureLead}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CULTURAL_TRADITIONS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#D4AF37]/25 bg-[#071525]/70 p-5"
                >
                  <h3
                    className={`text-lg font-semibold text-[#FFB65C] ${
                      lang === 'si' ? 'font-sinhala' : 'font-display'
                    }`}
                  >
                    {lang === 'si' ? item.titleSi : item.titleEn}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed text-[#F4F8FF]/85 ${
                      lang === 'si' ? 'font-sinhala' : ''
                    }`}
                  >
                    {lang === 'si' ? item.bodySi : item.bodyEn}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-[#071525] flex flex-col">
            <div className="flex-1 overflow-hidden">
              <img
                src={MEDIA_ASSETS.pilgrimageSteps.src!}
                alt={
                  lang === 'si'
                    ? MEDIA_ASSETS.pilgrimageSteps.altSi
                    : MEDIA_ASSETS.pilgrimageSteps.altEn
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-72 sm:h-96 lg:h-full w-full object-cover"
              />
            </div>
            <p className="border-t border-white/10 bg-[#050E1A]/90 px-4 py-2.5 text-[11px] text-[#F4F8FF]/70">
              {lang === 'si'
                ? MEDIA_ASSETS.pilgrimageSteps.creditSi
                : MEDIA_ASSETS.pilgrimageSteps.creditEn}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
