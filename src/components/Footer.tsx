import { ArrowUp, ExternalLink } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/media';
import type { Language, TranslationDictionary } from '../i18n/translations';
import { RIXORA_STUDIO_URL } from '../utils/mountainMath';

interface FooterProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function Footer({ lang, t }: FooterProps) {
  const links = [
    { href: '#home', label: t.navHome },
    { href: '#history', label: t.navHistory },
    { href: '#routes', label: t.navRoutes },
    { href: '#gallery', label: t.navGallery },
    { href: '#films', label: t.navFilms },
    { href: '#sripada-1600', label: t.navGame },
    { href: '#travel-guide', label: t.navGuide },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-[#050E1A]">
      {/* Panoramic Sunrise Background */}
      <div className="absolute inset-0">
        <img
          src={MEDIA_ASSETS.sunriseSummit.src!}
          alt={
            lang === 'si'
              ? MEDIA_ASSETS.sunriseSummit.altSi
              : MEDIA_ASSETS.sunriseSummit.altEn
          }
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050E1A] via-[#071525]/85 to-[#071525]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              className={`text-2xl sm:text-3xl font-semibold text-[#F4F8FF] ${
                lang === 'si' ? 'font-sinhala' : 'font-display tracking-wider'
              }`}
            >
              {t.footerTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#FFB65C] font-sinhala">
              {t.footerSub}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="liquid-btn inline-flex items-center gap-2 self-start rounded-xl px-4 py-2.5 text-xs font-medium text-[#F4F8FF] whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span className={lang === 'si' ? 'font-sinhala' : ''}>
              {t.footerBackToTop}
            </span>
          </button>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-y border-white/10 py-5 text-sm"
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#F4F8FF]/80 hover:text-[#FFB65C] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={RIXORA_STUDIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D4AF37] hover:text-[#FFB65C] transition-colors"
          >
            <span className={lang === 'si' ? 'font-sinhala' : ''}>{t.footerCredit}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <p className={`max-w-xl text-xs leading-relaxed text-[#F4F8FF]/65 ${lang === 'si' ? 'font-sinhala' : ''}`}>
            {t.footerAttributionNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
