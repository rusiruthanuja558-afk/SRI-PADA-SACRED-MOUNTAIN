import { ExternalLink, Info } from 'lucide-react';
import { TRAVEL_GUIDE_CARDS } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface TravelGuideProps {
  lang: Language;
  t: TranslationDictionary;
}

const OFFICIAL_SOURCES = [
  {
    nameEn: 'Department of Meteorology, Sri Lanka',
    nameSi: 'ශ්‍රී ලංකා කාලගුණ විද්‍යා දෙපාර්තමේන්තුව',
    url: 'https://www.meteo.gov.lk/',
  },
  {
    nameEn: 'Sri Lanka Railways (Official Portal)',
    nameSi: 'ශ්‍රී ලංකා දුම්රිය සේවය',
    url: 'https://www.railway.gov.lk/',
  },
  {
    nameEn: 'Department of Wildlife Conservation',
    nameSi: 'වනජීවී සංරක්ෂණ දෙපාර්තමේන්තුව',
    url: 'https://www.dwc.gov.lk/',
  },
];

export default function TravelGuide({ lang, t }: TravelGuideProps) {
  return (
    <section
      id="travel-guide"
      className="bg-gradient-to-b from-[#102C46] to-[#071525] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            {t.guideEyebrow}
          </p>
          <h2
            className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
              lang === 'si' ? 'font-sinhala' : 'font-display'
            }`}
          >
            {t.guideTitle}
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed text-[#F4F8FF]/85 ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.guideLead}
          </p>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#FFB65C]/30 bg-[#071525]/80 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB65C]" aria-hidden="true" />
          <p className={`text-xs sm:text-sm leading-relaxed text-[#F4F8FF]/85 ${lang === 'si' ? 'font-sinhala' : ''}`}>
            {t.guideDynamicNotice}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TRAVEL_GUIDE_CARDS.map((card) => (
            <article
              key={card.id}
              className="rounded-3xl border border-white/12 bg-[#071525]/85 p-6 sm:p-7"
            >
              <h3
                className={`text-xl font-semibold text-[#FFB65C] ${
                  lang === 'si' ? 'font-sinhala' : 'font-display'
                }`}
              >
                {lang === 'si' ? card.titleSi : card.titleEn}
              </h3>

              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F4F8FF]/85">
                {(lang === 'si' ? card.pointsSi : card.pointsEn).map((pt, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-2.5 ${
                      lang === 'si' ? 'font-sinhala' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Official Sources */}
        <div className="mt-10 rounded-2xl border border-white/12 bg-[#0B1E33]/80 p-6">
          <h3
            className={`text-sm font-semibold uppercase tracking-widest text-[#D4AF37] ${
              lang === 'si' ? 'font-sinhala' : ''
            }`}
          >
            {t.guideOfficialLinksHeading}
          </h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {OFFICIAL_SOURCES.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-[#F4F8FF]"
              >
                <span className={lang === 'si' ? 'font-sinhala' : ''}>
                  {lang === 'si' ? src.nameSi : src.nameEn}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#FFB65C]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
