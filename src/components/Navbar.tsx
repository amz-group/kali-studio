import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  FolderKanban,
  Globe,
  Home,
  Layers,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import type { Lang, PageId, Theme } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { KALI_LOGO_SRC } from '../data/studioData';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  theme: Theme;
  onToggleTheme: () => void;
  copy: StudioCopy;
}

const NAV_ORDER: PageId[] = [
  'home',
  'about',
  'projects',
  'systems',
  'services',
  'contact',
];

const LANG_OPTIONS: Array<{ code: Lang; short: string; native: string }> = [
  { code: 'en', short: 'EN', native: 'English' },
  { code: 'ku', short: 'KU', native: 'کوردی' },
  { code: 'ar', short: 'AR', native: 'العربية' },
];

function NavPageIcon({ page, className }: { page: PageId; className?: string }) {
  switch (page) {
    case 'home':
      return <Home className={className} />;
    case 'about':
      return <User className={className} />;
    case 'projects':
      return <FolderKanban className={className} />;
    case 'systems':
      return <Layers className={className} />;
    case 'services':
      return <Briefcase className={className} />;
    case 'contact':
      return <Mail className={className} />;
  }
}

export function Navbar({
  activePage,
  onNavigate,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  copy,
}: NavbarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (langMenuRef.current && !langMenuRef.current.contains(target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FCFBF9]/92 dark:bg-[#040404]/90 backdrop-blur-xl border-b border-[#3D2414]/10 dark:border-[#B37E56]/14 py-2.5 sm:py-3 shadow-[0_4px_24px_rgba(61,36,20,0.06)] dark:shadow-none'
            : 'bg-transparent py-3.5 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 sm:gap-6">
          {/* Zone 1: Brand mark + single-line wordmark */}
          <button
            type="button"
            onClick={() => handleSelectPage('home')}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] rounded-xl cursor-pointer transition-transform duration-200 active:scale-95"
            aria-label="Kali Studio Home"
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
              <img
                src={KALI_LOGO_SRC}
                alt="Kali Studio Mascot"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(140,86,51,0.38)] dark:drop-shadow-[0_6px_14px_rgba(169,116,79,0.45)]"
              />
            </span>
            <span
              dir="ltr"
              className="text-base sm:text-lg font-bold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] whitespace-nowrap shrink-0"
            >
              {copy.brandName}
            </span>
          </button>

          {/* Zone 2: Desktop signature floating rounded pill nav matching Darya Digital */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-white/95 dark:bg-[#0E0A08]/92 border border-[#3D2414]/12 dark:border-[#B37E56]/16 shadow-[0_10px_30px_rgba(61,36,20,0.08)] dark:shadow-[0_12px_34px_rgba(0,0,0,0.68)] backdrop-blur-md"
          >
            {NAV_ORDER.map((page) => {
              const isActive = activePage === page;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handleSelectPage(page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] ${
                    isActive
                      ? 'espresso-btn-gradient text-white font-semibold'
                      : 'text-[#52392B] dark:text-[#BEB0A2] hover:bg-[#754426]/8 dark:hover:bg-[#B37E56]/10 hover:text-[#1B100A] dark:hover:text-[#FBF4EC]'
                  }`}
                >
                  {copy.nav[page]}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Install App button + Language switcher + Theme toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <PWAInstallButton copy={copy} />
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label={copy.controls.selectLanguage}
                aria-expanded={langOpen}
                className="espresso-btn-secondary h-9 sm:h-10 px-2.5 sm:px-3 rounded-xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/14 dark:border-[#B37E56]/20 text-[#3D2414] dark:text-[#C4936E] hover:border-[#8C5633]/70 flex items-center gap-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F]"
              >
                <Globe className="w-4 h-4" />
                <span>{lang.toUpperCase()}</span>
              </button>

              {langOpen && (
                <div
                  role="menu"
                  aria-label={copy.controls.selectLanguage}
                  className="animate-panel-in absolute end-0 mt-2 w-40 rounded-2xl bg-white dark:bg-[#100B08] border border-[#3D2414]/14 dark:border-[#B37E56]/20 shadow-[0_18px_40px_rgba(61,36,20,0.16)] dark:shadow-2xl p-1.5 z-50"
                >
                  {LANG_OPTIONS.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onChangeLang(option.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-xl text-sm flex items-center justify-between transition-all duration-150 cursor-pointer active:scale-[0.97] ${
                        lang === option.code
                          ? 'bg-[#754426]/14 dark:bg-[#754426]/26 text-[#5C2F16] dark:text-[#E2B996] font-semibold'
                          : 'text-[#4B3629] dark:text-[#BEB0A2] hover:bg-[#3D2414]/6 dark:hover:bg-[#B37E56]/10'
                      }`}
                    >
                      <span>{option.native}</span>
                      <span className="text-[11px] font-mono opacity-75">{option.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark
              }
              title={
                theme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark
              }
              className="espresso-btn-secondary group w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/14 dark:border-[#B37E56]/20 text-[#3D2414] dark:text-[#C4936E] hover:border-[#8C5633]/70 flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F]"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
              ) : (
                <Moon className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Fixed Bottom Navigation Layout (< lg): All 6 Pages in One Row */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 px-2 sm:px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-1.5 pointer-events-none">
        <div className="max-w-2xl mx-auto pointer-events-auto">
          <nav
            aria-label="Bottom Navigation"
            data-testid="mobile-bottom-nav"
            className="rounded-2xl bg-white/95 dark:bg-[#0C0806]/96 border border-[#3D2414]/14 dark:border-[#B37E56]/20 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.22)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.82)] p-1 sm:p-1.5"
          >
            <div className="grid grid-cols-6 gap-0.5 sm:gap-1">
              {NAV_ORDER.map((page) => {
                const isActive = activePage === page;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handleSelectPage(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[50px] sm:min-h-[52px] px-0.5 sm:px-1.5 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 sm:gap-1 font-medium transition-all cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] ${
                      isActive
                        ? 'espresso-btn-gradient text-white font-semibold'
                        : 'text-[#5C4435] dark:text-[#BEB0A2] hover:bg-[#3D2414]/6 dark:hover:bg-[#B37E56]/10'
                    }`}
                  >
                    <NavPageIcon page={page} className="w-[17px] h-[17px] sm:w-4 sm:h-4 shrink-0" />
                    <span className="text-[9.5px] sm:text-[11px] leading-tight tracking-tight truncate max-w-full whitespace-nowrap">
                      {copy.nav[page]}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
