import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Layers,
  Monitor,
  Server,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { Lang, SystemCategory, SystemItem } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { getLocalizedSystems } from '../data/localizedContent';
import { filterSystems } from '../utils/studioLogic';
import { Reveal } from './MotionPrimitives';

interface SystemsSectionProps {
  mode: 'home' | 'full';
  lang: Lang;
  copy: StudioCopy;
  onViewAll?: () => void;
  onRequestDemo: (systemName: string) => void;
}

export function SystemsSection({
  mode,
  lang,
  copy,
  onViewAll,
  onRequestDemo,
}: SystemsSectionProps) {
  const localizedSystems = useMemo(() => getLocalizedSystems(lang), [lang]);
  const isRtl = copy.dir === 'rtl';

  const [category, setCategory] = useState<SystemCategory>('all');
  // Active inline screenshot index per system ID
  const [activeScreenBySys, setActiveScreenBySys] = useState<Record<string, number>>({});
  // Fullscreen gallery lightbox state
  const [galleryState, setGalleryState] = useState<{
    systemId: string;
    index: number;
  } | null>(null);

  const distinctCategories = useMemo(() => {
    const set = new Set<SystemCategory>();
    localizedSystems.forEach((item) => set.add(item.category));
    return Array.from(set);
  }, [localizedSystems]);

  const systemTabs: Array<{ id: SystemCategory; label: string }> = useMemo(() => {
    const allTabs: Array<{ id: SystemCategory; label: string }> = [
      { id: 'all', label: copy.systems.allSystems },
      { id: 'commerce', label: copy.systems.categoryLabels.commerce },
      { id: 'hospitality', label: copy.systems.categoryLabels.hospitality },
      { id: 'enterprise', label: copy.systems.categoryLabels.enterprise },
      { id: 'cloud', label: copy.systems.categoryLabels.cloud },
      { id: 'sector', label: copy.systems.categoryLabels.sector },
    ];
    return allTabs.filter(
      (tab) => tab.id === 'all' || distinctCategories.includes(tab.id)
    );
  }, [copy.systems, distinctCategories]);

  const visibleSystems = useMemo(
    () =>
      mode === 'home'
        ? localizedSystems.slice(0, 4)
        : filterSystems(localizedSystems, category),
    [localizedSystems, mode, category]
  );

  const gallerySystem: SystemItem | null = galleryState
    ? localizedSystems.find((item) => item.id === galleryState.systemId) ?? null
    : null;
  const galleryScreenshots = gallerySystem?.screenshots ?? [];
  const activeGalleryIndex =
    galleryState && galleryScreenshots.length > 0
      ? Math.min(Math.max(galleryState.index, 0), galleryScreenshots.length - 1)
      : 0;
  const activeGalleryShot = galleryScreenshots[activeGalleryIndex] ?? null;

  const getActiveIndex = (systemId: string, total: number) => {
    const raw = activeScreenBySys[systemId] ?? 0;
    if (total <= 0) return 0;
    return ((raw % total) + total) % total;
  };

  const setActiveIndex = (systemId: string, nextIndex: number, total: number) => {
    if (total <= 0) return;
    const normalized = ((nextIndex % total) + total) % total;
    setActiveScreenBySys((prev) => ({ ...prev, [systemId]: normalized }));
  };

  const openGallery = (systemId: string, index: number) => {
    setGalleryState({ systemId, index });
  };

  const closeGallery = () => {
    setGalleryState(null);
  };

  const stepGallery = (delta: number) => {
    setGalleryState((prev) => {
      if (!prev) return null;
      const sys = localizedSystems.find((item) => item.id === prev.systemId);
      const count = sys?.screenshots?.length ?? 0;
      if (count <= 1) return prev;
      const next = ((prev.index + delta) % count + count) % count;
      setActiveScreenBySys((map) => ({ ...map, [prev.systemId]: next }));
      return { ...prev, index: next };
    });
  };

  // Lock body scroll and bind keyboard shortcuts while fullscreen gallery is open
  useEffect(() => {
    if (!galleryState) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setGalleryState(null);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepGallery(isRtl ? -1 : 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepGallery(isRtl ? 1 : -1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [galleryState, isRtl, localizedSystems]);

  // Full page always renders rich Flagship Showcases for every system;
  // Home renders Flagship when 1 system, or a balanced visual preview grid when 2+ systems.
  const useFlagshipShowcase = mode === 'full' || visibleSystems.length === 1;

  return (
    <section
      id="systems-section"
      className={`${
        mode === 'full' ? 'pt-28 pb-24' : 'py-24'
      } bg-[#FCFBF9] dark:bg-[#040404] transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] text-balance">
              {copy.systems.headingStart}{' '}
              <span className="espresso-text-gradient">{copy.systems.headingAccent}</span>
            </h2>
            <p className="mt-3.5 text-base text-[#5E4536] dark:text-[#9E8C7D]">
              {copy.systems.subtitle}
            </p>
          </div>
        </Reveal>

        {mode === 'full' && distinctCategories.length > 1 && (
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label={copy.systems.headingAccent}
              className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/14 shadow-[0_6px_20px_rgba(61,36,20,0.05)] dark:shadow-none"
            >
              {systemTabs.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 active:scale-95 ${
                      active
                        ? 'espresso-btn-gradient text-white font-semibold'
                        : 'text-[#52392B] dark:text-[#BEB0A2] hover:bg-[#754426]/8 dark:hover:bg-[#B37E56]/10 hover:text-[#1B100A] dark:hover:text-[#FBF4EC]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Full-Width Interactive Showcase Cards (Full Systems Page, or single-system Home) */}
        {useFlagshipShowcase && (
          <div className="mt-12 space-y-10">
            {visibleSystems.map((sys, sysIndex) => {
              const screenshots = sys.screenshots ?? [];
              const activeIdx = getActiveIndex(sys.id, screenshots.length);
              const currentShot = screenshots[activeIdx] ?? null;

              return (
                <Reveal key={sys.id} staggerIndex={sysIndex % 4}>
                  <article
                    data-testid={`system-flagship-${sys.id}`}
                    className="rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/14 dark:border-[#B37E56]/18 overflow-hidden shadow-[0_18px_46px_rgba(61,36,20,0.08)] dark:shadow-[0_22px_56px_rgba(0,0,0,0.55)]"
                  >
                    {/* Header Strip */}
                    <div
                      className={`px-6 sm:px-8 py-5 bg-gradient-to-r ${sys.accentGradient} text-white flex flex-wrap items-center justify-between gap-4`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-white/90">
                          <span
                            dir="ltr"
                            className="px-2 py-0.5 rounded-md bg-white/15 font-mono font-bold tracking-wider text-[11px]"
                          >
                            {sys.code}
                          </span>
                          <span aria-hidden="true" className="text-white/60">
                            ·
                          </span>
                          <span className="font-medium tracking-normal">
                            {sys.categoryLabel}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
                          {sys.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        {screenshots.length > 0 && (
                          <button
                            type="button"
                            onClick={() => openGallery(sys.id, activeIdx)}
                            className="px-3.5 py-2 rounded-xl bg-white/14 hover:bg-white/24 border border-white/20 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Images className="w-4 h-4" />
                            <span>
                              {screenshots.length} {copy.systems.screensLabel}
                            </span>
                          </button>
                        )}
                        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                          <Monitor className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    {/* 12-Column Split Body */}
                    <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
                      {/* Primary Interactive Screenshot Showcase (7 cols) */}
                      <div className="lg:col-span-7 flex flex-col gap-4">
                        {currentShot ? (
                          <>
                            {/* Desktop Window Frame */}
                            <div className="rounded-2xl overflow-hidden bg-[#020618] border border-[#3D2414]/20 dark:border-[#B37E56]/24 shadow-[0_14px_34px_rgba(0,0,0,0.24)]">
                              {/* Window Chrome Header */}
                              <div className="px-4 py-2.5 bg-[#0A1024] border-b border-white/10 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#E06C75]/80" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#E5C07B]/80" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#98C379]/80" />
                                </div>
                                <div className="text-xs font-medium text-white/85 truncate">
                                  {currentShot.title}
                                </div>
                                <div
                                  dir="ltr"
                                  className="text-[11px] font-mono font-semibold text-[#D6A680] tabular-nums shrink-0"
                                >
                                  {activeIdx + 1} / {screenshots.length}
                                </div>
                              </div>

                              {/* Stage Image Area */}
                              <div className="relative group aspect-[1600/1016] bg-[#0B1020] overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() => openGallery(sys.id, activeIdx)}
                                  aria-label={`${copy.systems.openGallery}: ${currentShot.title}`}
                                  className="block w-full h-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4936E]"
                                >
                                  <img
                                    key={`${sys.id}-${currentShot.id}`}
                                    src={currentShot.src}
                                    alt={`${sys.name} — ${currentShot.title}`}
                                    loading={sysIndex === 0 ? 'eager' : 'lazy'}
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                                  />
                                </button>

                                {/* Prev / Next Controls */}
                                {screenshots.length > 1 && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveIndex(sys.id, activeIdx - 1, screenshots.length)
                                      }
                                      aria-label={`${copy.systems.prevScreen} — ${sys.name}`}
                                      className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/70 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                                    >
                                      <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveIndex(sys.id, activeIdx + 1, screenshots.length)
                                      }
                                      aria-label={`${copy.systems.nextScreen} — ${sys.name}`}
                                      className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/70 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                                    >
                                      <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                                    </button>
                                  </>
                                )}

                                {/* Expand Hint Button */}
                                <button
                                  type="button"
                                  onClick={() => openGallery(sys.id, activeIdx)}
                                  aria-label={`${copy.systems.openGallery} — ${sys.name}`}
                                  className="absolute bottom-3 end-3 px-3 py-1.5 rounded-lg bg-black/75 hover:bg-[#754426] text-white border border-white/15 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                                >
                                  <Expand className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">
                                    {copy.systems.openGallery}
                                  </span>
                                </button>
                              </div>

                              {/* Active Screen Description Bar */}
                              <div className="px-4 sm:px-5 py-3.5 bg-[#080D1D] border-t border-white/10">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="text-sm font-bold text-[#FBF4EC]">
                                    {currentShot.title}
                                  </div>
                                  <span className="hidden sm:inline text-[11px] text-[#C4936E]">
                                    {copy.systems.screenPreviewHint}
                                  </span>
                                </div>
                                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#C8BEB4]">
                                  {currentShot.caption}
                                </p>
                              </div>
                            </div>

                            {/* Interactive 8-Screen Thumbnail Strip */}
                            {screenshots.length > 1 && (
                              <div
                                role="listbox"
                                aria-label={`${sys.name} — ${copy.systems.screensLabel}`}
                                className={`grid gap-2 ${
                                  screenshots.length === 7
                                    ? 'grid-cols-4 sm:grid-cols-7'
                                    : screenshots.length === 6
                                      ? 'grid-cols-3 sm:grid-cols-6'
                                      : 'grid-cols-4 sm:grid-cols-8'
                                }`}
                              >
                                {screenshots.map((shot, sIdx) => {
                                  const selected = sIdx === activeIdx;
                                  return (
                                    <button
                                      key={shot.id}
                                      type="button"
                                      role="option"
                                      aria-selected={selected}
                                      aria-label={`${sys.name}: ${shot.title}`}
                                      title={shot.title}
                                      onClick={() =>
                                        setActiveIndex(sys.id, sIdx, screenshots.length)
                                      }
                                      className={`group/thumb relative rounded-xl overflow-hidden aspect-[1600/1016] bg-[#0B1020] border-2 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B37E56] ${
                                        selected
                                          ? 'border-[#8C5633] dark:border-[#D6A680] ring-2 ring-[#8C5633]/30 dark:ring-[#D6A680]/30 scale-[1.03]'
                                          : 'border-[#3D2414]/15 dark:border-white/10 opacity-80 hover:opacity-100 hover:border-[#8C5633]/60'
                                      }`}
                                    >
                                      <img
                                        src={shot.src}
                                        alt={shot.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover"
                                      />
                                      <span
                                        dir="ltr"
                                        className={`absolute bottom-1 end-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold leading-none ${
                                          selected
                                            ? 'bg-[#754426] text-white'
                                            : 'bg-black/75 text-white/85'
                                        }`}
                                      >
                                        {sIdx + 1}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </>
                        ) : null}
                      </div>

                      {/* Details & Action Column (5 cols) */}
                      <div className="lg:col-span-5 flex flex-col justify-between h-full gap-5">
                        <div>
                          <p className="text-base sm:text-lg font-bold leading-snug text-[#6B3B1E] dark:text-[#D6A680]">
                            {sys.tagline}
                          </p>
                          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#523B2D] dark:text-[#B5A597]">
                            {sys.description}
                          </p>

                          {/* 4 System Highlight Tiles */}
                          {sys.highlights && sys.highlights.length > 0 && (
                            <div className="mt-5">
                              <div className="text-xs font-semibold text-[#7D604E] dark:text-[#968375] mb-2.5 flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-[#8C5633] dark:text-[#C4936E]" />
                                <span>{copy.systems.highlightsLabel}</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2.5">
                                {sys.highlights.map((hl) => (
                                  <div
                                    key={hl.label}
                                    className="rounded-xl bg-[#FAF5EE] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14 px-3.5 py-2.5"
                                  >
                                    <div className="text-[11px] font-medium text-[#7D604E] dark:text-[#968375]">
                                      {hl.label}
                                    </div>
                                    <div className="mt-0.5 text-xs sm:text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                                      {hl.value}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Complete Included Modules Checklist */}
                          <div className="mt-5 pt-4 border-t border-[#3D2414]/10 dark:border-[#B37E56]/14">
                            <div className="text-xs font-semibold text-[#7D604E] dark:text-[#968375] mb-2.5 flex items-center gap-1.5">
                              <Layers className="w-3.5 h-3.5 text-[#8C5633] dark:text-[#C4936E]" />
                              <span>{copy.systems.modulesLabel}</span>
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
                              {sys.modules.map((mod) => (
                                <li
                                  key={mod}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-[#3F2A1E] dark:text-[#DFD2C6]"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-[#8C5633] dark:text-[#C4936E] shrink-0 mt-0.5" />
                                  <span>{mod}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Architecture Summary Note */}
                          <div className="mt-5 rounded-xl bg-[#FAF5EE] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14 px-4 py-3">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B3B1E] dark:text-[#C4936E]">
                              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                              <span>{copy.systems.architectureLabel}</span>
                              <span aria-hidden="true" className="opacity-50">
                                ·
                              </span>
                              <span>{sys.deploymentTime}</span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#5E4536] dark:text-[#A9988A]">
                              {sys.architectureNote}
                            </p>
                          </div>
                        </div>

                        {/* Action Row */}
                        <div className="pt-4 border-t border-[#3D2414]/10 dark:border-[#B37E56]/14 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onRequestDemo(sys.name)}
                            className="group/btn flex-1 espresso-btn-gradient text-white px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                          >
                            <span>{copy.systems.requestDemo}</span>
                            <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
                          </button>

                          {screenshots.length > 0 && (
                            <button
                              type="button"
                              onClick={() => openGallery(sys.id, activeIdx)}
                              className="espresso-btn-secondary px-4 py-3 rounded-xl bg-[#FAF5EE] dark:bg-[#140F0C] border border-[#3D2414]/16 dark:border-[#B37E56]/22 hover:border-[#8C5633] text-sm font-semibold text-[#1B100A] dark:text-[#FBF4EC] inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                            >
                              <Expand className="w-4 h-4 text-[#754426] dark:text-[#C4936E]" />
                              <span>{copy.systems.openGallery}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Balanced Home Page Visual Grid when 2+ systems exist */}
        {!useFlagshipShowcase && (
          <div
            className={`mt-12 grid grid-cols-1 gap-6 ${
              visibleSystems.length === 2 || visibleSystems.length === 4
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleSystems.map((sys, idx) => {
              const screenshots = sys.screenshots ?? [];
              const activeIdx = getActiveIndex(sys.id, screenshots.length);
              const currentShot = screenshots[activeIdx] ?? null;

              return (
                <Reveal key={sys.id} staggerIndex={idx % 6} className="h-full">
                  <article
                    data-testid={`system-card-${sys.id}`}
                    className="espresso-card-interactive group h-full rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 hover:border-[#8C5633]/60 flex flex-col justify-between overflow-hidden shadow-[0_12px_32px_rgba(61,36,20,0.06)] dark:shadow-none"
                  >
                    {/* Visual Interactive Preview */}
                    {currentShot ? (
                      <div className="relative aspect-[1600/1016] bg-[#0B1020] overflow-hidden border-b border-[#3D2414]/12 dark:border-[#B37E56]/16">
                        <button
                          type="button"
                          onClick={() => openGallery(sys.id, activeIdx)}
                          aria-label={`${copy.systems.openGallery}: ${sys.name}`}
                          className="block w-full h-full cursor-zoom-in"
                        >
                          <img
                            src={currentShot.src}
                            alt={`${sys.name} — ${currentShot.title}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                          />
                        </button>

                        <div className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-black/75 border border-white/15 text-[11px] text-white flex items-center gap-1.5">
                          <span dir="ltr" className="font-mono font-bold tracking-wider">
                            {sys.code}
                          </span>
                          <span aria-hidden="true" className="text-white/60">
                            ·
                          </span>
                          <span className="font-medium">{sys.categoryLabel}</span>
                        </div>

                        {screenshots.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveIndex(sys.id, activeIdx - 1, screenshots.length)
                              }
                              aria-label={`${copy.systems.prevScreen} — ${sys.name}`}
                              className="absolute start-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-black/70 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveIndex(sys.id, activeIdx + 1, screenshots.length)
                              }
                              aria-label={`${copy.systems.nextScreen} — ${sys.name}`}
                              className="absolute end-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-black/70 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => openGallery(sys.id, activeIdx)}
                          className="absolute bottom-3 end-3 px-2.5 py-1 rounded-lg bg-black/75 hover:bg-[#754426] border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Images className="w-3.5 h-3.5" />
                          <span dir="ltr" className="tabular-nums">
                            {activeIdx + 1}/{screenshots.length}
                          </span>
                          <span>{copy.systems.screensLabel}</span>
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`px-6 py-5 bg-gradient-to-r ${sys.accentGradient} text-white flex items-center justify-between gap-3`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-white/90">
                            <span
                              dir="ltr"
                              className="font-mono font-bold tracking-wider text-[11px]"
                            >
                              {sys.code}
                            </span>
                            <span aria-hidden="true" className="text-white/60">
                              ·
                            </span>
                            <span className="font-medium">{sys.categoryLabel}</span>
                          </div>
                          <h3 className="mt-1 text-xl font-extrabold tracking-tight">
                            {sys.name}
                          </h3>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                          <Server className="w-5 h-5" />
                        </div>
                      </div>
                    )}

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col">
                      {currentShot && (
                        <h3 className="text-xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC]">
                          {sys.name}
                        </h3>
                      )}
                      <p
                        className={`${
                          currentShot ? 'mt-1.5' : ''
                        } text-sm font-semibold text-[#6B3B1E] dark:text-[#C4936E]`}
                      >
                        {sys.tagline}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#523B2D] dark:text-[#A9988A] flex-1">
                        {sys.description}
                      </p>

                      {/* Key Highlights Pair */}
                      {sys.highlights && sys.highlights.length >= 2 && (
                        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-[#3D2414]/10 dark:border-[#B37E56]/12">
                          {sys.highlights.slice(0, 2).map((hl) => (
                            <div
                              key={hl.label}
                              className="rounded-xl bg-[#FAF5EE] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/12 px-3 py-2"
                            >
                              <div className="text-[11px] font-medium text-[#7D604E] dark:text-[#8E7B6D]">
                                {hl.label}
                              </div>
                              <div className="mt-0.5 text-xs font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                                {hl.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="mt-4 text-xs text-[#735948] dark:text-[#968375] leading-relaxed">
                        {sys.modules.slice(0, 4).join(' · ')}
                      </p>

                      <div className="mt-5 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onRequestDemo(sys.name)}
                          className="group/btn flex-1 espresso-btn-gradient text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                        >
                          <span>{copy.systems.requestDemo}</span>
                          <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
                        </button>

                        {screenshots.length > 0 && (
                          <button
                            type="button"
                            onClick={() => openGallery(sys.id, activeIdx)}
                            aria-label={`${copy.systems.openGallery}: ${sys.name}`}
                            className="espresso-btn-secondary px-3.5 py-2.5 rounded-xl text-xs font-semibold border bg-[#FAF5EE] dark:bg-[#140F0C] border-[#3D2414]/15 dark:border-[#B37E56]/18 text-[#52392B] dark:text-[#BEB0A2] hover:border-[#8C5633]/60 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                          >
                            <Expand className="w-3.5 h-3.5" />
                            <span>{copy.systems.openGallery}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {mode === 'home' && onViewAll && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={onViewAll}
              className="group espresso-btn-secondary px-7 py-3.5 rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/15 dark:border-[#B37E56]/20 hover:bg-[#FAF5EE] dark:hover:bg-[#17100C] hover:border-[#8C5633] text-sm font-semibold text-[#1B100A] dark:text-[#FBF4EC] inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span>{copy.systems.viewAll}</span>
              <ArrowRight className="w-4 h-4 text-[#754426] dark:text-[#C4936E] rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Interactive System Gallery Lightbox Modal (Portaled above Header) */}
      {gallerySystem &&
        activeGalleryShot &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="system-gallery-title"
            dir={copy.dir}
            className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={closeGallery}
          >
            <div
              className="animate-panel-in w-full max-w-6xl rounded-3xl bg-[#0C0806] border border-[#B37E56]/25 overflow-hidden shadow-2xl my-auto"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="px-4 sm:px-6 py-4 bg-[#140E0B] border-b border-white/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#D6A680]">
                    <span dir="ltr" className="font-mono font-bold tracking-wider">
                      {gallerySystem.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr" className="font-mono tabular-nums">
                      {activeGalleryIndex + 1} / {galleryScreenshots.length}
                    </span>
                    <span aria-hidden="true" className="hidden sm:inline">
                      ·
                    </span>
                    <span className="hidden sm:inline font-medium text-[#C8BEB4] truncate">
                      {gallerySystem.name}
                    </span>
                  </div>
                  <h3
                    id="system-gallery-title"
                    className="mt-0.5 text-base sm:text-xl font-extrabold text-[#FBF4EC] truncate"
                  >
                    {activeGalleryShot.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const targetName = gallerySystem.name;
                      closeGallery();
                      onRequestDemo(targetName);
                    }}
                    className="hidden sm:inline-flex espresso-btn-gradient text-white px-4 py-2 rounded-xl text-xs font-semibold items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>{copy.systems.requestDemo}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>

                  <button
                    type="button"
                    onClick={closeGallery}
                    aria-label={copy.systems.closeGallery}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Image Viewport */}
              <div className="relative bg-[#0B1020] flex items-center justify-center p-2 sm:p-4">
                <div className="w-full max-h-[64vh] aspect-[1600/1016] flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0B1020]">
                  <img
                    key={`${gallerySystem.id}-${activeGalleryShot.id}`}
                    src={activeGalleryShot.src}
                    alt={`${gallerySystem.name} — ${activeGalleryShot.title}`}
                    className="w-full h-full object-contain"
                  />
                </div>

                {galleryScreenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepGallery(-1)}
                      aria-label={copy.systems.prevScreen}
                      className="absolute start-4 sm:start-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-black/75 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepGallery(1)}
                      aria-label={copy.systems.nextScreen}
                      className="absolute end-4 sm:end-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-black/75 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption & Thumbnail Strip Footer */}
              <div className="px-4 sm:px-6 py-4 bg-[#140E0B] border-t border-white/10 space-y-3.5">
                <p className="text-xs sm:text-sm leading-relaxed text-[#D6CBC0]">
                  {activeGalleryShot.caption}
                </p>

                {galleryScreenshots.length > 1 && (
                  <div
                    className={`grid gap-2 ${
                      galleryScreenshots.length === 7
                        ? 'grid-cols-4 sm:grid-cols-7'
                        : galleryScreenshots.length === 6
                          ? 'grid-cols-3 sm:grid-cols-6'
                          : 'grid-cols-4 sm:grid-cols-8'
                    }`}
                  >
                    {galleryScreenshots.map((shot, idx) => {
                      const active = idx === activeGalleryIndex;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          onClick={() => {
                            setGalleryState({ systemId: gallerySystem.id, index: idx });
                            setActiveScreenBySys((prev) => ({
                              ...prev,
                              [gallerySystem.id]: idx,
                            }));
                          }}
                          aria-label={shot.title}
                          title={shot.title}
                          className={`relative rounded-lg overflow-hidden aspect-[1600/1016] bg-[#0B1020] border-2 transition-all cursor-pointer ${
                            active
                              ? 'border-[#D6A680] ring-2 ring-[#D6A680]/35'
                              : 'border-white/10 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={shot.src}
                            alt={shot.title}
                            className="w-full h-full object-cover"
                          />
                          <span
                            dir="ltr"
                            className={`absolute bottom-0.5 end-0.5 px-1 py-0.5 rounded text-[9px] font-mono font-bold leading-none ${
                              active ? 'bg-[#754426] text-white' : 'bg-black/80 text-white/85'
                            }`}
                          >
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Mobile Demo CTA */}
                <div className="sm:hidden pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const targetName = gallerySystem.name;
                      closeGallery();
                      onRequestDemo(targetName);
                    }}
                    className="w-full espresso-btn-gradient text-white px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{copy.systems.requestDemo}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
