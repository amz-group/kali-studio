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

function getGridClass(count: number): string {
  if (count === 1) return 'grid-cols-1 max-w-md mx-auto';
  if (count === 2) return 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto';
  if (count === 4) return 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4';
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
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
  // Active inline preview screen index per system ID
  const [activeScreenBySys, setActiveScreenBySys] = useState<Record<string, number>>({});
  // Full interactive System Detail & Gallery modal state
  const [modalState, setModalState] = useState<{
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

  const modalSystem: SystemItem | null = modalState
    ? localizedSystems.find((item) => item.id === modalState.systemId) ?? null
    : null;
  const modalScreenshots = modalSystem?.screenshots ?? [];
  const activeModalIndex =
    modalState && modalScreenshots.length > 0
      ? Math.min(Math.max(modalState.index, 0), modalScreenshots.length - 1)
      : 0;
  const activeModalShot = modalScreenshots[activeModalIndex] ?? null;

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

  const openModal = (systemId: string, index: number) => {
    setModalState({ systemId, index });
  };

  const closeModal = () => {
    setModalState(null);
  };

  const stepModalScreen = (delta: number) => {
    setModalState((prev) => {
      if (!prev) return null;
      const sys = localizedSystems.find((item) => item.id === prev.systemId);
      const count = sys?.screenshots?.length ?? 0;
      if (count <= 1) return prev;
      const next = ((prev.index + delta) % count + count) % count;
      setActiveScreenBySys((map) => ({ ...map, [prev.systemId]: next }));
      return { ...prev, index: next };
    });
  };

  // Lock body scroll and bind keyboard shortcuts while System Detail Modal is open
  useEffect(() => {
    if (!modalState) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalState(null);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepModalScreen(isRtl ? -1 : 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepModalScreen(isRtl ? 1 : -1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalState, isRtl, localizedSystems]);

  return (
    <section
      id="systems-section"
      className={`${
        mode === 'full' ? 'pt-28 pb-24' : 'py-20 sm:py-24'
      } bg-[#FCFBF9] dark:bg-[#040404] transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] text-balance">
              {copy.systems.headingStart}{' '}
              <span className="espresso-text-gradient">{copy.systems.headingAccent}</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5E4536] dark:text-[#9E8C7D]">
              {copy.systems.subtitle}
            </p>
          </div>
        </Reveal>

        {mode === 'full' && distinctCategories.length > 1 && (
          <div className="mt-8 flex justify-center">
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

        {/* Compact, Balanced System Card Grid (Home & Full Systems Page) */}
        <div className={`mt-10 grid gap-5 ${getGridClass(visibleSystems.length)}`}>
          {visibleSystems.map((sys, idx) => {
            const screenshots = sys.screenshots ?? [];
            const activeIdx = getActiveIndex(sys.id, screenshots.length);
            const currentShot = screenshots[activeIdx] ?? null;
            const leadHighlight = sys.highlights?.[0];

            return (
              <Reveal key={sys.id} staggerIndex={idx % 6} className="h-full">
                <article
                  data-testid={`system-card-${sys.id}`}
                  className="espresso-card-interactive group h-full rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 hover:border-[#8C5633]/65 flex flex-col overflow-hidden shadow-[0_8px_24px_rgba(61,36,20,0.06)] dark:shadow-none"
                >
                  {/* Compact Screenshot Preview Frame */}
                  {currentShot ? (
                    <div className="relative h-44 sm:h-48 bg-[#0B1020] overflow-hidden border-b border-[#3D2414]/10 dark:border-[#B37E56]/14 shrink-0">
                      <button
                        type="button"
                        onClick={() => openModal(sys.id, activeIdx)}
                        aria-label={`${copy.systems.viewDetails}: ${sys.name}`}
                        className="block w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4936E]"
                      >
                        <img
                          src={currentShot.src}
                          alt={`${sys.name} — ${currentShot.title}`}
                          loading={idx < 4 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>

                      {/* Subtle bottom gradient scrim for badge contrast */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                      />

                      {/* Inline Quick Prev/Next Arrows */}
                      {screenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveIndex(sys.id, activeIdx - 1, screenshots.length)
                            }
                            aria-label={`${copy.systems.prevScreen} — ${sys.name}`}
                            className="absolute start-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-black/70 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveIndex(sys.id, activeIdx + 1, screenshots.length)
                            }
                            aria-label={`${copy.systems.nextScreen} — ${sys.name}`}
                            className="absolute end-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-black/70 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                          </button>
                        </>
                      )}

                      {/* Compact Screen Count Indicator */}
                      <button
                        type="button"
                        onClick={() => openModal(sys.id, activeIdx)}
                        aria-label={`${copy.systems.openGallery}: ${sys.name}`}
                        className="absolute bottom-2.5 end-2.5 px-2 py-1 rounded-lg bg-black/75 hover:bg-[#754426] border border-white/15 text-[11px] font-semibold text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Images className="w-3 h-3" />
                        <span dir="ltr" className="tabular-nums">
                          {activeIdx + 1}/{screenshots.length}
                        </span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`h-36 px-5 bg-gradient-to-br ${sys.accentGradient} text-white flex items-center justify-center shrink-0`}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
                        <Server className="w-6 h-6" />
                      </div>
                    </div>
                  )}

                  {/* Compact Card Content Body */}
                  <div className="p-4 flex-1 flex flex-col">
                    {/* Clean Unboxed Metadata Line */}
                    <div className="flex items-center gap-1.5 text-[11px] text-[#7D604E] dark:text-[#9E8C7D]">
                      <span
                        dir="ltr"
                        className="font-mono font-bold text-[#754426] dark:text-[#D6A680] shrink-0"
                      >
                        {sys.code}
                      </span>
                      <span aria-hidden="true" className="opacity-50">
                        ·
                      </span>
                      <span className="truncate font-medium">{sys.categoryLabel}</span>
                    </div>

                    {/* System Name */}
                    <h3 className="mt-1.5 text-base font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] line-clamp-1 group-hover:text-[#6B3B1E] dark:group-hover:text-[#E2B996] transition-colors">
                      {sys.name}
                    </h3>

                    {/* Crisp 2-Line Summary */}
                    <p className="mt-1.5 text-xs leading-relaxed text-[#523B2D] dark:text-[#A9988A] line-clamp-2 flex-1">
                      {sys.tagline}
                    </p>

                    {/* Quiet Single-Line Spec Meta */}
                    {(leadHighlight || sys.deploymentTime) && (
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#735948] dark:text-[#968375] truncate">
                        {leadHighlight && (
                          <span className="font-semibold text-[#6B3B1E] dark:text-[#C4936E] truncate">
                            {leadHighlight.value}
                          </span>
                        )}
                        {leadHighlight && sys.deploymentTime && (
                          <span aria-hidden="true" className="opacity-45 shrink-0">
                            ·
                          </span>
                        )}
                        {sys.deploymentTime && (
                          <span className="truncate">{sys.deploymentTime}</span>
                        )}
                      </div>
                    )}

                    {/* Clean Compact Footer Actions */}
                    <div className="mt-3.5 pt-3 border-t border-[#3D2414]/10 dark:border-[#B37E56]/12 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openModal(sys.id, activeIdx)}
                        className="flex-1 min-w-0 espresso-btn-gradient text-white px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Expand className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{copy.systems.viewDetails}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestDemo(sys.name)}
                        aria-label={`${copy.systems.requestDemo}: ${sys.name}`}
                        className="espresso-btn-secondary shrink-0 px-3 py-2 rounded-xl text-xs font-semibold border bg-[#FAF5EE] dark:bg-[#140F0C] border-[#3D2414]/15 dark:border-[#B37E56]/18 text-[#52392B] dark:text-[#E2D4C8] hover:border-[#8C5633] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <span>{copy.systems.demoShort}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {mode === 'home' && onViewAll && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onViewAll}
              className="group espresso-btn-secondary px-7 py-3 rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/15 dark:border-[#B37E56]/20 hover:bg-[#FAF5EE] dark:hover:bg-[#17100C] hover:border-[#8C5633] text-sm font-semibold text-[#1B100A] dark:text-[#FBF4EC] inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span>{copy.systems.viewAll}</span>
              <ArrowRight className="w-4 h-4 text-[#754426] dark:text-[#C4936E] rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </button>
          </div>
        )}
      </div>

      {/* Full Interactive System Detail & Gallery Modal (Portaled above Header) */}
      {modalSystem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="system-detail-modal-title"
            data-testid={`system-modal-${modalSystem.id}`}
            dir={copy.dir}
            className="fixed inset-0 z-[80] bg-black/88 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
            onClick={closeModal}
          >
            <div
              className="animate-panel-in w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0C0806] border border-[#3D2414]/20 dark:border-[#B37E56]/25 shadow-2xl my-auto"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Sticky Modal Header */}
              <div className="sticky top-0 z-20 px-4 sm:px-6 py-3.5 bg-[#140E0B] text-white border-b border-white/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#D6A680]">
                    <span dir="ltr" className="font-mono font-bold tracking-wider">
                      {modalSystem.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#E8D8C8]">
                      {modalSystem.categoryLabel}
                    </span>
                    {modalScreenshots.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span dir="ltr" className="font-mono tabular-nums">
                          {activeModalIndex + 1} / {modalScreenshots.length}
                        </span>
                      </>
                    )}
                  </div>
                  <h3
                    id="system-detail-modal-title"
                    className="mt-0.5 text-base sm:text-xl font-extrabold text-[#FBF4EC] truncate"
                  >
                    {modalSystem.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const targetName = modalSystem.name;
                      closeModal();
                      onRequestDemo(targetName);
                    }}
                    className="hidden sm:inline-flex espresso-btn-gradient text-white px-4 py-2 rounded-xl text-xs font-semibold items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>{copy.systems.requestDemo}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label={copy.systems.closeGallery}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Interactive Multi-Screen Gallery Stage */}
              {activeModalShot && (
                <div className="bg-[#080C18] border-b border-white/10">
                  <div className="relative flex items-center justify-center p-2.5 sm:p-4">
                    <div className="w-full max-h-[48vh] aspect-[1600/1016] flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0B1020]">
                      <img
                        key={`${modalSystem.id}-${activeModalShot.id}`}
                        src={activeModalShot.src}
                        alt={`${modalSystem.name} — ${activeModalShot.title}`}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {modalScreenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => stepModalScreen(-1)}
                          aria-label={copy.systems.prevScreen}
                          className="absolute start-4 sm:start-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/75 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepModalScreen(1)}
                          aria-label={copy.systems.nextScreen}
                          className="absolute end-4 sm:end-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/75 hover:bg-[#754426] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Active Screen Caption & Thumbnail Strip */}
                  <div className="px-4 sm:px-6 pb-4 pt-1 space-y-3">
                    <div>
                      <div className="text-sm font-bold text-[#FBF4EC]">
                        {activeModalShot.title}
                      </div>
                      <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#C8BEB4]">
                        {activeModalShot.caption}
                      </p>
                    </div>

                    {modalScreenshots.length > 1 && (
                      <div
                        role="listbox"
                        aria-label={`${modalSystem.name} — ${copy.systems.screensLabel}`}
                        className={`grid gap-2 ${
                          modalScreenshots.length === 7
                            ? 'grid-cols-4 sm:grid-cols-7'
                            : modalScreenshots.length === 6
                              ? 'grid-cols-3 sm:grid-cols-6'
                              : 'grid-cols-4 sm:grid-cols-8'
                        }`}
                      >
                        {modalScreenshots.map((shot, sIdx) => {
                          const active = sIdx === activeModalIndex;
                          return (
                            <button
                              key={shot.id}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() => {
                                setModalState({ systemId: modalSystem.id, index: sIdx });
                                setActiveScreenBySys((prev) => ({
                                  ...prev,
                                  [modalSystem.id]: sIdx,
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
                                {sIdx + 1}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Full System Details Section */}
              <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Description & Included Modules (7 cols) */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="text-sm sm:text-base font-bold text-[#6B3B1E] dark:text-[#D6A680]">
                      {modalSystem.tagline}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#523B2D] dark:text-[#B5A597]">
                      {modalSystem.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#3D2414]/10 dark:border-[#B37E56]/14">
                    <div className="text-xs font-semibold text-[#7D604E] dark:text-[#968375] mb-2.5 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#8C5633] dark:text-[#C4936E]" />
                      <span>{copy.systems.modulesLabel}</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
                      {modalSystem.modules.map((mod) => (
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
                </div>

                {/* Highlights & Architecture (5 cols) */}
                <div className="lg:col-span-5 space-y-4">
                  {modalSystem.highlights && modalSystem.highlights.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-[#7D604E] dark:text-[#968375] mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#8C5633] dark:text-[#C4936E]" />
                        <span>{copy.systems.highlightsLabel}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {modalSystem.highlights.map((hl) => (
                          <div
                            key={hl.label}
                            className="rounded-xl bg-[#FAF5EE] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14 px-3 py-2.5"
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

                  <div className="rounded-xl bg-[#FAF5EE] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14 px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#6B3B1E] dark:text-[#C4936E]">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{copy.systems.architectureLabel}</span>
                      <span aria-hidden="true" className="opacity-50">
                        ·
                      </span>
                      <span>{modalSystem.deploymentTime}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E4536] dark:text-[#A9988A]">
                      {modalSystem.architectureNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="px-5 sm:px-6 py-4 bg-[#FAF5EE] dark:bg-[#140E0B] border-t border-[#3D2414]/10 dark:border-white/10 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="espresso-btn-secondary px-5 py-2.5 rounded-xl bg-white dark:bg-[#1A130F] border border-[#3D2414]/15 dark:border-[#B37E56]/20 text-xs sm:text-sm font-semibold text-[#52392B] dark:text-[#BEB0A2] hover:text-[#1B100A] dark:hover:text-[#FBF4EC] cursor-pointer"
                >
                  {copy.systems.closeGallery}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const targetName = modalSystem.name;
                    closeModal();
                    onRequestDemo(targetName);
                  }}
                  className="group/btn espresso-btn-gradient text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>{copy.systems.requestDemo}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
