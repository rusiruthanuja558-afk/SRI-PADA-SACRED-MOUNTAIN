import { MEDIA_ASSETS } from '../config/media';
import { NATURE_SPECIES } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface NatureSectionProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function NatureSection({ lang, t }: NatureSectionProps) {
  return (
    <section
      id="nature"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B1E33] via-[#0D2E29] to-[#071525] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-white/15 bg-[#071525] flex flex-col">
            <div className="flex-1 overflow-hidden">
              <img
                src={MEDIA_ASSETS.cloudForest.src!}
                alt={
                  lang === 'si'
                    ? MEDIA_ASSETS.cloudForest.altSi
                    : MEDIA_ASSETS.cloudForest.altEn
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-72 sm:h-96 lg:h-full w-full object-cover"
              />
            </div>
            <p className="border-t border-white/10 bg-[#050E1A]/90 px-4 py-2.5 text-[11px] text-[#F4F8FF]/70">
              {lang === 'si'
                ? MEDIA_ASSETS.cloudForest.creditSi
                : MEDIA_ASSETS.cloudForest.creditEn}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#87CEEB]">
                {t.natureEyebrow}
              </p>
              <h2
                className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
                  lang === 'si' ? 'font-sinhala' : 'font-display'
                }`}
              >
                {t.natureTitle}
              </h2>
              <p
                className={`mt-4 text-base leading-relaxed text-[#F4F8FF]/85 ${
                  lang === 'si' ? 'font-sinhala' : ''
                }`}
              >
                {t.natureLead}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {NATURE_SPECIES.map((sp) => (
                <article
                  key={sp.id}
                  className="rounded-2xl border border-white/12 bg-[#071525]/75 p-5"
                >
                  <p className="text-xs font-medium text-[#87CEEB]">
                    {lang === 'si' ? sp.typeSi : sp.typeEn}
                  </p>
                  <h3
                    className={`mt-1.5 text-lg font-semibold text-[#F4F8FF] ${
                      lang === 'si' ? 'font-sinhala' : 'font-display'
                    }`}
                  >
                    {lang === 'si' ? sp.commonSi : sp.commonEn}
                  </h3>
                  <p className="mt-0.5 text-xs italic text-[#FFB65C]/85">
                    {sp.scientificName}
                  </p>
                  <p
                    className={`mt-2.5 text-xs leading-relaxed text-[#F4F8FF]/80 ${
                      lang === 'si' ? 'font-sinhala' : ''
                    }`}
                  >
                    {lang === 'si' ? sp.noteSi : sp.noteEn}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
