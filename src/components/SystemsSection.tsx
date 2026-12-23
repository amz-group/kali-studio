import { useState } from 'react';
import { ArrowRight, CheckCircle2, Server, ShieldCheck } from 'lucide-react';
import type { Lang, SystemCategory } from '../types/studio';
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
  const localizedSystems = getLocalizedSystems(lang);
  const [category, setCategory] = useState<SystemCategory>('all');
  const [selectedSystemId, setSelectedSystemId] = useState<string>(localizedSystems[0].id);

  const systemTabs: Array<{ id: SystemCategory; label: string }> = [
    { id: 'all', label: copy.systems.allSystems },
    { id: 'enterprise', label: copy.systems.categoryLabels.enterprise },
    { id: 'commerce', label: copy.systems.categoryLabels.commerce },
    { id: 'cloud', label: copy.systems.categoryLabels.cloud },
    { id: 'sector', label: copy.systems.categoryLabels.sector },
  ];

  const visibleSystems =
    mode === 'home'
      ? localizedSystems.slice(0, 3)
      : filterSystems(localizedSystems, category);

  const inspectedSystem =
    visibleSystems.find((item) => item.id === selectedSystemId) ?? visibleSystems[0];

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

        {mode === 'full' && (
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label={copy.systems.headingAccent}
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/14 shadow-[0_6px_20px_rgba(61,36,20,0.05)] dark:shadow-none"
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

        {/* Systems Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSystems.map((sys, idx) => {
            const isSelected = mode === 'full' && inspectedSystem?.id === sys.id;
            return (
              <Reveal key={sys.id} staggerIndex={idx % 6} className="h-full">
                <article
                  className={`espresso-card-interactive group h-full rounded-3xl bg-white dark:bg-[#0E0A08] border flex flex-col justify-between overflow-hidden shadow-[0_10px_28px_rgba(61,36,20,0.05)] dark:shadow-none ${
                    isSelected
                      ? 'border-[#8C5633] dark:border-[#A9744F] shadow-[0_14px_34px_rgba(117,68,38,0.22)]'
                      : 'border-[#3D2414]/12 dark:border-[#B37E56]/14 hover:border-[#8C5633]/60'
                  }`}
                >
                  {/* Top Deep Roasted Espresso Gradient Accent Band */}
                  <div
                    className={`px-6 py-5 bg-gradient-to-r ${sys.accentGradient} text-white flex items-center justify-between gap-3`}
                  >
                    <div>
                      <div className="text-[11px] font-mono tracking-wider text-white/85">
                        {sys.code} · {sys.categoryLabel}
                      </div>
                      <h3
                        dir="ltr"
                        className="mt-1 w-fit text-xl font-extrabold tracking-tight"
                      >
                        {sys.name}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <Server className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-sm font-semibold text-[#6B3B1E] dark:text-[#C4936E]">
                      {sys.tagline}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#523B2D] dark:text-[#A9988A] flex-1">
                      {sys.description}
                    </p>

                    {/* Deployment & SLA Row */}
                    <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-[#3D2414]/10 dark:border-[#B37E56]/12">
                      <div>
                        <div className="text-[11px] font-semibold text-[#7D604E] dark:text-[#8E7B6D]">
                          {copy.systems.deploymentLabel}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC] tabular-nums">
                          {sys.deploymentTime}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold text-[#7D604E] dark:text-[#8E7B6D]">
                          {copy.systems.slaLabel}
                        </div>
                        <div
                          dir="ltr"
                          className="mt-0.5 w-fit text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC] tabular-nums"
                        >
                          {sys.uptimeSla}
                        </div>
                      </div>
                    </div>

                    {/* Clean unboxed module summary */}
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

                      {mode === 'full' && (
                        <button
                          type="button"
                          onClick={() => setSelectedSystemId(sys.id)}
                          className={`espresso-btn-secondary px-3.5 py-2.5 rounded-xl text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#754426]/14 dark:bg-[#754426]/24 border-[#8C5633] dark:border-[#A9744F] text-[#5C2F16] dark:text-[#E2B996]'
                              : 'bg-white dark:bg-[#140F0C] border-[#3D2414]/15 dark:border-[#B37E56]/18 text-[#52392B] dark:text-[#BEB0A2] hover:border-[#8C5633]/60'
                          }`}
                        >
                          {copy.systems.specsBtn}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive System Architecture Inspector on Full Page */}
        {mode === 'full' && inspectedSystem && (
          <div
            key={inspectedSystem.id}
            className="animate-panel-in mt-10 rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/18 p-6 sm:p-8 shadow-[0_12px_32px_rgba(61,36,20,0.06)] dark:shadow-none"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono text-[#6B3B1E] dark:text-[#C4936E]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {inspectedSystem.code} · {copy.systems.architectureLabel}
                  </span>
                </div>
                <h3 dir="ltr" className="w-fit text-2xl font-extrabold text-[#1B100A] dark:text-[#FBF4EC]">
                  {inspectedSystem.name}
                </h3>
                <p className="text-sm text-[#523B2D] dark:text-[#AE9D8F]">
                  {inspectedSystem.architectureNote}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onRequestDemo(inspectedSystem.name)}
                className="group espresso-btn-gradient text-white px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap self-start lg:self-center"
              >
                <span>{copy.systems.requestDemo}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-[#3D2414]/10 dark:border-[#B37E56]/14">
              <div className="text-xs font-semibold text-[#7D604E] dark:text-[#8E7B6D] mb-3">
                {copy.systems.modulesLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {inspectedSystem.modules.map((mod) => (
                  <div
                    key={mod}
                    className="espresso-card-interactive rounded-xl bg-[#FAF5EE] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/12 px-3.5 py-3 flex items-center gap-2 text-sm font-medium text-[#1B100A] dark:text-[#F3E6D8]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8C5633] dark:text-[#B37E56] shrink-0" />
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>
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
    </section>
  );
}
