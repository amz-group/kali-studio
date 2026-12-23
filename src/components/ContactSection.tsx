import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import type { ContactFormData, ContactValidationErrors, Lang } from '../types/studio';
import type { StudioCopy } from '../data/translations';
import {
  getLocalizedBudgets,
  getLocalizedServices,
  getLocalizedSystems,
} from '../data/localizedContent';
import {
  generateInquiryReference,
  hasValidationErrors,
  validateContactForm,
} from '../utils/studioLogic';
import { Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  lang: Lang;
  copy: StudioCopy;
  prefilledTopic?: string;
}

export function ContactSection({ lang, copy, prefilledTopic }: ContactSectionProps) {
  const localizedServices = getLocalizedServices(lang);
  const localizedSystems = getLocalizedSystems(lang);
  const localizedBudgets = getLocalizedBudgets(lang);

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    topic: prefilledTopic || '',
    budget: localizedBudgets[1],
    message: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledTopic) {
      setFormData((prev) => ({ ...prev, topic: prefilledTopic }));
      setSubmittedRef(null);
    }
  }, [prefilledTopic]);

  useEffect(() => {
    const nextBudgets = getLocalizedBudgets(lang);
    setFormData((prev) =>
      nextBudgets.includes(prev.budget) ? prev : { ...prev, budget: nextBudgets[1] }
    );
    // Clear stale validation errors from a previous language
    setErrors({});
  }, [lang]);

  const systemDemoOptions = localizedSystems.map(
    (s) => `${copy.systems.demoPrefix}: ${s.name}`
  );
  const topicOptions = [
    ...localizedServices.map((s) => s.title),
    ...systemDemoOptions,
    ...(prefilledTopic &&
    !localizedServices.some((s) => s.title === prefilledTopic) &&
    !systemDemoOptions.includes(prefilledTopic)
      ? [prefilledTopic]
      : []),
  ];

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ContactValidationErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof ContactValidationErrors];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formData, copy.contact.validation);
    if (hasValidationErrors(validation)) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmittedRef(generateInquiryReference());
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      topic: '',
      budget: localizedBudgets[1],
      message: '',
    });
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section className="pt-28 pb-24 bg-[#FCFBF9] dark:bg-[#040404]">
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

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Validated Inquiry Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 p-6 sm:p-9 shadow-[0_14px_40px_rgba(32,18,10,0.07)] dark:shadow-[0_18px_46px_rgba(0,0,0,0.72)]">
              {submittedRef ? (
                <div className="py-10 text-center space-y-5" role="status" aria-live="polite">
                  <div className="w-16 h-16 mx-auto rounded-2xl espresso-btn-gradient text-white flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#1E130C] dark:text-[#FBF4EC]">
                    {copy.contact.successTitle}
                  </h2>
                  <p className="text-sm text-[#5C4435] dark:text-[#A9988A] max-w-md mx-auto leading-relaxed">
                    {copy.contact.successBody}
                  </p>
                  <div className="inline-block rounded-2xl bg-[#FAF6F0] dark:bg-[#140F0C] border border-[#3D2414]/12 dark:border-[#B37E56]/16 px-6 py-3">
                    <div className="text-[11px] uppercase tracking-wider text-[#7A6050] dark:text-[#8E7B6D]">
                      {copy.contact.referenceLabel}
                    </div>
                    <div
                      dir="ltr"
                      className="mt-0.5 text-lg font-mono font-bold text-[#6B3B1E] dark:text-[#C4936E]"
                    >
                      {submittedRef}
                    </div>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="espresso-btn-secondary px-6 py-3 rounded-xl bg-white dark:bg-[#140F0C] border border-[#3D2414]/15 dark:border-[#B37E56]/20 hover:border-[#A9744F] text-sm font-semibold text-[#1E130C] dark:text-[#FBF4EC] cursor-pointer"
                    >
                      {copy.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="text-2xl font-bold text-[#1E130C] dark:text-[#FBF4EC]">
                    {copy.contact.formTitle}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#3D2414] dark:text-[#E5D4C3] mb-1.5"
                      >
                        {copy.contact.nameLabel} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder={copy.contact.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/14 dark:border-[#B37E56]/18 text-sm text-[#1E130C] dark:text-[#FBF4EC] placeholder:text-[#8C705E] transition-all focus:outline-none focus:bg-white dark:focus:bg-[#18120E] focus:border-[#8C5633] focus:ring-2 focus:ring-[#A9744F]/35"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#3D2414] dark:text-[#E5D4C3] mb-1.5"
                      >
                        {copy.contact.emailLabel} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        dir="ltr"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder={copy.contact.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/14 dark:border-[#B37E56]/18 text-sm text-[#1E130C] dark:text-[#FBF4EC] placeholder:text-[#8C705E] rtl:text-right transition-all focus:outline-none focus:bg-white dark:focus:bg-[#18120E] focus:border-[#8C5633] focus:ring-2 focus:ring-[#A9744F]/35"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-semibold text-[#3D2414] dark:text-[#E5D4C3] mb-1.5"
                      >
                        {copy.contact.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleFieldChange('company', e.target.value)}
                        placeholder={copy.contact.companyPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/14 dark:border-[#B37E56]/18 text-sm text-[#1E130C] dark:text-[#FBF4EC] placeholder:text-[#8C705E] transition-all focus:outline-none focus:bg-white dark:focus:bg-[#18120E] focus:border-[#8C5633] focus:ring-2 focus:ring-[#A9744F]/35"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-semibold text-[#3D2414] dark:text-[#E5D4C3] mb-1.5"
                      >
                        {copy.contact.budgetLabel}
                      </label>
                      <select
                        id="contact-budget"
                        value={formData.budget}
                        onChange={(e) => handleFieldChange('budget', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/14 dark:border-[#B37E56]/18 text-sm text-[#1E130C] dark:text-[#FBF4EC] transition-all focus:outline-none focus:bg-white dark:focus:bg-[#18120E] focus:border-[#8C5633] focus:ring-2 focus:ring-[#A9744F]/35"
                      >
                        {localizedBudgets.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-[#3D2414] dark:text-[#E5D4C3] mb-1.5"
                    >
                      {copy.contact.topicLabel} *
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) => handleFieldChange('topic', e.target.value)}
                      aria-invalid={Boolean(errors.topic)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/14 dark:border-[#B37E56]/18 text-sm text-[#1E130C] dark:text-[#FBF4EC] transition-all focus:outline-none focus:bg-white dark:focus:bg-[#18120E] focus:border-[#8C5633] focus:ring-2 focus:ring-[#A9744F]/35"
                    >
                      <option value="">{copy.contact.topicPlaceholder}</option>
                      {topicOptions.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                    {errors.topic && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.topic}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#3D2414] dark:text-[#E5D4C3] mb-1.5"
                    >
                      {copy.contact.messageLabel} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder={copy.contact.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#140F0C] border border-[#3D2414]/14 dark:border-[#B37E56]/18 text-sm text-[#1E130C] dark:text-[#FBF4EC] placeholder:text-[#8C705E] transition-all focus:outline-none focus:bg-white dark:focus:bg-[#18120E] focus:border-[#8C5633] focus:ring-2 focus:ring-[#A9744F]/35 resize-y"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group w-full sm:w-auto espresso-btn-gradient text-white px-8 py-3.5 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                    <span>{copy.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Right: Direct Studio Channels */}
          <Reveal staggerIndex={1} className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-white dark:bg-[#0E0A08] border border-[#3D2414]/12 dark:border-[#B37E56]/16 p-7 space-y-6 shadow-[0_14px_40px_rgba(32,18,10,0.07)] dark:shadow-none">
              <h2 className="text-xl font-bold text-[#1E130C] dark:text-[#FBF4EC]">
                {copy.contact.directTitle}
              </h2>

              <div className="space-y-4">
                <a
                  href="mailto:hello@kalistudio.tech"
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
                      className="w-fit text-sm font-bold text-[#1E130C] dark:text-[#FBF4EC] truncate"
                    >
                      hello@kalistudio.tech
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+9647504128890"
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
                      +964 750 412 8890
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
