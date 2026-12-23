import { useState } from 'react';
import { ArrowRight, Award } from 'lucide-react';
import type { Lang } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { getLocalizedAwards } from '../data/localizedContent';
import { filterAwards } from '../utils/studioLogic';
import { Reveal } from './MotionPrimitives';

interface AwardsSectionProps {
  mode: 'home' | 'full';
  lang: Lang;
  copy: StudioCopy;
  onViewAll?: () => void;
}

const YEARS = ['all', '2026', '2025', '2024'];

export function AwardsSection({ mode, lang, copy, onViewAll }: AwardsSectionProps) {
  const [selectedYear, setSelectedYear] = useState('all');

  const localizedAwards = getLocalizedAwards(lang);
  const awards =
    mode === 'home'
      ? localizedAwards.slice(0, 4)
      : filterAwards(localizedAwards, selectedYear);

  return (
    <section
      id="awards-section"
      className={`${
        mode === 'full' ? 'pt-28 pb-24' : 'py-24'
      } bg-[#FCFBF9] dark:bg-[#040404]`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1E130C] dark:text-[#FBF4EC] text-balance">
              {copy.awards.headingStart}{' '}
              <span className="espresso-text-gradient">{copy.awards.headingAccent}</span>
            </h2>
            <p className="mt-3 text-base text-[#5E4739] dark:text-[#9E8C7D]">
              {copy.awards.subtitle}
            </p>
          </div>

          {mode === 'full' ? (
            <div
              role="tablist"
              aria-label={copy.awards.allYears}
              className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/14 shadow-[0_6px_20px_rgba(32,18,10,0.05)] dark:shadow-none self-start md:self-auto"
            >
              {YEARS.map((year) => {
                const active = selectedYear === year;
                return (
                  <button
                    key={year}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedYear(year)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'espresso-btn-gradient text-white font-semibold'
                        : 'text-[#5C4435] dark:text-[#BEB0A2] hover:text-[#1E130C] dark:hover:text-[#FBF4EC] hover:bg-[#F5EFE7] dark:hover:bg-[#19120E]'
                    }`}
                  >
                    {year === 'all' ? copy.awards.allYears : year}
                  </button>
                );
              })}
            </div>
          ) : (
            onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="group espresso-btn-secondary px-5 py-2.5 rounded-xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/14 dark:border-[#B37E56]/20 hover:border-[#A9744F] text-sm font-semibold text-[#1E130C] dark:text-[#FBF4EC] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap self-start md:self-auto"
              >
                <span>{copy.awards.viewAll}</span>
                <ArrowRight className="w-4 h-4 text-[#8C5633] dark:text-[#C4936E] transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </button>
            )
          )}
        </div>

        {/* Clean Editorial Awards Table-List */}
        <Reveal>
          <div className="mt-12 rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/14 shadow-[0_12px_36px_rgba(32,18,10,0.06)] dark:shadow-none overflow-hidden divide-y divide-[#3D2414]/10 dark:divide-[#B37E56]/12">
            {awards.map((award) => (
              <div
                key={award.id}
                className="group px-6 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-all duration-250 hover:bg-[#FAF6F0] dark:hover:bg-[#150F0B]"
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#754426]/14 dark:bg-[#754426]/18 text-[#6B3B1E] dark:text-[#C4936E] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Award className="w-4 h-4" />
                  </span>
                  <span className="font-mono font-bold text-base tabular-nums text-[#6B3B1E] dark:text-[#C4936E]">
                    {award.year}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h3 className="text-lg font-bold text-[#1E130C] dark:text-[#FBF4EC] transition-colors group-hover:text-[#6B3B1E] dark:group-hover:text-[#D4A67C]">
                    {award.title}
                  </h3>
                  <p className="text-sm text-[#5E4739] dark:text-[#9E8C7D]">
                    {award.organization}
                  </p>
                </div>

                <div className="md:col-span-3 text-sm font-medium text-[#3D2414] dark:text-[#E5D4C3]">
                  <span dir="ltr" className="inline-block">
                    {award.project}
                  </span>
                </div>

                <div className="md:col-span-2 md:text-end text-xs text-[#6E5647] dark:text-[#8E7B6D]">
                  <span className="font-medium">{award.category}</span>
                  <span className="block mt-0.5">{award.location}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
