import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { Lang, PageId, Theme } from './types/studio';
import { TRANSLATIONS } from './data/translations';
import { KALI_LOGO_SRC } from './data/studioData';
import {
  getPageFromPath,
  getPageTransitionDirection,
  getPathFromPage,
  getVisualSlideDirection,
  toggleFavoriteId,
  type TransitionDirection,
} from './utils/studioLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { SplashScreen } from './components/SplashScreen';
import { EspressoCursorGlow } from './components/EspressoCursorGlow';

const SystemsSection = lazy(() =>
  import('./components/SystemsSection').then((m) => ({ default: m.SystemsSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const AwardsSection = lazy(() =>
  import('./components/AwardsSection').then((m) => ({ default: m.AwardsSection }))
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const StatsAndCtaBanner = lazy(() =>
  import('./components/StatsAndCtaBanner').then((m) => ({ default: m.StatsAndCtaBanner }))
);

const STORAGE_FAVS_KEY = 'kali_studio_favorites';
const STORAGE_THEME_KEY = 'kali_studio_theme';
const STORAGE_LANG_KEY = 'kali_studio_lang';
const EXIT_DURATION_MS = 190;
const ENTER_DURATION_MS = 420;

type TransitionPhase = 'idle' | 'exiting' | 'entering';

export default function App() {
  const initialPage: PageId =
    typeof window !== 'undefined' ? getPageFromPath(window.location.pathname) : 'home';

  const [activePage, setActivePage] = useState<PageId>(initialPage);
  const [navHighlightPage, setNavHighlightPage] = useState<PageId>(initialPage);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionDir, setTransitionDir] = useState<TransitionDirection>('forward');
  const [transitionRunId, setTransitionRunId] = useState<number>(0);

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (stored === 'en' || stored === 'ku' || stored === 'ar') return stored;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (stored === 'dark' || stored === 'light') return stored;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const [prefilledTopic, setPrefilledTopic] = useState<string>('');
  const [splashRevealed, setSplashRevealed] = useState<boolean>(false);
  const handleSplashReveal = useCallback(() => setSplashRevealed(true), []);

  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_FAVS_KEY);
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });

  const copy = TRANSLATIONS[lang];
  const isRtl = copy.dir === 'rtl';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = copy.dir;
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [copy.dir, lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota failures
    }
  }, [favorites]);

  useEffect(() => {
    const handlePopState = () => {
      const page = getPageFromPath(window.location.pathname);
      setActivePage(page);
      setNavHighlightPage(page);
      setTransitionPhase('idle');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (enterTimerRef.current !== null) window.clearTimeout(enterTimerRef.current);
    };
  }, []);

  const syncHistoryPath = (nextPage: PageId) => {
    try {
      const targetPath = getPathFromPage(nextPage);
      const search = window.location.search || '';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page: nextPage }, '', `${targetPath}${search}`);
      }
    } catch {
      // ignore restricted history environments
    }
  };

  const handleNavigate = (nextPage: PageId) => {
    if (nextPage === navHighlightPage && transitionPhase === 'idle') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }

    syncHistoryPath(nextPage);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const logicalDir = getPageTransitionDirection(activePage, nextPage);
    const visualDir = getVisualSlideDirection(logicalDir, isRtl);
    setNavHighlightPage(nextPage);

    if (prefersReduced) {
      setActivePage(nextPage);
      setTransitionPhase('idle');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setTransitionDir(visualDir);
    setTransitionRunId((prev) => prev + 1);
    setTransitionPhase('exiting');

    exitTimerRef.current = window.setTimeout(() => {
      setActivePage(nextPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTransitionPhase('entering');

      enterTimerRef.current = window.setTimeout(() => {
        setTransitionPhase('idle');
        enterTimerRef.current = null;
      }, ENTER_DURATION_MS);

      exitTimerRef.current = null;
    }, EXIT_DURATION_MS);
  };

  const handleInquire = (topic: string) => {
    setPrefilledTopic(topic);
    handleNavigate('contact');
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => toggleFavoriteId(prev, id));
  };

  const stageAnimationClass =
    transitionPhase === 'exiting'
      ? transitionDir === 'forward'
        ? 'page-stage-exit-forward'
        : 'page-stage-exit-backward'
      : transitionPhase === 'entering'
        ? transitionDir === 'forward'
          ? 'page-stage-enter-forward'
          : 'page-stage-enter-backward'
        : transitionRunId === 0
          ? 'animate-page-in'
          : '';

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FCFBF9] text-[#1B100A] dark:bg-[#040404] dark:text-[#FBF4EC] transition-colors duration-300">
      {/* GPU-Composited Mouse-Following Espresso Orb */}
      <EspressoCursorGlow />

      {/* GPU-Composited Dual-Sheet Espresso Curtain Wipe & Emblem Transition Overlay */}
      {transitionPhase !== 'idle' && (
        <div
          key={`sweep-${transitionRunId}`}
          aria-hidden="true"
          className="fixed inset-0 z-[60] pointer-events-none overflow-hidden"
        >
          <div className="fixed top-0 inset-x-0 h-[3px] page-transition-beam" />
          <div
            className={`absolute -inset-x-[12%] inset-y-0 ${
              transitionDir === 'forward'
                ? 'page-curtain-primary-forward'
                : 'page-curtain-primary-backward'
            }`}
          />
          <div
            className={`absolute -inset-x-[12%] inset-y-0 ${
              transitionDir === 'forward'
                ? 'page-curtain-accent-forward'
                : 'page-curtain-accent-backward'
            }`}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="page-curtain-emblem flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/95 dark:bg-[#0E0906]/95 border border-[#8C5633]/35 dark:border-[#C4936E]/40 shadow-[0_18px_46px_rgba(42,20,9,0.35)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.85)]">
              <span className="w-7 h-7 rounded-full bg-[#FAF3E8] border border-[#8C5633]/40 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={KALI_LOGO_SRC}
                  alt=""
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 object-contain"
                />
              </span>
              <span className="text-sm font-bold tracking-tight text-[#2B150A] dark:text-[#F6E8DA]">
                {copy.nav[navHighlightPage]}
              </span>
            </div>
          </div>
        </div>
      )}

      <SplashScreen
        brandName={copy.brandName}
        subtitle={copy.brandSubtitle}
        onReveal={handleSplashReveal}
      />
      <Navbar
        activePage={navHighlightPage}
        onNavigate={handleNavigate}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        copy={copy}
      />

      <main className="flex-1 overflow-x-clip">
        <div
          key={activePage === 'home' && !splashRevealed ? 'home-intro' : activePage}
          className={stageAnimationClass}
        >
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            {activePage === 'home' && (
              <>
                <HeroSection copy={copy} onNavigate={handleNavigate} />
                <ProjectsSection
                  mode="home"
                  lang={lang}
                  copy={copy}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onViewAll={() => handleNavigate('projects')}
                  onRequestProject={handleInquire}
                />
                <ServicesSection
                  mode="home"
                  lang={lang}
                  copy={copy}
                  onInquireService={handleInquire}
                />
                <SystemsSection
                  mode="home"
                  lang={lang}
                  copy={copy}
                  onViewAll={() => handleNavigate('systems')}
                  onRequestDemo={(sysName) =>
                    handleInquire(`${copy.systems.demoPrefix}: ${sysName}`)
                  }
                />
                <AwardsSection
                  mode="home"
                  lang={lang}
                  copy={copy}
                  onViewAll={() => handleNavigate('awards')}
                />
                <StatsAndCtaBanner copy={copy} onNavigate={handleNavigate} />
              </>
            )}

            {activePage === 'about' && (
              <>
                <AboutSection lang={lang} copy={copy} onNavigate={handleNavigate} />
                <StatsAndCtaBanner copy={copy} onNavigate={handleNavigate} />
              </>
            )}

            {activePage === 'projects' && (
              <>
                <ProjectsSection
                  mode="full"
                  lang={lang}
                  copy={copy}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onRequestProject={handleInquire}
                />
                <StatsAndCtaBanner copy={copy} onNavigate={handleNavigate} />
              </>
            )}

            {activePage === 'systems' && (
              <>
                <SystemsSection
                  mode="full"
                  lang={lang}
                  copy={copy}
                  onRequestDemo={(sysName) =>
                    handleInquire(`${copy.systems.demoPrefix}: ${sysName}`)
                  }
                />
                <StatsAndCtaBanner copy={copy} onNavigate={handleNavigate} />
              </>
            )}

            {activePage === 'services' && (
              <>
                <ServicesSection
                  mode="full"
                  lang={lang}
                  copy={copy}
                  onInquireService={handleInquire}
                />
                <StatsAndCtaBanner copy={copy} onNavigate={handleNavigate} />
              </>
            )}

            {activePage === 'awards' && (
              <>
                <AwardsSection mode="full" lang={lang} copy={copy} />
                <StatsAndCtaBanner copy={copy} onNavigate={handleNavigate} />
              </>
            )}

            {activePage === 'contact' && (
              <ContactSection lang={lang} copy={copy} prefilledTopic={prefilledTopic} />
            )}
          </Suspense>
        </div>
      </main>

      <Footer copy={copy} onNavigate={handleNavigate} />
      <FloatingContact copy={copy} onNavigate={handleNavigate} />
    </div>
  );
}
