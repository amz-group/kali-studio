import { Check, Code2, User } from 'lucide-react';
import type { Lang, PageId } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import { ANAS_PHOTO_SRC, MOHAMMED_PHOTO_SRC } from '../data/studioData';
import {
  getLocalizedPrinciples,
  getLocalizedTimeline,
} from '../data/localizedContent';
import { AnimatedStat, Reveal } from './MotionPrimitives';

interface AboutSectionProps {
  lang: Lang;
  copy: StudioCopy;
  onNavigate: (page: PageId) => void;
}

const LEADER_PHOTOS: Record<'mohammed' | 'anas', string> = {
  mohammed: MOHAMMED_PHOTO_SRC,
  anas: ANAS_PHOTO_SRC,
};

export function AboutSection({ lang, copy }: AboutSectionProps) {
  const principles = getLocalizedPrinciples(lang);
  const timeline = getLocalizedTimeline(lang);

  return (
    <section className="relative pt-24 sm:pt-28 pb-20 sm:pb-24 bg-[#FCFBF9] dark:bg-[#040404] overflow-hidden transition-colors duration-300">
      {/* Subtle Ambient Roasted Espresso Top Glow matching Darya About page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] sm:w-[640px] h-[260px] sm:h-[300px] rounded-full bg-[#C4936E]/14 dark:bg-[#754426]/18 blur-[125px] animate-ambient-float"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 space-y-16 sm:space-y-24">
        {/* Centered Darya Digital About Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-3.5 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6B3B1E] dark:text-[#C4936E]">
              <User className="w-3.5 h-3.5" />
              <span>{copy.about.kicker}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] text-balance">
              {copy.about.headingStart}{' '}
              <span className="espresso-text-gradient">{copy.about.headingAccent}</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5E4536] dark:text-[#9E8C7D]">
              {copy.about.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Leadership Profiles matching Darya Digital /about exact layout */}
        <div className="space-y-16 sm:space-y-20">
          {copy.about.leaders.map((leader, index) => {
            const photoSrc = LEADER_PHOTOS[leader.id];
            const isTransparentCutout = leader.id === 'mohammed';

            return (
              <article
                key={leader.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center ${
                  index > 0
                    ? 'pt-14 sm:pt-20 border-t border-[#3D2414]/10 dark:border-[#B37E56]/12'
                    : ''
                }`}
              >
                {/* Start Column: Pop-Out Deep Roasted Espresso Portrait */}
                <Reveal direction="scale" className="lg:col-span-5 flex justify-center">
                  {isTransparentCutout ? (
                    <div className="group relative w-full max-w-[330px] sm:max-w-[400px] aspect-[4/4.85] mx-auto">
                      {/* Ambient deep roasted espresso glow radiating behind the rounded-square card */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 bottom-2 top-[22%] rounded-[36px] bg-gradient-to-br from-[#8C5633]/25 via-[#5C321A]/20 to-transparent dark:from-[#7B4829]/45 dark:via-[#4A2613]/40 dark:to-[#1C0D06]/35 blur-2xl"
                      />

                      {/* Clipped bottom-radius stage so suit terminates inside the rounded card while head pops freely above */}
                      <div className="relative w-full h-full rounded-b-[32px] overflow-hidden flex items-end justify-center">
                        {/* Glowing Deep Roasted Espresso Rounded-Square Backdrop with Concentric Rings */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 top-[21%] rounded-[32px] bg-gradient-to-br from-[#8A5432] via-[#542B15] to-[#261108] dark:from-[#7B4829] dark:via-[#4A2613] dark:to-[#1C0D06] border border-[#C4936E]/35 shadow-[0_20px_48px_rgba(92,50,26,0.28)] dark:shadow-[0_24px_56px_rgba(92,50,26,0.45)] overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]"
                        >
                          <svg
                            viewBox="0 0 400 400"
                            fill="none"
                            className="w-full h-full opacity-55"
                            preserveAspectRatio="xMidYMid slice"
                          >
                            <circle cx="200" cy="185" r="76" stroke="#E7CBB5" strokeOpacity="0.22" strokeWidth="1.5" />
                            <circle cx="200" cy="185" r="122" stroke="#E7CBB5" strokeOpacity="0.18" strokeWidth="1.5" />
                            <circle cx="200" cy="185" r="168" stroke="#E7CBB5" strokeOpacity="0.16" strokeWidth="1.5" />
                            <circle cx="200" cy="185" r="214" stroke="#E7CBB5" strokeOpacity="0.12" strokeWidth="1.5" />
                            <circle cx="200" cy="185" r="260" stroke="#E7CBB5" strokeOpacity="0.09" strokeWidth="1.5" />
                          </svg>

                          <div className="absolute -bottom-16 -end-14 w-56 h-56 rounded-full bg-white/8" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#080402]/50 via-transparent to-transparent" />
                        </div>

                        {/* Authentic Transparent PNG Cutout rising cleanly above the top border */}
                        <img
                          src={photoSrc}
                          alt={`${leader.name} — ${leader.role}`}
                          referrerPolicy="no-referrer"
                          className="relative z-10 h-[99%] w-auto max-w-none object-contain object-bottom select-none transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_14px_24px_rgba(42,20,9,0.34)] dark:drop-shadow-[0_18px_28px_rgba(4,4,4,0.65)]"
                        />

                        {/* Floating Frosted Role Badge inside bottom-start */}
                        <div className="absolute bottom-4 start-4 sm:bottom-5 sm:start-5 z-20 rounded-2xl bg-white/95 dark:bg-[#0A0705]/94 border border-[#8C5633]/25 dark:border-[#B37E56]/32 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 flex items-center gap-2.5 shadow-[0_12px_28px_rgba(42,20,9,0.22)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.72)]">
                          <Code2 className="w-4 h-4 text-[#754426] dark:text-[#C4936E] shrink-0" />
                          <span
                            dir="ltr"
                            className="text-xs sm:text-sm font-semibold text-[#1B100A] dark:text-[#FBF4EC] whitespace-nowrap"
                          >
                            {leader.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="group relative w-full max-w-[330px] sm:max-w-[400px] aspect-[4/4.85] mx-auto rounded-[32px] dark:rounded-none overflow-hidden bg-[#140B06] dark:bg-transparent border border-[#8C5633]/25 dark:border-0 shadow-[0_20px_48px_rgba(61,36,20,0.22)] dark:shadow-none">
                      <img
                        src={photoSrc}
                        alt={`${leader.name} — ${leader.role}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center select-none transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      {/* Subtle dark-mode edge feather so portrait melts seamlessly into #040404 */}
                      <div
                        aria-hidden="true"
                        className="hidden dark:block pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_16px_#040404]"
                      />

                      {/* Floating Frosted Role Card positioned inside bottom-start */}
                      <div className="absolute bottom-[8%] start-[8%] z-20 rounded-2xl bg-white/95 dark:bg-[#0A0705]/94 border border-[#8C5633]/25 dark:border-[#B37E56]/30 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 flex items-center gap-2.5 shadow-[0_12px_28px_rgba(42,20,9,0.26)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.72)]">
                        <Code2 className="w-4 h-4 text-[#754426] dark:text-[#C4936E] shrink-0" />
                        <span
                          dir="ltr"
                          className="text-xs sm:text-sm font-semibold text-[#1B100A] dark:text-[#FBF4EC] whitespace-nowrap"
                        >
                          {leader.badge}
                        </span>
                      </div>
                    </div>
                  )}
                </Reveal>

                {/* End Column: Name, Bio, Expertise Check-Cards, 3 Stat Cards */}
                <Reveal staggerIndex={1} className="lg:col-span-7 space-y-5 sm:space-y-6">
                  <div>
                    <h2
                      dir="ltr"
                      className="w-fit text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] leading-tight"
                    >
                      {leader.name}
                    </h2>
                    <p
                      dir="ltr"
                      className="mt-2 w-fit text-sm sm:text-base font-semibold text-[#6B3B1E] dark:text-[#C4936E]"
                    >
                      {leader.role}
                    </p>
                  </div>

                  <p className="text-base leading-relaxed text-[#523B2D] dark:text-[#AE9D8F] max-w-2xl">
                    {leader.bio}
                  </p>

                  {/* Expertise Section matching Darya's checkmarked rounded cards */}
                  <div className="space-y-3 pt-1">
                    <h3 className="text-sm font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                      {copy.about.expertiseLabel}
                    </h3>

                    <div className="flex flex-wrap gap-2.5">
                      {leader.expertise.map((skill) => (
                        <div
                          key={skill}
                          className="espresso-card-interactive rounded-xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 px-4 py-2.5 inline-flex items-center gap-2.5 text-sm font-semibold text-[#1B100A] dark:text-[#F3E6D8] shadow-[0_4px_14px_rgba(61,36,20,0.05)] dark:shadow-none"
                        >
                          <Check className="w-4 h-4 text-[#8C5633] dark:text-[#B37E56] shrink-0" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3 Espresso Stat Cards with Count-Up */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2 max-w-lg">
                    {leader.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="espresso-card-interactive rounded-2xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/10 dark:border-[#B37E56]/14 px-3 sm:px-4 py-4 shadow-[0_6px_20px_rgba(61,36,20,0.06)] dark:shadow-none hover:border-[#8C5633]/55"
                      >
                        <AnimatedStat
                          value={stat.value}
                          highlightPlus
                          className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC]"
                        />
                        <div className="mt-1 text-xs font-medium text-[#634A3B] dark:text-[#9E8C7D] leading-snug">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>

        {/* Engineering Principles */}
        <div className="pt-8 border-t border-[#3D2414]/10 dark:border-[#B37E56]/12">
          <Reveal>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1B100A] dark:text-[#FBF4EC]">
              {copy.about.principlesTitle}
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((principle, idx) => (
              <Reveal key={principle.number} staggerIndex={idx} className="h-full">
                <div className="espresso-card-interactive h-full rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/10 dark:border-[#B37E56]/14 p-7 shadow-[0_8px_24px_rgba(61,36,20,0.05)] dark:shadow-none hover:border-[#8C5633]/55">
                  <div className="text-sm font-mono font-bold text-[#754426] dark:text-[#C4936E] tabular-nums">
                    {principle.number}.
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#523B2D] dark:text-[#A9988A]">
                    {principle.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Studio Timeline */}
        <div>
          <Reveal>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1B100A] dark:text-[#FBF4EC]">
              {copy.about.timelineTitle}
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {timeline.map((milestone, idx) => (
              <Reveal key={milestone.year} staggerIndex={idx} className="h-full">
                <div className="espresso-card-interactive h-full rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/10 dark:border-[#B37E56]/14 p-6 shadow-[0_8px_24px_rgba(61,36,20,0.05)] dark:shadow-none hover:border-[#8C5633]/55">
                  <div
                    dir="ltr"
                    className="w-fit text-2xl font-extrabold font-mono tabular-nums espresso-text-gradient"
                  >
                    {milestone.year}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#523B2D] dark:text-[#A9988A]">
                    {milestone.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
