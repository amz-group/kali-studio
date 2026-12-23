import { ArrowRight, Layers, Mail } from 'lucide-react';
import type { PageId } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { AnimatedStat, Reveal } from './MotionPrimitives';

interface StatsAndCtaBannerProps {
  copy: StudioCopy;
  onNavigate: (page: PageId) => void;
}

export function StatsAndCtaBanner({ copy, onNavigate }: StatsAndCtaBannerProps) {
  return (
    <section className="py-20 bg-[#FCFBF9] dark:bg-[#040404]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Darya Digital Signature Full-Width Gradient 4-Metric Banner in Deep Roasted Espresso */}
        <Reveal direction="scale">
          <div className="relative rounded-[28px] espresso-banner-gradient overflow-hidden px-6 sm:px-12 py-12 sm:py-14 border border-[#B37E56]/22 shadow-[0_22px_54px_-16px_rgba(74,39,20,0.45)] dark:shadow-[0_24px_60px_-15px_rgba(74,39,20,0.65)]">
            {/* Geometric circular highlights matching Darya Digital's banner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -start-20 w-72 h-72 rounded-full bg-white/8 animate-ambient-float"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -end-16 w-80 h-80 rounded-full bg-white/8 animate-ambient-float-slow"
            />

            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {copy.bannerStats.map((stat) => (
                <div key={stat.label}>
                  <AnimatedStat
                    value={stat.value}
                    durationMs={1250}
                    className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight"
                  />
                  <div className="mt-2 text-sm font-medium text-white/85">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Darya Digital Signature Centered Obsidian CTA Panel */}
        <Reveal staggerIndex={1}>
          <div className="relative rounded-[28px] bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 shadow-[0_14px_40px_rgba(32,18,10,0.06)] dark:shadow-none px-6 sm:px-12 py-14 sm:py-16 text-center overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[#754426]/12 dark:bg-[#754426]/22 blur-[95px] animate-ambient-float"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1E130C] dark:text-[#FBF4EC] text-balance">
                {copy.cta.headingStart}{' '}
                <span className="espresso-text-gradient">{copy.cta.headingAccent}</span>
              </h2>
              <p className="mt-4 text-base text-[#5C4435] dark:text-[#A9988A]">
                {copy.cta.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="group espresso-btn-gradient text-white px-7 py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-6" />
                  <span>{copy.cta.primaryBtn}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('systems')}
                  className="group espresso-btn-secondary px-7 py-3.5 rounded-2xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/14 dark:border-[#B37E56]/20 hover:border-[#A9744F] text-sm font-semibold text-[#1E130C] dark:text-[#FBF4EC] inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
                >
                  <Layers className="w-4 h-4 text-[#8C5633] dark:text-[#C4936E] transition-transform duration-300 group-hover:scale-110" />
                  <span>{copy.cta.secondaryBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

