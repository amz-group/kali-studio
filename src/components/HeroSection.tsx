import { useEffect, useRef, useState } from 'react';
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
import { KALI_MASCOT_3D_SRC, TECH_STACK_MARQUEE } from '../data/studioData';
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

  /* Interactive 60fps 3D tilt on desktop hover without React re-renders */
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    if (!scene || !stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !hasFinePointer) return;

    let targetRx = 2;
    let targetRy = -4;
    let currentRx = 2;
    let currentRy = -4;
    let rafId = 0;

    const animate = () => {
      currentRx += (targetRx - currentRx) * 0.12;
      currentRy += (targetRy - currentRy) * 0.12;
      stage.style.transform = `rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;

      if (Math.abs(targetRx - currentRx) > 0.04 || Math.abs(targetRy - currentRy) > 0.04) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };

    const handleMove = (event: PointerEvent) => {
      const rect = scene.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetRy = nx * 11;
      targetRx = -ny * 9;
      schedule();
    };

    const handleLeave = () => {
      targetRx = 2;
      targetRy = -4;
      schedule();
    };

    scene.addEventListener('pointermove', handleMove, { passive: true });
    scene.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      scene.removeEventListener('pointermove', handleMove);
      scene.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <section className="relative min-h-[92vh] pt-28 pb-14 lg:pt-32 lg:pb-16 overflow-hidden bg-[#FCFBF9] dark:bg-[#040404] flex flex-col justify-between transition-colors duration-300">
        {/* Zero-Blur Ambient Deep Roasted Espresso Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 -start-32 w-[620px] h-[620px] rounded-full espresso-ambient-glow-1"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -end-32 w-[640px] h-[640px] rounded-full espresso-ambient-glow-2"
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

          {/* End Column: Interactive 3D Cutout Mascot Showcase (Zero Background, Popping Out of Glowing Espresso Sphere) */}
          <div className="lg:col-span-6 flex items-center justify-center py-6 lg:py-0">
            <div
              ref={sceneRef}
              className="hero-3d-scene relative w-[310px] h-[310px] sm:w-[465px] sm:h-[465px] flex items-center justify-center select-none"
            >
              <div
                ref={stageRef}
                className="hero-3d-stage relative w-full h-full flex items-center justify-center"
              >
                {/* Outer Dashed Orbital Ring + Glowing Crema Dots */}
                <div
                  aria-hidden="true"
                  className="hero-3d-ring-layer absolute inset-1 sm:inset-2 rounded-full border border-dashed border-[#8C5633]/35 dark:border-[#C4936E]/26 animate-orbit-ring"
                >
                  <span className="absolute top-[16%] start-[7%] w-2 h-2 rounded-full bg-[#F3D8BF] shadow-[0_0_12px_rgba(243,216,191,0.9)]" />
                  <span className="absolute bottom-[20%] end-[5%] w-1.5 h-1.5 rounded-full bg-[#D9A77F] shadow-[0_0_10px_rgba(217,167,127,0.85)]" />
                </div>

                {/* Middle Dashed Orbital Ring + Glowing Crema Dot */}
                <div
                  aria-hidden="true"
                  className="hero-3d-ring-layer absolute inset-7 sm:inset-10 rounded-full border border-dashed border-[#8C5633]/42 dark:border-[#C4936E]/34 animate-orbit-ring-reverse"
                >
                  <span className="absolute top-[42%] end-[-4px] w-2 h-2 rounded-full bg-[#FAF0E6] shadow-[0_0_12px_rgba(250,240,230,0.9)]" />
                  <span className="absolute bottom-[18%] start-[6%] w-1.5 h-1.5 rounded-full bg-[#E5BB97] shadow-[0_0_10px_rgba(229,187,151,0.85)]" />
                </div>

                {/* Expanding Atmospheric Pulse Ring */}
                <div
                  aria-hidden="true"
                  className="hero-3d-ring-layer absolute inset-10 sm:inset-[56px] rounded-full border border-[#A9744F]/42 dark:border-[#C4936E]/40 animate-halo-ring"
                />

                {/* 3D Lit Deep Roasted Espresso Sphere Backdrop */}
                <div
                  aria-hidden="true"
                  className="hero-3d-espresso-disc absolute inset-10 sm:inset-[56px] rounded-full overflow-hidden"
                >
                  {/* Delicate Concentric Inner Studio Rings matching reference */}
                  <div className="absolute inset-5 sm:inset-7 rounded-full border border-white/12" />
                  <div className="absolute inset-11 sm:inset-14 rounded-full border border-white/8" />
                  {/* Top-left studio rim sheen */}
                  <div className="absolute -top-10 -start-10 w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-radial from-white/30 via-[#F3D8BF]/12 to-transparent" />
                </div>

                {/* Transparent-Background 3D Cutout Squirrel Mascot Popping Out Beyond the Sphere */}
                <div className="hero-3d-mascot-wrap relative z-20 -mt-7 sm:-mt-11 w-[238px] h-[246px] sm:w-[356px] sm:h-[370px] flex items-center justify-center pointer-events-none">
                  <img
                    src={KALI_MASCOT_3D_SRC}
                    alt="Kali Studio 3D Mascot"
                    decoding="async"
                    fetchPriority="high"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="hero-3d-mascot-img w-full h-full object-contain"
                  />
                </div>

                {/* 4 Floating Tilted 3D Tech Nodes at the 4 Orbit Corners */}
                <div className="hero-3d-badge-1 absolute top-7 start-3 sm:top-11 sm:start-6 z-30">
                  <div
                    title={copy.hero.orbitLabels[0]}
                    className="animate-float-1 hero-3d-tile-bevel w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-br from-[#2B180E] via-[#1B0E08] to-[#0D0603] border border-[#D4A784]/35 flex items-center justify-center text-[#F3D8BF] transition-transform duration-300 hover:scale-110"
                  >
                    <BrainCircuit className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>

                <div className="hero-3d-badge-2 absolute top-14 end-1 sm:top-18 sm:end-4 z-30">
                  <div
                    title={copy.hero.orbitLabels[1]}
                    className="animate-float-2 hero-3d-tile-bevel w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-br from-[#C4895C] via-[#8F532E] to-[#4A2512] border border-[#F5DEC8]/45 flex items-center justify-center text-white transition-transform duration-300 hover:scale-110"
                  >
                    <Cloud className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>

                <div className="hero-3d-badge-3 absolute bottom-20 start-0 sm:bottom-28 sm:start-3 z-30">
                  <div
                    title={copy.hero.orbitLabels[2]}
                    className="animate-float-3 hero-3d-tile-bevel w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-br from-[#6B3B1E] via-[#462310] to-[#1F0E06] border border-[#D9A77F]/40 flex items-center justify-center text-[#FAF0E6] transition-transform duration-300 hover:scale-110"
                  >
                    <Code2 className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>

                <div className="hero-3d-badge-4 absolute bottom-7 end-3 sm:bottom-11 sm:end-7 z-30">
                  <div
                    title={copy.hero.orbitLabels[3]}
                    className="animate-float-4 hero-3d-tile-bevel w-12 h-12 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-br from-[#A66B41] via-[#6D3B1D] to-[#34180B] border border-[#E5BB97]/42 flex items-center justify-center text-white transition-transform duration-300 hover:scale-110"
                  >
                    <Cpu className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>

                {/* Tilted Floating Frosted Studio Identity Card at Bottom-Start (matching reference) */}
                <div className="hero-3d-nameplate absolute bottom-1 start-3 sm:bottom-5 sm:start-9 z-40">
                  <div className="rounded-2xl bg-white/95 dark:bg-[#0D0806]/92 border border-[#3D2414]/15 dark:border-[#C4936E]/26 shadow-[0_18px_40px_rgba(61,36,20,0.18)] dark:shadow-[0_20px_46px_rgba(0,0,0,0.78)] backdrop-blur-md px-3.5 sm:px-4.5 py-2.5 sm:py-3 flex items-center gap-3">
                    <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#F4E6D8] dark:bg-[#23140C] border border-[#A9744F]/35 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-[#A9744F] to-[#F3D8BF] shadow-[0_0_10px_rgba(229,187,151,0.9)]" />
                    </span>
                    <div>
                      <div
                        dir="ltr"
                        className="text-xs sm:text-sm font-extrabold text-[#1B100A] dark:text-[#FBF4EC] leading-tight tracking-tight"
                      >
                        {copy.brandName}
                      </div>
                      <div className="text-[11px] sm:text-xs text-[#634A3B] dark:text-[#B9A494] leading-tight mt-0.5">
                        {copy.brandSubtitle}
                      </div>
                    </div>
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
