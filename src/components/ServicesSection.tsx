import {
  ArrowRight,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Palette,
  Smartphone,
} from 'lucide-react';
import type { Lang, ServiceItem } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import {
  getLocalizedProcess,
  getLocalizedServices,
} from '../data/localizedContent';
import { Reveal } from './MotionPrimitives';

interface ServicesSectionProps {
  mode: 'home' | 'full';
  lang: Lang;
  copy: StudioCopy;
  onInquireService: (serviceTitle: string) => void;
}

function renderServiceIcon(key: ServiceItem['iconKey']) {
  switch (key) {
    case 'code':
      return <Code2 className="w-6 h-6" />;
    case 'layers':
      return <Layers className="w-6 h-6" />;
    case 'smartphone':
      return <Smartphone className="w-6 h-6" />;
    case 'cloud':
      return <Cloud className="w-6 h-6" />;
    case 'cpu':
      return <Cpu className="w-6 h-6" />;
    case 'palette':
      return <Palette className="w-6 h-6" />;
  }
}

export function ServicesSection({
  mode,
  lang,
  copy,
  onInquireService,
}: ServicesSectionProps) {
  const services = getLocalizedServices(lang);
  const processSteps = getLocalizedProcess(lang);

  return (
    <section
      id="services-section"
      className={`${
        mode === 'full' ? 'pt-28 pb-24' : 'py-24'
      } bg-[#F5EFE8] dark:bg-[#090706] border-y border-[#3D2414]/10 dark:border-[#B37E56]/10 transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC] text-balance">
              {copy.services.headingStart}{' '}
              <span className="espresso-text-gradient">{copy.services.headingAccent}</span>
            </h2>
            <p className="mt-3.5 text-base text-[#5E4536] dark:text-[#9E8C7D]">
              {copy.services.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Iconic 3x2 Numbered Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <Reveal key={service.id} staggerIndex={idx} className="h-full">
              <div className="espresso-card-interactive group relative h-full rounded-3xl bg-white dark:bg-[#0F0B09] border border-[#3D2414]/10 dark:border-[#B37E56]/14 p-7 flex flex-col justify-between shadow-[0_8px_24px_rgba(61,36,20,0.05)] dark:shadow-none hover:border-[#8C5633]/60">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    {/* Glowing Deep Roasted Espresso Icon Square */}
                    <div className="w-13 h-13 rounded-2xl espresso-btn-gradient text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      {renderServiceIcon(service.iconKey)}
                    </div>

                    {/* Subtle Editorial Index Numeral */}
                    <span className="text-4xl font-extrabold font-mono tabular-nums text-[#3D2414]/12 dark:text-[#B37E56]/14 group-hover:text-[#8C5633]/40 dark:group-hover:text-[#B37E56]/35 transition-colors duration-300 select-none leading-none">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#1B100A] dark:text-[#FBF4EC] tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#523B2D] dark:text-[#A9988A]">
                    {service.description}
                  </p>

                  {mode === 'full' && (
                    <p className="mt-4 pt-4 border-t border-[#3D2414]/10 dark:border-[#B37E56]/12 text-xs font-medium text-[#754426] dark:text-[#C4936E]">
                      {service.deliverables.join(' · ')}
                    </p>
                  )}
                </div>

                {mode === 'full' && (
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      className="group/link text-sm font-semibold text-[#6B3B1E] dark:text-[#C4936E] hover:text-[#8C5633] dark:hover:text-[#E2B996] inline-flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
                    >
                      <span>{copy.services.inquireService}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1" />
                    </button>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Full Services Page: 4-Step Engineering Process */}
        {mode === 'full' && (
          <div className="mt-20">
            <Reveal>
              <div className="text-center max-w-xl mx-auto">
                <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1B100A] dark:text-[#FBF4EC]">
                  {copy.services.processHeadingStart}{' '}
                  <span className="espresso-text-gradient">
                    {copy.services.processHeadingAccent}
                  </span>
                </h3>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((item, idx) => (
                <Reveal key={item.step} staggerIndex={idx} className="h-full">
                  <div className="espresso-card-interactive h-full rounded-2xl bg-white dark:bg-[#0F0B09] border border-[#3D2414]/10 dark:border-[#B37E56]/14 p-6 shadow-[0_8px_22px_rgba(61,36,20,0.05)] dark:shadow-none hover:border-[#8C5633]/60">
                    <div className="text-sm font-mono font-bold text-[#754426] dark:text-[#C4936E] tabular-nums">
                      {item.step}.
                    </div>
                    <h4 className="mt-2 text-lg font-bold text-[#1B100A] dark:text-[#FBF4EC]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#523B2D] dark:text-[#A9988A]">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
