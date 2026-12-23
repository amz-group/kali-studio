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
        className="pointer-events-none absolute w-[380px] h-[380px] rounded-full bg-gradient-to-br from-[#7C4A2B]/18 dark:from-[#7C4A2B]/32 via-[#4A2511]/12 dark:via-[#4A2511]/26 to-transparent blur-[110px] animate-sp-breathe"
      />

      {/* Emblem with Dual Expanding Pulse Rings matching Darya Digital Splash */}
      <div className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute w-24 h-24 rounded-full border border-[#8C5633]/45 dark:border-[#B37E56]/55 animate-sp-pulse"
        />
        <span
          aria-hidden="true"
          className="absolute w-24 h-24 rounded-full border border-[#754426]/35 dark:border-[#754426]/50 animate-sp-pulse-delay"
        />

        <div className="relative z-10 w-24 h-24 rounded-full bg-[#FAF3E8] border-2 border-[#8C5633]/65 dark:border-[#C4936E]/75 shadow-[0_18px_42px_rgba(117,68,38,0.28)] dark:shadow-[0_18px_48px_rgba(117,68,38,0.48)] flex items-center justify-center p-2.5 animate-sp-pop">
          <img
            src={KALI_LOGO_SRC}
            alt="Kali Studio"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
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
