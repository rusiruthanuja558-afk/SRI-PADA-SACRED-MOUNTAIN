import { MEDIA_ASSETS } from '../config/media';
import { FAITH_TRADITIONS } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface AboutSriPadaProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function AboutSriPada({ lang, t }: AboutSriPadaProps) {
  return (
    <section
      id="about"
      className="bg-gradient-to-b from-[#071525] to-[#0B1E33] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                {t.aboutEyebrow}
              </p>
              <h2
                className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
                  lang === 'si' ? 'font-sinhala' : 'font-display'
                }`}
              >
                {t.aboutTitle}
              </h2>
              <p
                className={`mt-5 max-w-prose text-base leading-relaxed text-[#F4F8FF]/85 ${
                  lang === 'si' ? 'font-sinhala' : ''
                }`}
              >
                {t.aboutLead}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-[#102C46]/45 p-5">
              <p
                className={`text-sm leading-relaxed text-[#F4F8FF]/85 ${
                  lang === 'si' ? 'font-sinhala' : ''
                }`}
              >
                {t.aboutDistinctionNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-white/15 bg-[#071525] flex flex-col">
            <div className="flex-1 overflow-hidden">
              <img
                src={MEDIA_ASSETS.summitCourtyard.src!}
                alt={
                  lang === 'si'
                    ? MEDIA_ASSETS.summitCourtyard.altSi
                    : MEDIA_ASSETS.summitCourtyard.altEn
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-72 sm:h-96 lg:h-full w-full object-cover"
              />
            </div>
            <p className="border-t border-white/10 bg-[#050E1A]/90 px-4 py-2.5 text-[11px] text-[#F4F8FF]/70">
              {lang === 'si'
                ? MEDIA_ASSETS.summitCourtyard.creditSi
                : MEDIA_ASSETS.summitCourtyard.creditEn}
            </p>
          </div>
        </div>

        {/* Multi-Faith Traditions Grid */}
        <div className="mt-16">
          <h3
            className={`text-xl sm:text-2xl font-semibold text-[#FFB65C] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.aboutTraditionsHeading}
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {FAITH_TRADITIONS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-white/12 bg-[#0E243C]/70 p-6 transition-colors hover:border-[#D4AF37]/40"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#D4AF37]">
                  <span>{lang === 'si' ? item.traditionSi : item.traditionEn}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F4F8FF]/70">
                    {lang === 'si' ? item.sacredNameSi : item.sacredNameEn}
                  </span>
                </div>

                <h4
                  className={`mt-2.5 text-xl font-semibold text-[#F4F8FF] ${
                    lang === 'si' ? 'font-sinhala' : 'font-display'
                  }`}
                >
                  {lang === 'si' ? item.sacredNameSi : item.sacredNameEn}
                </h4>

                <p
                  className={`mt-3 text-sm leading-relaxed text-[#F4F8FF]/85 ${
                    lang === 'si' ? 'font-sinhala' : ''
                  }`}
                >
                  {lang === 'si' ? item.descriptionSi : item.descriptionEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
