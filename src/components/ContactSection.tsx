import {
  ArrowUpRight,
  Clock,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import type { Lang } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import {
  SOCIAL_MEDIA_APPS,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_INTL,
  STUDIO_PHONE_TEL,
  type SocialAppItem,
} from '../data/studioData';
import { buildMailtoInquiryUrl, buildWhatsAppInquiryUrl } from '../utils/studioLogic';
import { Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  lang: Lang;
  copy: StudioCopy;
  prefilledTopic?: string;
  onClearTopic?: () => void;
}

const SOCIAL_CARD_STYLES: Record<
  SocialAppItem['id'],
  { badgeClass: string; hoverBorderClass: string }
> = {
  whatsapp: {
    badgeClass:
      'bg-[#22C55E] text-white shadow-[0_10px_24px_rgba(34,197,94,0.36)]',
    hoverBorderClass: 'hover:border-[#22C55E]/60 dark:hover:border-[#22C55E]/50',
  },
  telegram: {
    badgeClass:
      'bg-[#229ED9] text-white shadow-[0_10px_24px_rgba(34,158,217,0.36)]',
    hoverBorderClass: 'hover:border-[#229ED9]/60 dark:hover:border-[#229ED9]/50',
  },
  instagram: {
    badgeClass:
      'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_10px_24px_rgba(221,42,123,0.34)]',
    hoverBorderClass: 'hover:border-[#DD2A7B]/60 dark:hover:border-[#DD2A7B]/50',
  },
  tiktok: {
    badgeClass:
      'bg-[#14100E] text-white border border-[#C4936E]/40 shadow-[0_10px_24px_rgba(20,16,14,0.38)] dark:shadow-[0_10px_24px_rgba(0,0,0,0.68)]',
    hoverBorderClass: 'hover:border-[#8C5633]/70 dark:hover:border-[#C4936E]/55',
  },
  linkedin: {
    badgeClass:
      'bg-[#0A66C2] text-white shadow-[0_10px_24px_rgba(10,102,194,0.35)]',
    hoverBorderClass: 'hover:border-[#0A66C2]/60 dark:hover:border-[#0A66C2]/55',
  },
  github: {
    badgeClass:
      'bg-gradient-to-br from-[#3A2214] to-[#170C07] text-[#FAF0E6] border border-[#C4936E]/35 shadow-[0_10px_24px_rgba(58,34,20,0.36)]',
    hoverBorderClass: 'hover:border-[#8C5633]/70 dark:hover:border-[#C4936E]/55',
  },
};

function SocialPlatformIcon({ id }: { id: SocialAppItem['id'] }) {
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
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
        </svg>
      );
    case 'linkedin':
      return <Linkedin className="w-5 h-5" aria-hidden="true" />;
    case 'github':
      return <Github className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ContactSection({
  copy,
  prefilledTopic,
  onClearTopic,
}: ContactSectionProps) {
  const activeTopic = prefilledTopic?.trim() || '';
  const whatsappHref = buildWhatsAppInquiryUrl(STUDIO_PHONE_INTL, activeTopic);
  const mailtoHref = buildMailtoInquiryUrl('hello@kalistudio.tech', activeTopic);

  return (
    <section className="pt-28 pb-24 bg-[#FCFBF9] dark:bg-[#040404] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E130C] dark:text-[#FBF4EC] text-balance">
            {copy.contact.headingStart}{' '}
            <span className="espresso-text-gradient">{copy.contact.headingAccent}</span>
          </h1>
          <p className="mt-3.5 text-base text-[#5E4739] dark:text-[#9E8C7D]">
            {copy.contact.subtitle}
          </p>
        </div>

        {/* Contextual quick-connect strip when arriving from a Project, System, or Service CTA */}
        {activeTopic && (
          <Reveal className="mt-10 max-w-4xl mx-auto">
            <div className="rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#8C5633]/35 dark:border-[#C4936E]/35 p-5 sm:p-6 shadow-[0_14px_36px_rgba(61,36,20,0.08)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.65)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl espresso-btn-gradient text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#754426] dark:text-[#C4936E]">
                    {copy.contact.topicBannerLabel}
                  </div>
                  <div className="mt-0.5 text-base font-bold text-[#1E130C] dark:text-[#FBF4EC] break-words">
                    {activeTopic}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="espresso-btn-gradient text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{copy.contact.whatsappQuickBtn}</span>
                </a>
                <a
                  href={mailtoHref}
                  className="espresso-btn-secondary px-4 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/15 dark:border-[#B37E56]/20 hover:border-[#8C5633] text-xs sm:text-sm font-semibold text-[#1E130C] dark:text-[#FBF4EC] inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#754426] dark:text-[#C4936E]" />
                  <span>{copy.contact.emailQuickBtn}</span>
                </a>
                {onClearTopic && (
                  <button
                    type="button"
                    onClick={onClearTopic}
                    aria-label={copy.contact.clearTopicLabel}
                    className="w-9 h-9 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/12 dark:border-[#B37E56]/18 text-[#5E4739] dark:text-[#A9988A] hover:text-[#1E130C] dark:hover:text-[#FBF4EC] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        )}

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Dedicated Social Media Cards Grid */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 p-6 sm:p-8 shadow-[0_14px_40px_rgba(32,18,10,0.07)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.72)]">
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-[#1E130C] dark:text-[#FBF4EC] tracking-tight">
                  {copy.contact.socialTitle}
                </h2>
                <p className="mt-1.5 text-sm text-[#5E4739] dark:text-[#9E8C7D] leading-relaxed">
                  {copy.contact.socialSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SOCIAL_MEDIA_APPS.map((app) => {
                  const style = SOCIAL_CARD_STYLES[app.id];
                  const href = app.id === 'whatsapp' && activeTopic ? whatsappHref : app.href;
                  const description = copy.contact.socialDescriptions[app.id];

                  return (
                    <a
                      key={app.id}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${app.name} — ${app.handle}`}
                      className={`group espresso-card-interactive rounded-2xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/16 p-5 flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9744F] ${style.hoverBorderClass}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${style.badgeClass}`}
                        >
                          <SocialPlatformIcon id={app.id} />
                        </span>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#754426] dark:text-[#C4936E] group-hover:text-[#5C2F16] dark:group-hover:text-[#F0DAC4] transition-colors">
                          <span>{copy.contact.openChannel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="text-lg font-extrabold text-[#1E130C] dark:text-[#FBF4EC] tracking-tight">
                          {app.name}
                        </div>
                        <div
                          dir="ltr"
                          className="mt-0.5 w-fit max-w-full text-xs font-mono font-semibold text-[#6B3B1E] dark:text-[#C4936E] truncate"
                        >
                          {app.handle}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#5E4739] dark:text-[#A9988A]">
                          {description}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right: Direct Studio Channels */}
          <Reveal staggerIndex={1} className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 p-6 sm:p-7 space-y-6 shadow-[0_14px_40px_rgba(32,18,10,0.07)] dark:shadow-none">
              <h2 className="text-xl font-bold text-[#1E130C] dark:text-[#FBF4EC]">
                {copy.contact.directTitle}
              </h2>

              <div className="space-y-4">
                <a
                  href={mailtoHref}
                  className="group espresso-card-interactive flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14 hover:border-[#8C5633]/60"
                >
                  <span className="w-10 h-10 rounded-xl espresso-btn-gradient text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-[#7A6050] dark:text-[#968375]">
                      {copy.contact.emailCardLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="w-fit max-w-full text-sm font-bold text-[#1E130C] dark:text-[#FBF4EC] truncate"
                    >
                      hello@kalistudio.tech
                    </div>
                  </div>
                </a>

                <a
                  href={STUDIO_PHONE_TEL}
                  className="group espresso-card-interactive flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14 hover:border-[#8C5633]/60"
                >
                  <span className="w-10 h-10 rounded-xl espresso-btn-gradient text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-[#7A6050] dark:text-[#968375]">
                      {copy.contact.phoneCardLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="w-fit text-sm font-bold font-mono text-[#1E130C] dark:text-[#FBF4EC]"
                    >
                      {STUDIO_PHONE_DISPLAY}
                    </div>
                  </div>
                </a>

                <div className="espresso-card-interactive flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14">
                  <span className="w-10 h-10 rounded-xl bg-[#754426]/14 dark:bg-[#754426]/18 text-[#6B3B1E] dark:text-[#C4936E] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-xs text-[#7A6050] dark:text-[#968375]">
                      {copy.contact.hubCardLabel}
                    </div>
                    <div className="text-sm font-semibold text-[#1E130C] dark:text-[#FBF4EC]">
                      {copy.contact.studioLocation}
                    </div>
                  </div>
                </div>

                <div className="espresso-card-interactive flex items-start gap-4 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/10 dark:border-[#B37E56]/14">
                  <span className="w-10 h-10 rounded-xl bg-[#754426]/14 dark:bg-[#754426]/18 text-[#6B3B1E] dark:text-[#C4936E] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-xs text-[#7A6050] dark:text-[#968375]">
                      {copy.contact.hoursCardLabel}
                    </div>
                    <div className="text-sm font-semibold text-[#1E130C] dark:text-[#FBF4EC]">
                      {copy.contact.workingHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
