import {
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ArrowDown,
  Lock,
  Phone,
  FileText,
  HeartPulse,
  Navigation,
  Zap,
  Stethoscope,
  Scissors,
  Activity,
  ArrowRight,
  Clock,
  MapPin,
  BadgeCheck,
} from 'lucide-react';
import {
  PRACTICE_INFO,
  OVERVIEW_PILLARS,
  OVERVIEW_SERVICES,
  FEATURED_OVERVIEW_QUOTE,
  CONSULTING_SCHEDULE,
  TabId,
  buildWhatsAppUrl,
} from '../data/practiceData';
import { StarRating } from '../components/StarRating';
import { ClinicImage } from '../components/ClinicImage';

interface OverviewViewProps {
  onSelectTab: (tab: TabId) => void;
  onOpenBooking: (defaultTopic?: string) => void;
}

const CLINIC_ROOM_IMG = '/src/assets/images/clinic_consultation_room_1795915364944.jpg';

const PILLAR_ICONS = {
  notes: FileText,
  heart: HeartPulse,
  'map-pin': Navigation,
  zap: Zap,
};

const SERVICE_ICONS = {
  stethoscope: Stethoscope,
  healing: HeartPulse,
  scissors: Scissors,
  activity: Activity,
};

export function OverviewView({ onSelectTab, onOpenBooking }: OverviewViewProps) {
  return (
    <div className="flex flex-col gap-7 md:gap-12">
      {/* Operating Hours & Direct Line Strip */}
      <div className="bg-primary-container text-white rounded-xl px-3.5 sm:px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-white/90">
          <Clock className="w-3.5 h-3.5 text-whatsapp shrink-0" />
          <span className="tabular-nums text-[11px] sm:text-xs">
            Open Mon–Fri 8:00 AM – 4:00 PM · Sat 8:00 AM – 1:00 PM
          </span>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-1 sm:pt-0 border-t border-white/10 sm:border-t-0">
          <a
            href={PRACTICE_INFO.phoneHref}
            className="text-secondary-fixed hover:text-white transition-colors font-medium tabular-nums whitespace-nowrap py-1"
          >
            Call {PRACTICE_INFO.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="text-whatsapp hover:text-white underline underline-offset-2 font-semibold transition-colors cursor-pointer whitespace-nowrap py-1"
          >
            Book Appointment
          </button>
        </div>
      </div>

      {/* Hero Split Section: Copy -> Clinic Photo -> CTAs on mobile; Balanced 2-col on desktop */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-x-8 lg:gap-y-6 items-stretch">
        {/* Copy Block */}
        <div className="lg:col-span-7 lg:row-start-1 space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 text-xs font-medium text-secondary">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Registered Specialist Surgeon · Masvingo, Zimbabwe</span>
          </div>

          <h1 className="font-display text-[1.625rem] sm:text-4xl lg:text-[2.625rem] font-bold text-primary leading-[1.2] lg:leading-[1.15] tracking-tight text-balance">
            Specialist Surgical Care and Compassionate Patient Treatment in Masvingo
          </h1>

          <p className="text-[15px] sm:text-base text-text-muted leading-relaxed max-w-2xl">
            Receive expert surgical evaluations, clear medical guidance, and attentive post-operative care from Dr C Zvakare. Located centrally at 08 Hughes St, providing reassuring, patient-first clinical excellence.
          </p>
        </div>

        {/* Clinic Consultation Room Visual */}
        <div className="lg:col-span-5 lg:row-span-2 lg:col-start-8 lg:row-start-1 relative rounded-2xl overflow-hidden border border-border-divider bg-surface-container h-52 sm:h-64 lg:h-auto lg:min-h-[340px]">
          <ClinicImage
            src={CLINIC_ROOM_IMG}
            alt="Calm sunlit specialist surgical consultation room at Dr C Zvakare's Masvingo practice"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
            fallbackType="clinic"
            fallbackTitle="08 Hughes St Consultation Rooms"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2 text-xs font-medium bg-primary-container/90 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-3.5 h-3.5 text-whatsapp shrink-0" />
              <span>Consultations By Direct Appointment</span>
            </div>
          </div>
        </div>

        {/* CTA Stack */}
        <div className="lg:col-span-7 lg:row-start-2 flex flex-col justify-end space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <a
              href={buildWhatsAppUrl(
                'Hi Dr Zvakare Practice, I would like to book a surgical consultation'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-whatsapp hover:bg-whatsapp-hover active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Book Consultation on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onSelectTab('services')}
              className="w-full sm:w-auto min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-surface-white border border-border-divider hover:bg-secondary-fixed active:scale-[0.98] text-primary-container font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>View Clinical Services</span>
              <ArrowDown className="w-4 h-4 -rotate-90" />
            </button>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-text-muted">
            <Lock className="w-3.5 h-3.5 text-secondary shrink-0" />
            <span>Direct surgical practice line · Confidential medical inquiries</span>
          </div>
        </div>
      </section>

      {/* Trust & Social Proof Strip */}
      <section className="space-y-3.5 sm:space-y-4">
        {/* Rating Banner */}
        <div className="bg-surface-white rounded-xl border border-border-divider p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-secondary-fixed text-primary-container flex items-center justify-center font-display text-lg sm:text-xl font-bold tabular-nums shrink-0">
              {PRACTICE_INFO.rating}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <StarRating rating={4.8} size="sm" />
                <span className="text-xs font-medium text-text-muted tabular-nums">
                  4.8 / 5.0
                </span>
              </div>
              <p className="text-xs sm:text-sm text-text-muted mt-0.5 tabular-nums">
                {PRACTICE_INFO.reviewCount} Verified Google Patient Reviews ·{' '}
                <button
                  type="button"
                  onClick={() => onSelectTab('reviews')}
                  className="text-secondary font-medium hover:underline cursor-pointer"
                >
                  Read reviews
                </button>
              </p>
            </div>
          </div>

          <a
            href={PRACTICE_INFO.phoneHref}
            className="w-full sm:w-auto min-h-[46px] px-4 py-2 rounded-xl bg-surface-container-low hover:bg-secondary-fixed active:scale-[0.98] text-primary-container text-sm font-semibold flex items-center justify-center gap-2 transition-all tabular-nums shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span>{PRACTICE_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* 4 Clinical Pillars Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {OVERVIEW_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            const isWhatsApp = pillar.icon === 'zap';
            return (
              <div
                key={pillar.id}
                className="bg-surface-white rounded-xl border border-border-divider p-3.5 sm:p-4 flex items-start gap-3"
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isWhatsApp
                      ? 'bg-whatsapp/15 text-whatsapp'
                      : 'bg-secondary-fixed/60 text-primary-container'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-semibold text-primary leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Clinical Services Preview */}
      <section id="services-preview" className="space-y-4 sm:space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-3">
          <div>
            <p className="text-xs font-semibold text-secondary">Clinical Scope</p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-primary tracking-tight mt-0.5">
              Core Clinical Services
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Specialist interventions delivered with exacting surgical technique and bedside empathy.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('services')}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>Explore Full Care Pathway</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {OVERVIEW_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <article
                key={service.id}
                className="bg-surface-white rounded-xl border border-border-divider p-4 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-4 hover:border-secondary/40 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary-fixed text-primary-container flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-primary leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-border-divider/70">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-whatsapp hover:underline"
                  >
                    <span>Inquire via WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className="min-h-[44px] px-2.5 text-xs sm:text-sm font-medium text-primary-container hover:text-secondary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Prepare Inquiry
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Split: Featured Patient Feedback + Practice Hours & Location */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Verified Patient Feedback Quote */}
        <div className="lg:col-span-6 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StarRating rating={5} size="sm" />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted">
                <BadgeCheck className="w-4 h-4 text-whatsapp" />
                <span>Verified Google Review</span>
              </span>
            </div>

            <blockquote className="text-[15px] sm:text-base text-text-main italic leading-relaxed">
              &ldquo;{FEATURED_OVERVIEW_QUOTE.quote}&rdquo;
            </blockquote>
          </div>

          <div className="flex items-center justify-between pt-3.5 sm:pt-4 border-t border-border-divider">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-primary-fixed text-primary font-bold flex items-center justify-center text-xs shrink-0">
                {FEATURED_OVERVIEW_QUOTE.initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-primary leading-tight truncate">
                  {FEATURED_OVERVIEW_QUOTE.author}
                </p>
                <p className="text-xs text-text-muted truncate">
                  {FEATURED_OVERVIEW_QUOTE.context}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-text-muted tabular-nums shrink-0">
              5.0 / 5.0
            </span>
          </div>
        </div>

        {/* Consultation & Practice Hours */}
        <div className="lg:col-span-6 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="space-y-3.5 sm:space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base sm:text-lg font-semibold text-primary flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary shrink-0" />
                <span>Consultation &amp; Practice Hours</span>
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-whatsapp">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Accepting Patients</span>
              </span>
            </div>

            <div className="divide-y divide-border-divider/70 text-xs sm:text-sm">
              {CONSULTING_SCHEDULE.map((row) => (
                <div
                  key={row.days}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <span className="font-medium text-text-main">{row.days}</span>
                  <span
                    className={`font-semibold tabular-nums text-right ${
                      row.closed ? 'text-error' : 'text-primary'
                    }`}
                  >
                    {row.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-border-divider flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('location')}
              className="min-h-[44px] flex items-start gap-2 text-left group cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-primary group-hover:underline">
                  {PRACTICE_INFO.address}
                </p>
                <p className="text-xs text-text-muted">{PRACTICE_INFO.precinct}</p>
              </div>
            </button>

            <a
              href={PRACTICE_INFO.phoneHref}
              className="w-full sm:w-auto min-h-[48px] px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-secondary-fixed active:scale-[0.98] text-primary-container flex items-center justify-center gap-2 font-semibold text-sm transition-all tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>Call {PRACTICE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
