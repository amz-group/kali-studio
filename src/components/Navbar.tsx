import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  FolderKanban,
  Globe,
  Home,
  Layers,
  LayoutGrid,
  Mail,
  Moon,
  Sun,
  User,
  X,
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

const MOBILE_PRIMARY_PAGES: PageId[] = ['home', 'about', 'projects', 'contact'];
const MOBILE_MORE_PAGES: PageId[] = ['systems', 'services'];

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
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const bottomDockRef = useRef<HTMLDivElement | null>(null);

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
      if (bottomDockRef.current && !bottomDockRef.current.contains(target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMoreOpen(false);
  };

  const isMoreActive = MOBILE_MORE_PAGES.includes(activePage);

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
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF3E8] border border-[#8C5633]/45 shadow-[0_4px_16px_rgba(117,68,38,0.22)] dark:shadow-[0_0_20px_rgba(117,68,38,0.35)] overflow-hidden flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
              <img
                src={KALI_LOGO_SRC}
                alt="Kali Studio Mascot"
                referrerPolicy="no-referrer"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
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

      {/* Mobile & Tablet Fixed Bottom Navigation Layout (< lg) */}
      <div
        ref={bottomDockRef}
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none"
      >
        <div className="max-w-2xl mx-auto pointer-events-auto relative">
          {/* Mobile Expandable More Tray (Systems, Services) */}
          {moreOpen && (
            <div
              role="menu"
              aria-label="More pages"
              className="animate-panel-in sm:hidden mb-2.5 rounded-2xl bg-white/96 dark:bg-[#0E0A08]/96 border border-[#3D2414]/14 dark:border-[#B37E56]/22 backdrop-blur-xl shadow-[0_16px_44px_rgba(0,0,0,0.32)] dark:shadow-[0_20px_54px_rgba(0,0,0,0.82)] p-2 grid grid-cols-2 gap-1.5"
            >
              {MOBILE_MORE_PAGES.map((page) => {
                const isActive = activePage === page;
                return (
                  <button
                    key={page}
                    type="button"
                    role="menuitem"
                    onClick={() => handleSelectPage(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'espresso-btn-gradient text-white font-semibold'
                        : 'text-[#5C4435] dark:text-[#C9B9AA] hover:bg-[#3D2414]/6 dark:hover:bg-[#B37E56]/10'
                    }`}
                  >
                    <NavPageIcon page={page} className="w-4 h-4 shrink-0" />
                    <span className="truncate max-w-full">{copy.nav[page]}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Floating Bottom Espresso Dock */}
          <nav
            aria-label="Bottom Navigation"
            className="rounded-2xl bg-white/94 dark:bg-[#0C0806]/95 border border-[#3D2414]/14 dark:border-[#B37E56]/20 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.22)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.82)] p-1.5"
          >
            {/* Tablet Dock (sm to lg): All 6 pages side-by-side */}
            <div className="hidden sm:grid sm:grid-cols-6 gap-1">
              {NAV_ORDER.map((page) => {
                const isActive = activePage === page;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handleSelectPage(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[52px] px-1.5 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] ${
                      isActive
                        ? 'espresso-btn-gradient text-white font-semibold'
                        : 'text-[#5C4435] dark:text-[#BEB0A2] hover:bg-[#3D2414]/6 dark:hover:bg-[#B37E56]/10'
                    }`}
                  >
                    <NavPageIcon page={page} className="w-4 h-4 shrink-0" />
                    <span className="truncate max-w-full leading-tight">{copy.nav[page]}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Dock (< sm): 4 primary tabs + More tray trigger */}
            <div className="grid grid-cols-5 sm:hidden gap-1">
              {MOBILE_PRIMARY_PAGES.map((page) => {
                const isActive = activePage === page;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handleSelectPage(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[52px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] ${
                      isActive
                        ? 'espresso-btn-gradient text-white font-semibold'
                        : 'text-[#5C4435] dark:text-[#BEB0A2] hover:bg-[#3D2414]/6 dark:hover:bg-[#B37E56]/10'
                    }`}
                  >
                    <NavPageIcon page={page} className="w-4 h-4 shrink-0" />
                    <span className="truncate max-w-full leading-tight">{copy.nav[page]}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                aria-label={copy.floating.moreLabel}
                className={`min-h-[52px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] ${
                  isMoreActive || moreOpen
                    ? 'espresso-btn-gradient text-white font-semibold'
                    : 'text-[#5C4435] dark:text-[#BEB0A2] hover:bg-[#3D2414]/6 dark:hover:bg-[#B37E56]/10'
                }`}
              >
                {moreOpen ? (
                  <X className="w-4 h-4 shrink-0" />
                ) : (
                  <LayoutGrid className="w-4 h-4 shrink-0" />
                )}
                <span className="truncate max-w-full leading-tight">
                  {isMoreActive ? copy.nav[activePage] : copy.floating.moreLabel}
                </span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
