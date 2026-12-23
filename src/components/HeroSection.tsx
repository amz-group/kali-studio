import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Layers,
  MessageSquare,
} from 'lucide-react';
import type { PageId } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { KALI_LOGO_SRC, TECH_STACK_MARQUEE } from '../data/studioData';
import { AnimatedStat, SplitHeadingLine } from './MotionPrimitives';

interface HeroSectionProps {
  copy: StudioCopy;
  onNavigate: (page: PageId) => void;
}

export function HeroSection({ copy, onNavigate }: HeroSectionProps) {
  const [specialtyIdx, setSpecialtyIdx] = useState(0);
  const [typedText, setTypedText] = useState(copy.hero.specialties[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setSpecialtyIdx(0);
    setTypedText(copy.hero.specialties[0] ?? '');
    setIsDeleting(false);
  }, [copy.hero.specialties]);

  useEffect(() => {
    const currentPhrase = copy.hero.specialties[specialtyIdx] ?? '';
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && typedText === currentPhrase) {
      delay = 2200;
    } else if (isDeleting && typedText === '') {
      delay = 300;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setSpecialtyIdx((prev) => (prev + 1) % copy.hero.specialties.length);
      } else if (isDeleting) {
        setTypedText(currentPhrase.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, specialtyIdx, copy.hero.specialties]);

  const handleScrollDown = () => {
    const el = document.getElementById('featured-projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="relative min-h-[92vh] pt-28 pb-14 lg:pt-32 lg:pb-16 overflow-hidden bg-[#FCFBF9] dark:bg-[#040404] flex flex-col justify-between transition-colors duration-300">
        {/* Ambient Deep Roasted Espresso Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -start-24 w-[520px] h-[520px] rounded-full bg-[#C4936E]/14 dark:bg-[#754426]/20 blur-[140px] animate-ambient-float"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -end-24 w-[560px] h-[560px] rounded-full bg-[#A9744F]/10 dark:bg-[#5C321A]/18 blur-[150px] animate-ambient-float-slow"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto">
          {/* Start Column: Brand Typography, Typewriter, CTAs, 3 Stat Tiles */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1.5">
              <p className="text-sm font-semibold tracking-wide text-[#6B3B1E] dark:text-[#C4936E]">
                {copy.hero.kicker}
              </p>
              <p className="text-lg font-medium text-[#5A4030] dark:text-[#BEB0A2]">
                {copy.hero.greeting}
              </p>
            </div>

            <h1 className="text-[clamp(3.25rem,6vw,5.4rem)] font-extrabold leading-[1.02] tracking-tight text-balance">
              <span dir="ltr" className="block w-fit">
                <SplitHeadingLine text={copy.hero.titleLine1} offset={0} />
              </span>
              <span dir="ltr" className="block w-fit">
                <SplitHeadingLine text={copy.hero.titleLine2} offset={4} />
              </span>
            </h1>

            {/* Animated Typewriter Line matching Darya Digital */}
            <div className="min-h-[2.25rem] flex items-center text-xl sm:text-2xl font-semibold text-[#1B100A] dark:text-[#FBF4EC]">
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2.5px] h-6 ms-1.5 bg-[#8C5633] dark:bg-[#B37E56] animate-caret"
              />
            </div>

            <p className="text-base sm:text-[17px] leading-relaxed text-[#523B2D] dark:text-[#AE9D8F] max-w-xl">
              {copy.hero.description}
            </p>

            {/* Primary & Secondary Buttons with Tactile Hover & Arrow Glide */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group espresso-btn-gradient text-white px-6 py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4936E]"
              >
                <Layers className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group espresso-btn-secondary px-6 py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2.5 bg-white dark:bg-[#0E0A08] text-[#1B100A] dark:text-[#FBF4EC] border border-[#3D2414]/15 dark:border-[#B37E56]/20 hover:bg-[#FAF5EE] dark:hover:bg-[#17100C] hover:border-[#8C5633]/65 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F]"
              >
                <MessageSquare className="w-4 h-4 text-[#754426] dark:text-[#C4936E] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
                <span>{copy.hero.secondaryCta}</span>
              </button>
            </div>

            {/* 3 Metric Cards with Count-Up & Interactive Hover Sheen */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-3 max-w-lg">
              {copy.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="espresso-card-interactive rounded-2xl bg-white dark:bg-[#0E0A08]/95 border border-[#3D2414]/10 dark:border-[#B37E56]/15 px-3 sm:px-4 py-3.5 sm:py-4 shadow-[0_6px_22px_rgba(61,36,20,0.06)] dark:shadow-none hover:border-[#8C5633]/55"
                >
                  <AnimatedStat
                    value={stat.value}
                    highlightPlus
                    className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC]"
                  />
                  <div className="mt-1 text-[11px] sm:text-xs font-medium text-[#634A3B] dark:text-[#9E8C7D] leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* End Column: Glowing Deep Espresso Orbiter + Kali Studio Mascot + 4 Floating Tech Nodes */}
          <div className="lg:col-span-6 flex items-center justify-center py-4 lg:py-0">
            <div className="relative w-[290px] h-[290px] sm:w-[440px] sm:h-[440px] flex items-center justify-center">
              {/* Outer Dashed Orbital Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-[#8C5633]/30 dark:border-[#B37E56]/25 animate-orbit-ring"
              />
              {/* Middle Dashed Orbital Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-6 sm:inset-9 rounded-full border border-dashed border-[#8C5633]/40 dark:border-[#B37E56]/34 animate-orbit-ring-reverse"
              />

              {/* Subtle Expanding Halo Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-11 sm:inset-16 rounded-full border-2 border-[#8C5633]/35 dark:border-[#B37E56]/42 animate-halo-ring"
              />

              {/* Deep Roasted Espresso Halo Circle */}
              <div
                aria-hidden="true"
                className="absolute inset-11 sm:inset-16 rounded-full bg-gradient-to-br from-[#A9744F] via-[#6B3B1E] to-[#3B1E0F] dark:from-[#854E2D] dark:via-[#4B2613] dark:to-[#1A0C05] shadow-[0_18px_60px_rgba(117,68,38,0.28)] dark:shadow-[0_0_90px_rgba(117,68,38,0.45)] opacity-95"
              />

              {/* Centered Kali Studio Mascot Medallion */}
              <div className="relative z-10 w-[178px] h-[178px] sm:w-[272px] sm:h-[272px] rounded-full bg-[#FAF3E8] border-4 border-[#C4936E]/75 dark:border-[#B37E56]/70 shadow-[0_18px_40px_rgba(61,36,20,0.24)] dark:shadow-[0_24px_54px_rgba(0,0,0,0.72)] overflow-hidden flex items-center justify-center p-3 transition-transform duration-500 hover:scale-[1.05]">
                <img
                  src={KALI_LOGO_SRC}
                  alt="Kali Studio Mascot Emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain scale-105"
                />
              </div>

              {/* 4 Floating Orbital Tech Icons — crisp glass in Light Mode, obsidian-espresso in Dark Mode */}
              <div
                title={copy.hero.orbitLabels[0]}
                className="animate-float-1 absolute top-6 start-3 sm:top-10 sm:start-6 z-20 w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-white/95 dark:bg-gradient-to-br dark:from-[#20120B] dark:to-[#0A0604] border border-[#8C5633]/25 dark:border-[#B37E56]/38 shadow-[0_12px_28px_rgba(61,36,20,0.14)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center text-[#6B3B1E] dark:text-[#D4A784]"
              >
                <BrainCircuit className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div
                title={copy.hero.orbitLabels[1]}
                className="animate-float-2 absolute top-12 end-1 sm:top-16 sm:end-4 z-20 w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-br from-[#754426] to-[#3B1E0F] border border-[#D4A784]/40 shadow-[0_12px_28px_rgba(117,68,38,0.32)] dark:shadow-[0_12px_28px_rgba(117,68,38,0.45)] flex flex-col items-center justify-center text-white"
              >
                <Cloud className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div
                title={copy.hero.orbitLabels[2]}
                className="animate-float-3 absolute bottom-18 start-0 sm:bottom-24 sm:start-3 z-20 w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-[#FAF3E8] dark:bg-gradient-to-br dark:from-[#522B16] dark:to-[#231008] border border-[#8C5633]/28 dark:border-[#C4936E]/35 shadow-[0_12px_28px_rgba(61,36,20,0.14)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center text-[#5C2F16] dark:text-[#F3DFCE]"
              >
                <Code2 className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div
                title={copy.hero.orbitLabels[3]}
                className="animate-float-4 absolute bottom-8 end-3 sm:bottom-12 sm:end-8 z-20 w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-white/95 dark:bg-gradient-to-br dark:from-[#180E09] dark:to-[#070403] border border-[#8C5633]/25 dark:border-[#8C5633]/48 shadow-[0_12px_28px_rgba(61,36,20,0.14)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center text-[#6B3B1E] dark:text-[#C4936E]"
              >
                <Cpu className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              {/* Frosted Studio Identity Card at Bottom-Start of Circle */}
              <div className="espresso-card-interactive absolute bottom-1 start-3 sm:bottom-4 sm:start-10 z-30 rounded-2xl bg-white/95 dark:bg-[#0E0A08]/95 border border-[#3D2414]/14 dark:border-[#B37E56]/22 shadow-[0_14px_34px_rgba(61,36,20,0.14)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.6)] backdrop-blur-md px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl espresso-btn-gradient flex items-center justify-center text-white font-bold text-sm shrink-0">
                  K
                </div>
                <div>
                  <div
                    dir="ltr"
                    className="text-xs sm:text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC] leading-tight"
                  >
                    {copy.brandName}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#634A3B] dark:text-[#AE9D8F] leading-tight mt-0.5">
                    {copy.brandSubtitle}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator with animated gliding wheel dot matching Darya Digital */}
        <div className="relative z-10 mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleScrollDown}
            className="group flex flex-col items-center gap-2 text-xs font-medium text-[#634A3B] dark:text-[#9E8C7D] hover:text-[#754426] dark:hover:text-[#C4936E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] rounded-lg px-2 py-1"
          >
            <span className="w-6 h-9 rounded-full border border-[#3D2414]/25 dark:border-[#B37E56]/30 flex items-start justify-center p-1.5 group-hover:border-[#8C5633] dark:group-hover:border-[#B37E56] transition-colors">
              <span className="w-1 h-2 rounded-full bg-[#8C5633] dark:bg-[#B37E56] animate-scroll-wheel" />
            </span>
            <span>{copy.hero.scrollLabel}</span>
          </button>
        </div>
      </section>

      {/* Infinite Tech Stack Marquee Strip — forced LTR track so scrolling is 100% seamless in EN, KU & AR */}
      <div
        dir="ltr"
        className="relative overflow-hidden border-y border-[#3D2414]/10 dark:border-[#B37E56]/12 bg-[#F4EDE4] dark:bg-[#090706] py-4 transition-colors duration-300"
      >
        <div className="animate-marquee gap-3">
          {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="mx-2 flex items-center gap-2.5 rounded-xl bg-white dark:bg-[#110C09] border border-[#3D2414]/10 dark:border-[#B37E56]/14 px-4 py-2 shrink-0 shadow-[0_2px_10px_rgba(61,36,20,0.04)] dark:shadow-none transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="w-2 h-2 rounded-sm bg-gradient-to-br from-[#C4936E] to-[#6B3B1E] shrink-0" />
              <span className="text-sm font-semibold text-[#1B100A] dark:text-[#F3E6D8] whitespace-nowrap">
                {item.name}
              </span>
              <span className="text-xs text-[#735948] dark:text-[#8E7B6D] whitespace-nowrap">
                {item.domain}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
