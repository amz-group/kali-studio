import { useEffect, useRef, useState, type ReactNode } from 'react';
import { interpolateStat, parseAnimatedStat } from '../utils/studioLogic';

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  staggerIndex?: number;
}

const STAGGER_CLASSES = [
  'stagger-0',
  'stagger-1',
  'stagger-2',
  'stagger-3',
  'stagger-4',
  'stagger-5',
  'stagger-6',
  'stagger-7',
  'stagger-8',
  'stagger-9',
  'stagger-10',
  'stagger-11',
];

const CH_DELAY_CLASSES = [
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

export function Reveal({
  children,
  className = '',
  direction = 'up',
  staggerIndex = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '60px 0px 60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directionClass =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : direction === 'scale'
          ? 'reveal-scale'
          : '';

  const staggerClass =
    STAGGER_CLASSES[Math.min(Math.max(0, staggerIndex), STAGGER_CLASSES.length - 1)];

  return (
    <div
      ref={ref}
      className={`reveal-base ${directionClass} ${staggerClass} ${
        visible ? 'reveal-visible' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface AnimatedStatProps {
  value: string;
  durationMs?: number;
  highlightPlus?: boolean;
  className?: string;
}

export function AnimatedStat({
  value,
  durationMs = 1150,
  highlightPlus = false,
  className = '',
}: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const parsed = parseAnimatedStat(value);
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    const runAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        setDisplayValue(interpolateStat(parsed, progress));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
        }
      };

      setDisplayValue(interpolateStat(parsed, 0));
      rafId = window.requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      runAnimation();
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [value, durationMs]);

  const hasTrailingPlus = highlightPlus && displayValue.endsWith('+');
  const mainNumber = hasTrailingPlus ? displayValue.slice(0, -1) : displayValue;

  return (
    <span ref={ref} dir="ltr" className={`inline-block tabular-nums ${className}`}>
      {mainNumber}
      {hasTrailingPlus && <span className="text-[#B37E56]">+</span>}
    </span>
  );
}

interface SplitHeadingLineProps {
  text: string;
  offset?: number;
  className?: string;
}

export function SplitHeadingLine({
  text,
  offset = 0,
  className = '',
}: SplitHeadingLineProps) {
  return (
    <span className={`block ${className}`} aria-label={text}>
      {Array.from(text).map((char, idx) => {
        const delayIdx = Math.min(offset + idx, CH_DELAY_CLASSES.length - 1);
        return (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            className={`animate-ch-in ${CH_DELAY_CLASSES[delayIdx]}`}
          >
            <span className="espresso-text-gradient inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        );
      })}
    </span>
  );
}
