import { useEffect, useState } from 'react';
import { KALI_LOGO_SRC } from '../data/studioData';

interface SplashScreenProps {
  brandName: string;
  subtitle: string;
  onReveal?: () => void;
}

const SPLASH_CH_DELAYS = [
  'ch-delay-0',
  'ch-delay-1',
  'ch-delay-2',
  'ch-delay-3',
  'ch-delay-4',
  'ch-delay-5',
  'ch-delay-6',
  'ch-delay-7',
  'ch-delay-8',
  'ch-delay-9',
  'ch-delay-10',
  'ch-delay-11',
];

export function SplashScreen({ brandName, subtitle, onReveal }: SplashScreenProps) {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'gone'>(() => {
    if (typeof window === 'undefined') return 'gone';
    if (
      window.location.search.includes('autostart=1') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'gone';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'gone') {
      onReveal?.();
      return;
    }

    if (phase === 'visible') {
      const leaveTimer = window.setTimeout(() => {
        setPhase('leaving');
        onReveal?.();
      }, 1050);
      return () => window.clearTimeout(leaveTimer);
    }

    const removeTimer = window.setTimeout(() => {
      setPhase('gone');
    }, 520);
    return () => window.clearTimeout(removeTimer);
  }, [phase, onReveal]);

  if (phase === 'gone') return null;

  return (
    <div
      aria-hidden={phase === 'leaving'}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FCFBF9] dark:bg-[#040404] text-[#1B100A] dark:text-[#F6EFEA] transition-all duration-500 ease-out ${
        phase === 'leaving'
          ? 'opacity-0 scale-105 pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
    >
      {/* Breathing Ambient Espresso Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full espresso-ambient-glow-1 animate-sp-breathe"
      />

      {/* Emblem with Dual Expanding Pulse Rings + 3D Pop-Out Cutout Squirrel */}
      <div className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute w-28 h-28 rounded-full border border-[#8C5633]/45 dark:border-[#B37E56]/55 animate-sp-pulse"
        />
        <span
          aria-hidden="true"
          className="absolute w-28 h-28 rounded-full border border-[#754426]/35 dark:border-[#754426]/50 animate-sp-pulse-delay"
        />

        <div className="relative z-10 w-28 h-28 flex items-center justify-center animate-sp-pop">
          <span
            aria-hidden="true"
            className="hero-3d-espresso-disc absolute inset-2.5 rounded-full"
          />
          <img
            src={KALI_LOGO_SRC}
            alt="Kali Studio"
            decoding="async"
            referrerPolicy="no-referrer"
            className="relative z-10 w-[108px] h-[108px] -mt-2 object-contain drop-shadow-[0_16px_22px_rgba(10,4,2,0.58)]"
          />
        </div>
      </div>

      {/* Letter-by-Letter Staggered Brand Rise */}
      <div className="mt-7 text-3xl sm:text-4xl font-extrabold tracking-tight" dir="ltr">
        {Array.from(brandName).map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className={`animate-sp-rise ${
              SPLASH_CH_DELAYS[Math.min(idx, SPLASH_CH_DELAYS.length - 1)]
            }`}
          >
            <span className="espresso-text-gradient inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        ))}
      </div>

      {/* Subtitle Fade */}
      <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-[#6B5344] dark:text-[#A69283] animate-sp-fade">
        {subtitle}
      </p>

      {/* Roasted Espresso Progress Bar */}
      <div className="mt-6 w-44 h-1 rounded-full bg-[#E8DDD1] dark:bg-[#17110E] overflow-hidden">
        <div className="h-full w-full rounded-full espresso-banner-gradient animate-sp-bar" />
      </div>
    </div>
  );
}
