import { useEffect } from 'react';

export function EspressoCursorGlow() {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.36;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    root.style.setProperty('--cursor-x', `${Math.round(currentX)}px`);
    root.style.setProperty('--cursor-y', `${Math.round(currentY)}px`);
    root.style.setProperty('--cursor-visible', '0.52');

    if (prefersReduced) {
      return () => {
        root.style.removeProperty('--cursor-x');
        root.style.removeProperty('--cursor-y');
        root.style.removeProperty('--cursor-visible');
      };
    }

    const animate = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.16;
      currentY += dy * 0.16;

      root.style.setProperty('--cursor-x', `${currentX.toFixed(1)}px`);
      root.style.setProperty('--cursor-y', `${currentY.toFixed(1)}px`);

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      root.style.setProperty('--cursor-visible', '1');
      scheduleTick();
    };

    const handlePointerLeave = () => {
      root.style.setProperty('--cursor-visible', '0.38');
    };

    const handlePointerEnter = () => {
      root.style.setProperty('--cursor-visible', '1');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('pointerenter', handlePointerEnter);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('pointerenter', handlePointerEnter);
      root.style.removeProperty('--cursor-x');
      root.style.removeProperty('--cursor-y');
      root.style.removeProperty('--cursor-visible');
    };
  }, []);

  return <div aria-hidden="true" className="espresso-cursor-spotlight" />;
}
