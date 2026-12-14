import { useState } from 'react';
import {
  BadgeCheck,
  Stethoscope,
  Scissors,
  ClipboardCheck,
  HeartPulse,
  MessageCircle,
  CheckSquare,
  Route,
  Info,
} from 'lucide-react';
import {
  CORE_CLINICAL_SERVICES,
  CARE_PATHWAY_STEPS,
  buildWhatsAppUrl,
} from '../data/practiceData';

interface ServicesViewProps {
  onOpenBooking: (defaultTopic?: string) => void;
}

const SERVICE_ICONS = {
  stethoscope: Stethoscope,
  scissors: Scissors,
  'clipboard-check': ClipboardCheck,
  'heart-pulse': HeartPulse,
};

export function ServicesView({ onOpenBooking }: ServicesViewProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const selectedStepData =
    CARE_PATHWAY_STEPS.find((s) => s.step === activeStep) || CARE_PATHWAY_STEPS[0];

  return (
    <div className="flex flex-col gap-6 md:gap-10">
      {/* Header */}
      <section className="space-y-2 max-w-2xl">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
          <BadgeCheck className="w-4 h-4" />
          <span>Masvingo Surgical Practice · Clinical Scope</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-tight text-balance">
          Core Clinical Services
        </h1>
        <p className="text-[15px] sm:text-base text-text-muted leading-relaxed">
          Comprehensive surgical evaluation, in-clinic procedures, and attentive recovery care tailored to your health.
        </p>
      </section>

      {/* Services Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {CORE_CLINICAL_SERVICES.map((service) => {
          const Icon = SERVICE_ICONS[service.icon];
          return (
            <article
              key={service.id}
              className="bg-surface-white rounded-xl border border-border-divider overflow-hidden flex flex-col justify-between"
            >
              {service.isPrimary && <div className="h-1 w-full bg-secondary" />}
              <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between gap-4 sm:gap-5">
                <div className="space-y-3.5 sm:space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    {service.badge && (
                      <span className="text-xs font-semibold text-primary-container">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-base sm:text-lg font-semibold text-primary leading-snug">
                      {service.title}
                    </h2>
                    <p className="text-sm text-text-main leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl bg-surface-container-low space-y-1.5">
                    <div className="flex items-center gap-1.5 text-secondary text-xs font-semibold">
                      <CheckSquare className="w-4 h-4" />
                      <span>Clinical Scope</span>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {service.clinicalScope}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full sm:flex-1 min-h-[48px] px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all duration-150 whitespace-nowrap ${
                      service.isPrimary
                        ? 'bg-whatsapp hover:bg-whatsapp-hover text-white shadow-sm'
                        : 'bg-primary-container hover:bg-primary text-white'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className="w-full sm:w-auto min-h-[48px] px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-secondary-fixed active:scale-[0.98] text-primary-container font-semibold text-sm transition-all cursor-pointer whitespace-nowrap"
                  >
                    Prepare Request
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Interactive Care Pathway */}
      <section className="bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 space-y-4 sm:space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-center gap-2">
            <Route className="w-5 h-5 text-secondary" />
            <h2 className="font-display text-base sm:text-lg font-semibold text-primary">
              Your Care Pathway
            </h2>
          </div>
          <span className="text-xs text-text-muted">
            Tap a stage below to review what to expect
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          {CARE_PATHWAY_STEPS.map((item) => {
            const isSelected = activeStep === item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                className={`min-h-[48px] p-3 sm:p-3.5 rounded-xl border text-left flex items-center gap-2.5 sm:gap-3 active:scale-[0.98] transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-container text-white border-primary-container shadow-sm'
                    : 'bg-surface-container-low text-text-main border-transparent hover:border-border-divider'
                }`}
              >
                <span
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                    isSelected
                      ? 'bg-whatsapp text-white'
                      : 'bg-primary-container text-white'
                  }`}
                >
                  {item.step}
                </span>
                <span className="font-display text-xs sm:text-sm font-semibold truncate">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-surface-container-low grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4 items-start">
          <div className="md:col-span-7 space-y-1.5">
            <p className="text-xs font-semibold text-secondary tabular-nums">
              0{selectedStepData.step}. {selectedStepData.subtitle}
            </p>
            <p className="text-sm text-text-main leading-relaxed">
              {selectedStepData.detail}
            </p>
          </div>
          <div className="md:col-span-5 p-3.5 rounded-lg bg-surface-white border border-border-divider space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Info className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span>Patient Preparation</span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              {selectedStepData.preparation}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
