import { useEffect, useState } from 'react';
import AboutSriPada from './components/AboutSriPada';
import CinematicIntro, { shouldSkipIntroInitially } from './components/CinematicIntro';
import CultureSection from './components/CultureSection';
import Footer from './components/Footer';
import GlassNavbar from './components/GlassNavbar';
import InteractiveMap from './components/InteractiveMap';
import JourneyChapters from './components/JourneyChapters';
import NatureSection from './components/NatureSection';
import PhotoGallery from './components/PhotoGallery';
import RouteExplorer from './components/RouteExplorer';
import SacredHistory from './components/SacredHistory';
import { SriPadaGamePage, SriPadaGameSection } from './components/SriPadaGame';
import TravelGuide from './components/TravelGuide';
import VideoHero from './components/VideoHero';
import VideoTheatre from './components/VideoTheatre';
import { TRANSLATIONS, type Language } from './i18n/translations';

const LANG_STORAGE_KEY = 'sripada_lang_v1';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'si' ? 'si' : 'en';
  } catch {
    return 'en';
  }
}

function isGamePageInitially(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('page') === 'sripada-1600' || window.location.hash === '#play-sripada-1600';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroInitially());
  const [activePage, setActivePage] = useState<'main' | 'game'>(() =>
    isGamePageInitially() ? 'game' : 'main'
  );
  const [activeSection, setActiveSection] = useState<string>('home');

  const t = TRANSLATIONS[lang];

  const handleToggleLanguage = (nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage error
    }
    document.documentElement.lang = nextLang === 'si' ? 'si' : 'en';
  };

  const openGamePage = () => {
    setShowIntro(false);
    setActivePage('game');
    if (typeof window !== 'undefined') {
      window.history.pushState({ page: 'game' }, '', '#play-sripada-1600');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const backToWebsite = () => {
    setActivePage('main');
    if (typeof window !== 'undefined') {
      window.history.pushState({ page: 'main' }, '', '#sripada-1600');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'si' ? 'si' : 'en';
  }, [lang]);

  useEffect(() => {
    const onHashOrPop = () => {
      setActivePage(isGamePageInitially() ? 'game' : 'main');
    };
    window.addEventListener('popstate', onHashOrPop);
    window.addEventListener('hashchange', onHashOrPop);
    return () => {
      window.removeEventListener('popstate', onHashOrPop);
      window.removeEventListener('hashchange', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    if (activePage !== 'main') return;

    const sectionIds = [
      'home',
      'journey',
      'gallery',
      'about',
      'history',
      'routes',
      'location-map',
      'sripada-1600',
      'films',
      'nature',
      'culture',
      'travel-guide',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activePage]);

  if (activePage === 'game') {
    return (
      <div data-lang={lang} data-state="game-page">
        <SriPadaGamePage
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
          t={t}
          onBackToWebsite={backToWebsite}
        />
      </div>
    );
  }

  return (
    <div
      data-lang={lang}
      data-state={showIntro ? 'intro' : 'ready'}
      className="min-h-screen bg-[#071525] text-[#F4F8FF]"
    >
      {showIntro && (
        <CinematicIntro
          lang={lang}
          t={t}
          onComplete={() => setShowIntro(false)}
        />
      )}

      <GlassNavbar
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        t={t}
        activeSection={activeSection}
        onOpenGamePage={openGamePage}
      />

      <main>
        <VideoHero lang={lang} t={t} onOpenGamePage={openGamePage} />
        <JourneyChapters lang={lang} t={t} />
        <PhotoGallery lang={lang} t={t} />
        <AboutSriPada lang={lang} t={t} />
        <SacredHistory lang={lang} t={t} />
        <RouteExplorer lang={lang} t={t} />
        <InteractiveMap lang={lang} t={t} />
        <SriPadaGameSection lang={lang} t={t} onOpenGamePage={openGamePage} />
        <VideoTheatre lang={lang} t={t} />
        <NatureSection lang={lang} t={t} />
        <CultureSection lang={lang} t={t} />
        <TravelGuide lang={lang} t={t} />
      </main>

      <Footer lang={lang} t={t} />
    </div>
  );
}
