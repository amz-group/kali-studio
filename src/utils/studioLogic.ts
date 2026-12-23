import type {
  AwardItem,
  ContactFormData,
  ContactValidationErrors,
  PageId,
  ProjectCategory,
  ProjectItem,
  SystemCategory,
  SystemItem,
} from '../types/studio';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery: string
): ProjectItem[] {
  const normalized = searchQuery.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    const haystack = [
      project.title,
      project.categoryLabel,
      project.client,
      project.summary,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function filterSystems(
  systems: SystemItem[],
  category: SystemCategory
): SystemItem[] {
  if (category === 'all') return systems;
  return systems.filter((sys) => sys.category === category);
}

export function filterAwards(awards: AwardItem[], year: string): AwardItem[] {
  if (year === 'all') return awards;
  return awards.filter((award) => award.year === year);
}

export function toggleFavoriteId(favorites: string[], id: string): string[] {
  if (favorites.includes(id)) {
    return favorites.filter((item) => item !== id);
  }
  return [...favorites, id];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ContactValidationMessages {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const DEFAULT_VALIDATION_MESSAGES: ContactValidationMessages = {
  name: 'Please enter your full name (at least 2 characters).',
  email: 'Please enter a valid work or personal email address.',
  topic: 'Please select a service or system area.',
  message: 'Please share a brief overview of your project (at least 12 characters).',
};

export function validateContactForm(
  data: ContactFormData,
  messages: ContactValidationMessages = DEFAULT_VALIDATION_MESSAGES
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = messages.name;
  }

  if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = messages.email;
  }

  if (!data.topic.trim()) {
    errors.topic = messages.topic;
  }

  if (!data.message.trim() || data.message.trim().length < 12) {
    errors.message = messages.message;
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateInquiryReference(seed = Date.now()): string {
  const code = Math.abs(seed % 900000) + 100000;
  return `KS-${code}`;
}

export interface ParsedStat {
  target: number;
  decimals: number;
  prefix: string;
  suffix: string;
}

export function parseAnimatedStat(raw: string): ParsedStat {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([^\d.-]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 0, decimals: 0, prefix: '', suffix: trimmed };
  }
  const [, prefix, numericPart, suffix] = match;
  const decimalIdx = numericPart.indexOf('.');
  const decimals = decimalIdx === -1 ? 0 : numericPart.length - decimalIdx - 1;
  return {
    target: Math.max(0, Number(numericPart)),
    decimals,
    prefix,
    suffix,
  };
}

export function interpolateStat(parsed: ParsedStat, progress: number): string {
  const clamped = Math.min(1, Math.max(0, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = parsed.target * eased;
  const formatted =
    parsed.decimals > 0
      ? current.toFixed(parsed.decimals)
      : String(Math.round(current));
  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

const PAGE_SEQUENCE: PageId[] = [
  'home',
  'about',
  'projects',
  'systems',
  'services',
  'contact',
];

export type TransitionDirection = 'forward' | 'backward';

export function getPageTransitionDirection(
  fromPage: PageId,
  toPage: PageId
): TransitionDirection {
  const fromIdx = PAGE_SEQUENCE.indexOf(fromPage);
  const toIdx = PAGE_SEQUENCE.indexOf(toPage);
  if (fromIdx === -1 || toIdx === -1) return 'forward';
  return toIdx >= fromIdx ? 'forward' : 'backward';
}

export function getVisualSlideDirection(
  logicalDir: TransitionDirection,
  isRtl: boolean
): TransitionDirection {
  if (!isRtl) return logicalDir;
  return logicalDir === 'forward' ? 'backward' : 'forward';
}

export function getPageFromPath(pathname: string): PageId {
  const cleaned = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!cleaned || cleaned === 'home') return 'home';
  if ((PAGE_SEQUENCE as string[]).includes(cleaned)) {
    return cleaned as PageId;
  }
  return 'home';
}

export function getPathFromPage(page: PageId): string {
  return page === 'home' ? '/' : `/${page}`;
}

export function buildWhatsAppInquiryUrl(phoneDigits: string, topic?: string): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  const base = `https://wa.me/${cleanPhone}`;
  const trimmedTopic = topic?.trim();
  if (!trimmedTopic) return base;
  const text = `Hello Kali Studio, I would like to discuss: ${trimmedTopic}`;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoInquiryUrl(email: string, topic?: string): string {
  const base = `mailto:${email.trim()}`;
  const trimmedTopic = topic?.trim();
  if (!trimmedTopic) return base;
  return `${base}?subject=${encodeURIComponent(`Kali Studio Inquiry — ${trimmedTopic}`)}`;
}

