import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Bookmark,
  Cpu,
  ExternalLink,
  HeartPulse,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { Lang, ProjectCategory, ProjectItem } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { getLocalizedProjects } from '../data/localizedContent';
import { filterProjects } from '../utils/studioLogic';
import { Reveal } from './MotionPrimitives';

interface ProjectsSectionProps {
  mode: 'home' | 'full';
  lang: Lang;
  copy: StudioCopy;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewAll?: () => void;
  onRequestProject: (topic: string) => void;
}

export function ProjectsSection({
  mode,
  lang,
  copy,
  favorites,
  onToggleFavorite,
  onViewAll,
  onRequestProject,
}: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const localizedProjects = getLocalizedProjects(lang);
  const selectedProject: ProjectItem | null =
    localizedProjects.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    if (!selectedProjectId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProjectId(null);
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [selectedProjectId]);

  const categories: Array<{ id: ProjectCategory; label: string }> = [
    { id: 'all', label: copy.projects.allCategories },
    { id: 'web', label: copy.projects.categoryLabels.web },
    { id: 'enterprise', label: copy.projects.categoryLabels.enterprise },
    { id: 'ai', label: copy.projects.categoryLabels.ai },
    { id: 'cloud', label: copy.projects.categoryLabels.cloud },
  ];

  const baseProjects =
    mode === 'home'
      ? localizedProjects
      : filterProjects(localizedProjects, category, searchQuery);

  const visibleProjects = savedOnly
    ? baseProjects.filter((p) => favorites.includes(p.id))
    : baseProjects;

  return (
    <section
      id="featured-projects"
      className={`${
        mode === 'full' ? 'pt-28 pb-24' : 'py-24'
      } bg-[#FCFBF9] dark:bg-[#040404] transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Darya-style two-tone heading */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] text-balance">
              {copy.projects.headingStart}{' '}
              <span className="espresso-text-gradient">{copy.projects.headingAccent}</span>
            </h2>
            <p className="mt-3.5 text-base text-[#5E4536] dark:text-[#9E8C7D]">
              {copy.projects.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Interactive Controls on Full Projects Page */}
        {mode === 'full' && (
          <div className="mt-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={copy.projects.headingAccent}
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/14 shadow-[0_6px_20px_rgba(61,36,20,0.05)] dark:shadow-none"
            >
              {categories.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 active:scale-95 ${
                      active
                        ? 'espresso-btn-gradient text-white font-semibold'
                        : 'text-[#52392B] dark:text-[#BEB0A2] hover:bg-[#754426]/8 dark:hover:bg-[#B37E56]/10 hover:text-[#1B100A] dark:hover:text-[#FBF4EC]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 lg:w-72">
                <Search className="w-4 h-4 text-[#7D6353] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.projects.searchPlaceholder}
                  aria-label={copy.projects.searchPlaceholder}
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/14 dark:border-[#B37E56]/18 text-sm text-[#1B100A] dark:text-[#FBF4EC] placeholder:text-[#8A6D5C] focus:outline-none focus:ring-2 focus:ring-[#A9744F] transition-shadow"
                />
              </div>
              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                aria-pressed={savedOnly}
                className={`espresso-btn-secondary px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 ${
                  savedOnly
                    ? 'bg-[#754426]/14 dark:bg-[#754426]/24 border-[#8C5633] dark:border-[#A9744F] text-[#5C2F16] dark:text-[#E2B996]'
                    : 'bg-white dark:bg-[#0E0A08] border-[#3D2414]/14 dark:border-[#B37E56]/18 text-[#52392B] dark:text-[#BEB0A2] hover:border-[#8C5633]/60'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{copy.projects.savedOnly}</span>
                <span dir="ltr" className="font-mono tabular-nums text-xs opacity-80">
                  ({favorites.length})
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Projects 3-Column Card Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/10 dark:border-[#B37E56]/14 p-12 text-center shadow-[0_8px_28px_rgba(61,36,20,0.05)] dark:shadow-none">
            <h3 className="text-xl font-bold text-[#1B100A] dark:text-[#FBF4EC]">
              {copy.projects.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#5E4536] dark:text-[#9E8C7D]">
              {copy.projects.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
                setSavedOnly(false);
              }}
              className="mt-5 px-5 py-2.5 rounded-xl espresso-btn-gradient text-white text-sm font-semibold cursor-pointer"
            >
              {copy.projects.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => {
              const isSaved = favorites.includes(project.id);
              const showPhoto = Boolean(project.image && !imgErrors[project.id]);

              return (
                <Reveal key={project.id} staggerIndex={idx % 6} className="h-full">
                  <article className="espresso-card-interactive group h-full rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/14 overflow-hidden flex flex-col hover:border-[#8C5633]/60 shadow-[0_10px_30px_rgba(61,36,20,0.06)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.68)]">
                    {/* Top Visual Media Frame */}
                    <div className="relative h-56 overflow-hidden bg-[#140C07]">
                      {showPhoto ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${project.accentGradient} p-5 flex flex-col justify-between relative overflow-hidden`}
                        >
                          <div
                            aria-hidden="true"
                            className="absolute -top-10 -start-10 w-36 h-36 rounded-full bg-white/10"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute -bottom-12 -end-10 w-40 h-40 rounded-full bg-black/25"
                          />
                          <div className="relative z-10 pe-12 flex items-center gap-2 text-white/85 text-xs font-medium">
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{project.year}</span>
                          </div>
                          <div className="relative z-10 mx-auto w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white shadow-lg">
                            {project.category === 'ai' ? (
                              <Cpu className="w-8 h-8" />
                            ) : (
                              <HeartPulse className="w-8 h-8" />
                            )}
                          </div>
                          <div className="relative z-10 text-center text-xs text-white/90 font-mono tracking-wide">
                            {project.stack.slice(0, 3).join(' · ')}
                          </div>
                        </div>
                      )}

                      {/* Subtle gradient scrim for crisp corner text legibility */}
                      {showPhoto && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-black/20"
                        />
                      )}

                      {/* Bookmark / Shortlist Button */}
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(project.id)}
                        aria-label={
                          isSaved
                            ? `${copy.projects.removeShortlist}: ${project.title}`
                            : `${copy.projects.saveShortlist}: ${project.title}`
                        }
                        aria-pressed={isSaved}
                        className={`absolute top-4 end-4 z-20 w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer ${
                          isSaved
                            ? 'bg-[#754426] border-[#D4A784]/60 text-white'
                            : 'bg-black/55 border-white/25 text-white hover:bg-black/80'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>

                      {/* Clean corner discipline label on photo media only */}
                      {showPhoto && (
                        <div className="absolute bottom-3.5 start-4 z-10 text-xs font-semibold text-[#FBF4EC]">
                          {project.categoryLabel}
                        </div>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-[#7D604E] dark:text-[#9E8C7D] font-medium">
                        <span>{project.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-2.5 text-xl font-bold text-[#1B100A] dark:text-[#FBF4EC] tracking-tight group-hover:text-[#6B3B1E] dark:group-hover:text-[#E2B996] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#523B2D] dark:text-[#A9988A] line-clamp-3 flex-1">
                        {project.summary}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#3D2414]/10 dark:border-[#B37E56]/12 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-xs text-[#7D604E] dark:text-[#8E7B6D]">
                            {project.impactLabel}
                          </div>
                          <div className="mt-0.5 text-base sm:text-lg font-extrabold text-[#6B3B1E] dark:text-[#C4936E] tabular-nums truncate">
                            {project.impactValue}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${copy.projects.visitLive}: ${project.title}`}
                              title={copy.projects.visitLive}
                              className="espresso-btn-secondary w-11 h-11 rounded-xl bg-[#FAF5EE] dark:bg-[#150F0B] border border-[#3D2414]/14 dark:border-[#B37E56]/20 hover:border-[#8C5633] text-[#3D2414] dark:text-[#C4936E] flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F]"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedProjectId(project.id)}
                            aria-label={`${copy.projects.viewCaseStudy}: ${project.title}`}
                            className="w-11 h-11 rounded-xl espresso-btn-gradient text-white flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4936E]"
                          >
                            <ArrowRight className="w-5 h-5 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Home View-All Button */}
        {mode === 'home' && onViewAll && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={onViewAll}
              className="group espresso-btn-secondary px-7 py-3.5 rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/15 dark:border-[#B37E56]/20 hover:bg-[#FAF5EE] dark:hover:bg-[#17100C] hover:border-[#8C5633] text-sm font-semibold text-[#1B100A] dark:text-[#FBF4EC] inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span>{copy.projects.viewAll}</span>
              <ArrowRight className="w-4 h-4 text-[#754426] dark:text-[#C4936E] rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </button>
          </div>
        )}
      </div>

      {/* Case Study Detail Modal — Portaled above fixed header/dock without full-screen GPU blur */}
      {selectedProject &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/78"
            onClick={() => setSelectedProjectId(null)}
          >
            <div
              className="animate-panel-in relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/15 dark:border-[#B37E56]/22 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Header Media */}
            <div className="relative h-60 sm:h-72 bg-[#140C07] overflow-hidden">
              {selectedProject.image && !imgErrors[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div
                  className={`w-full h-full bg-gradient-to-br ${selectedProject.accentGradient} flex items-center justify-center`}
                >
                  <Sparkles className="w-12 h-12 text-white/80" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/35 to-black/15"
              />
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label={copy.projects.closeLabel}
                className="absolute top-4 end-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 border border-white/25 text-white flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-90"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 start-6 end-6">
                <div className="text-xs font-semibold text-[#E8C5A5]">
                  {selectedProject.categoryLabel} · {selectedProject.year}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl sm:text-3xl font-extrabold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-[#3D2414]/10 dark:border-[#B37E56]/14">
                <div>
                  <div className="text-xs font-semibold text-[#7D604E] dark:text-[#968375]">
                    {copy.projects.clientLabel}
                  </div>
                  <div className="mt-1 text-base font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                    {selectedProject.client}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#7D604E] dark:text-[#968375]">
                    {copy.projects.impactLabel}
                  </div>
                  <div className="mt-1 text-base font-extrabold text-[#6B3B1E] dark:text-[#C4936E] tabular-nums">
                    {selectedProject.impactValue}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                    {copy.projects.challengeLabel}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#523B2D] dark:text-[#B4A395]">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                    {copy.projects.solutionLabel}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#523B2D] dark:text-[#B4A395]">
                    {selectedProject.solution}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                    {copy.projects.stackLabel}
                  </h4>
                  <p
                    dir="ltr"
                    className="mt-1.5 w-fit text-sm font-mono text-[#6B3B1E] dark:text-[#C4936E]"
                  >
                    {selectedProject.stack.join('  ·  ')}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="espresso-btn-secondary px-5 py-2.5 rounded-xl bg-white dark:bg-[#140F0C] border border-[#3D2414]/15 dark:border-[#B37E56]/20 text-sm font-medium text-[#52392B] dark:text-[#BEB0A2] hover:text-[#1B100A] dark:hover:text-[#FBF4EC] cursor-pointer"
                >
                  {copy.projects.closeLabel}
                </button>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="espresso-btn-secondary px-5 py-2.5 rounded-xl bg-[#FAF5EE] dark:bg-[#150F0B] border border-[#8C5633]/45 text-sm font-semibold text-[#5C2F16] dark:text-[#D1A27E] hover:border-[#8C5633] inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>{copy.projects.visitLive}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProjectId(null);
                    onRequestProject(`${copy.projects.similarPrefix} ${title}`);
                  }}
                  className="group px-6 py-2.5 rounded-xl espresso-btn-gradient text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{copy.projects.requestSimilar}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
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
