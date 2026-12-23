import { useEffect, useRef, useState } from 'react';
import { Headphones, Phone, X } from 'lucide-react';
import type { PageId } from '../types/studio';
import type { StudioCopy } from '../data/translations';

interface FloatingContactProps {
  copy: StudioCopy;
  onNavigate?: (page: PageId) => void;
}

interface FloatingOrbItem {
  id: 'whatsapp' | 'telegram' | 'instagram' | 'facebook' | 'tiktok' | 'call';
  name: string;
  href: string;
  circleClass: string;
  external: boolean;
}

/* Ordered bottom-to-top so WhatsApp rises 1st right above the X button, up to Call at the top */
const FLOATING_SOCIAL_ORBS: FloatingOrbItem[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: 'https://wa.me/9647504128890',
    circleClass:
      'bg-[#22C55E] hover:bg-[#1EB154] text-white shadow-[0_8px_26px_rgba(34,197,94,0.45)]',
    external: true,
  },
  {
    id: 'telegram',
    name: 'Telegram',
    href: 'https://t.me/kalistudio',
    circleClass:
      'bg-[#229ED9] hover:bg-[#1B8DC4] text-white shadow-[0_8px_26px_rgba(34,158,217,0.45)]',
    external: true,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://instagram.com/kalistudio.tech',
    circleClass:
      'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_8px_26px_rgba(221,42,123,0.42)]',
    external: true,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://facebook.com/kalistudio.tech',
    circleClass:
      'bg-[#1877F2] hover:bg-[#1466D1] text-white shadow-[0_8px_26px_rgba(24,119,242,0.45)]',
    external: true,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    href: 'https://tiktok.com/@kalistudio',
    circleClass:
      'bg-[#14100E] hover:bg-[#1E1714] border border-[#C4936E]/45 text-white shadow-[0_8px_26px_rgba(0,0,0,0.72)]',
    external: true,
  },
  {
    id: 'call',
    name: 'Call',
    href: 'tel:+9647504128890',
    circleClass:
      'bg-gradient-to-br from-[#844F2E] to-[#462411] hover:from-[#965B37] hover:to-[#562D16] text-white shadow-[0_8px_26px_rgba(132,79,46,0.52)]',
    external: false,
  },
];

const OPEN_DELAY_CLASSES = [
  'fab-open-0',
  'fab-open-1',
  'fab-open-2',
  'fab-open-3',
  'fab-open-4',
  'fab-open-5',
];

const CLOSE_DELAY_CLASSES = [
  'fab-close-0',
  'fab-close-1',
  'fab-close-2',
  'fab-close-3',
  'fab-close-4',
  'fab-close-5',
];

function OrbIcon({ id }: { id: FloatingOrbItem['id'] }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 -ms-0.5" aria-hidden="true">
          <path d="M11.944 0A12 12 0 1 0 24 12a12 12 0 0 0-12.056-12Zm5.89 8.21c-.19 2.01-1.01 6.89-1.43 9.14-.18.95-.53 1.27-.87 1.3-.74.07-1.3-.49-2.02-.96-1.12-.74-1.75-1.2-2.84-1.92-1.26-.83-.44-1.28.27-2.02.19-.2 3.44-3.15 3.5-3.42.01-.03.01-.16-.06-.22-.07-.06-.18-.04-.26-.02-.11.02-1.88 1.19-5.3 3.5-.5.35-.96.51-1.37.5-.45-.01-1.32-.25-1.97-.46-.79-.26-1.42-.4-1.37-.84.03-.23.35-.47.96-.71 3.75-1.63 6.26-2.71 7.52-3.23 3.58-1.49 4.33-1.75 4.81-1.76.11 0 .35.03.5.15.13.11.17.25.19.35.02.1.04.33.02.52Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.81.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.81-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.81-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.81.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.12 1.38A5.88 5.88 0 0 0 .63 4.14c-.3.76-.5 1.64-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.39 2.12a5.88 5.88 0 0 0 2.12 1.39c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.12-1.39 5.88 5.88 0 0 0 1.39-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.39-2.12A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.09 24 12.07Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
        </svg>
      );
    case 'call':
      return <Phone className="w-5 h-5" />;
  }
}

export function FloatingContact({ copy }: FloatingContactProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-24 lg:bottom-5 start-4 sm:start-5 z-40 flex flex-col items-center gap-3"
    >
      {/* Vertical Stack of Circular Social Media Orbs animating one-by-one from bottom to top */}
      <div
        role="group"
        aria-label={copy.floating.label}
        aria-hidden={!open}
        className="flex flex-col-reverse items-center gap-3"
      >
        {FLOATING_SOCIAL_ORBS.map((orb, idx) => {
          const delayClass = open ? OPEN_DELAY_CLASSES[idx] : CLOSE_DELAY_CLASSES[idx];
          const orbLabel = orb.id === 'call' ? copy.floating.callLabel : orb.name;
          return (
            <div
              key={orb.id}
              className={`fab-orb ${open ? 'fab-orb-open' : ''} ${delayClass} group relative flex items-center`}
            >
              <a
                href={orb.href}
                target={orb.external ? '_blank' : undefined}
                rel={orb.external ? 'noreferrer' : undefined}
                tabIndex={open ? 0 : -1}
                aria-label={orbLabel}
                onClick={() => setOpen(false)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4936E] ${orb.circleClass}`}
              >
                <OrbIcon id={orb.id} />
              </a>

              {/* Floating side tooltip pill on hover */}
              <span className="pointer-events-none absolute start-14 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#0B0806]/95 border border-[#3D2414]/14 dark:border-[#A9744F]/30 text-xs font-semibold text-[#1B100A] dark:text-[#F6EFEA] whitespace-nowrap shadow-[0_10px_24px_rgba(61,36,20,0.14)] dark:shadow-xl opacity-0 -translate-x-1.5 rtl:translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                {orbLabel}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Circular Trigger / Close Button */}
      <div className="relative flex items-center justify-center">
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#A9744F]/65 animate-fab-pulse"
          />
        )}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={copy.floating.label}
          aria-expanded={open}
          className="relative z-10 w-13 h-13 rounded-full espresso-btn-gradient text-white flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4936E]"
        >
          <span
            className={`inline-flex transition-transform duration-300 ${
              open ? 'rotate-90 scale-105' : 'rotate-0 scale-100'
            }`}
          >
            {open ? <X className="w-5 h-5" /> : <Headphones className="w-5 h-5" />}
          </span>
        </button>
      </div>
    </div>
  );
}
