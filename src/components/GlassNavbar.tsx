import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Gamepad2, Menu, X } from 'lucide-react';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface GlassNavbarProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
  t: TranslationDictionary;
  activeSection: string;
  onOpenGamePage: () => void;
}

export default function GlassNavbar({
  lang,
  onToggleLanguage,
  t,
  activeSection,
  onOpenGamePage,
}: GlassNavbarProps) {
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const primaryLinks = [
    { href: '#home', id: 'home', label: t.navHome },
    { href: '#gallery', id: 'gallery', label: t.navGallery },
    { href: '#about', id: 'about', label: t.navAbout },
    { href: '#history', id: 'history', label: t.navHistory },
    { href: '#routes', id: 'routes', label: t.navRoutes },
  ];

  const secondaryLinks = [
    { href: '#films', id: 'films', label: t.navFilms },
    { href: '#nature', id: 'nature', label: t.navNature },
    { href: '#culture', id: 'culture', label: t.navCulture },
    { href: '#travel-guide', id: 'travel-guide', label: t.navGuide },
    { href: '#location-map', id: 'location-map', label: t.navMap },
  ];

  const handleNavClick = () => {
    setExploreOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 rounded-2xl liquid-glass px-4 py-2.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-sm sm:text-base font-semibold tracking-[0.16em] text-[#F4F8FF] hover:text-[#FFB65C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
        >
          {t.brandShort}
        </a>

        {/* Zone 2: Primary Nav Links + Explore Dropdown (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {primaryLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={handleNavClick}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'text-[#FFB65C]'
                    : 'text-[#F4F8FF]/85 hover:text-[#F4F8FF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-px bg-[#D4AF37]"
                  />
                )}
              </a>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={exploreOpen}
              onClick={() => setExploreOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 py-1 text-[#F4F8FF]/85 hover:text-[#FFB65C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <span>{t.navExplore}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  exploreOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {exploreOpen && (
              <div
                role="menu"
                className="liquid-glass-dark absolute right-0 mt-3 w-56 rounded-xl p-2 shadow-2xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    handleNavClick();
                    onOpenGamePage();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3.5 py-2 text-left text-sm font-medium text-[#FFB65C] hover:bg-[#D4AF37]/15 transition-colors whitespace-nowrap"
                >
                  <Gamepad2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.navGame}</span>
                </button>
                <div className="my-1 h-px bg-white/10" aria-hidden="true" />
                {secondaryLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    role="menuitem"
                    onClick={handleNavClick}
                    className={`block rounded-lg px-3.5 py-2 text-sm transition-colors whitespace-nowrap ${
                      activeSection === item.id
                        ? 'bg-[#D4AF37]/20 text-[#FFB65C]'
                        : 'text-[#F4F8FF]/85 hover:bg-white/10 hover:text-[#F4F8FF]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Language Switcher + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-lg border border-white/20 bg-[#071525]/70 p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#D4AF37] text-[#071525]'
                  : 'text-[#F4F8FF]/80 hover:text-[#F4F8FF]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('si')}
              aria-pressed={lang === 'si'}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 font-sinhala ${
                lang === 'si'
                  ? 'bg-[#D4AF37] text-[#071525]'
                  : 'text-[#F4F8FF]/80 hover:text-[#F4F8FF]'
              }`}
            >
              සිං
            </button>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#071525]/70 text-[#F4F8FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl liquid-glass-dark p-4 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {[...primaryLinks, ...secondaryLinks].map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={handleNavClick}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#D4AF37]/20 text-[#FFB65C]'
                    : 'text-[#F4F8FF]/90 hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                handleNavClick();
                onOpenGamePage();
              }}
              className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-2.5 text-sm font-semibold text-[#FFB65C]"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.navGame}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
