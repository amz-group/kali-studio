import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import type { PageId } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { KALI_LOGO_SRC } from '../data/studioData';

interface FooterProps {
  copy: StudioCopy;
  onNavigate: (page: PageId) => void;
}

const FOOTER_PAGES: PageId[] = [
  'home',
  'about',
  'projects',
  'systems',
  'services',
  'contact',
];

export function Footer({ copy, onNavigate }: FooterProps) {
  return (
    <footer className="pb-24 lg:pb-0 bg-[#F4EDE4] dark:bg-[#080605] border-t border-[#3D2414]/10 dark:border-[#B37E56]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-[#3D2414]/10 dark:border-[#B37E56]/12">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group flex items-center gap-3 cursor-pointer shrink-0 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <span className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 shrink-0">
              <img
                src={KALI_LOGO_SRC}
                alt=""
                aria-hidden="true"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(117,68,38,0.38)]"
              />
            </span>
            <span dir="ltr" className="text-lg font-bold text-[#1E130C] dark:text-[#FBF4EC]">
              {copy.brandName}
            </span>
          </button>

          {/* 7 Navigation Links Mirror */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {FOOTER_PAGES.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => onNavigate(page)}
                className="text-sm font-medium text-[#5C4435] dark:text-[#AE9D8F] hover:text-[#6B3B1E] dark:hover:text-[#C4936E] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                {copy.nav[page]}
              </button>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href="mailto:hello@kalistudio.tech"
              aria-label="Email Kali Studio"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#110C09] border border-[#3D2414]/12 dark:border-[#B37E56]/16 text-[#5C4435] dark:text-[#BEB0A2] hover:text-[#6B3B1E] dark:hover:text-[#C4936E] hover:border-[#8C5633]/60 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-xs dark:shadow-none"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/krdgroup"
              target="_blank"
              rel="noreferrer"
              aria-label="Kali Studio GitHub"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#110C09] border border-[#3D2414]/12 dark:border-[#B37E56]/16 text-[#5C4435] dark:text-[#BEB0A2] hover:text-[#6B3B1E] dark:hover:text-[#C4936E] hover:border-[#8C5633]/60 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-xs dark:shadow-none"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/company/kalistudio"
              target="_blank"
              rel="noreferrer"
              aria-label="Kali Studio LinkedIn"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#110C09] border border-[#3D2414]/12 dark:border-[#B37E56]/16 text-[#5C4435] dark:text-[#BEB0A2] hover:text-[#6B3B1E] dark:hover:text-[#C4936E] hover:border-[#8C5633]/60 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-xs dark:shadow-none"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('systems')}
              aria-label="Kali Studio Systems Portal"
              className="w-9 h-9 rounded-xl bg-white dark:bg-[#110C09] border border-[#3D2414]/12 dark:border-[#B37E56]/16 text-[#5C4435] dark:text-[#BEB0A2] hover:text-[#6B3B1E] dark:hover:text-[#C4936E] hover:border-[#8C5633]/60 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-xs dark:shadow-none cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E5647] dark:text-[#8E7B6D]">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
