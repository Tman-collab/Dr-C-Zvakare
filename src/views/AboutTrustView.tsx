import {
  BadgeCheck,
  CheckCircle2,
  Building2,
  MessageCircle,
  Phone,
  Heart,
  Car,
  HeartHandshake,
  MapPin,
  Clock,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import {
  PRACTICE_INFO,
  TRUST_STANDARDS,
  TRUST_PATIENT_VOICES,
  TabId,
  buildWhatsAppUrl,
} from '../data/practiceData';
import { StarRating } from '../components/StarRating';
import { ClinicImage } from '../components/ClinicImage';

interface AboutTrustViewProps {
  onSelectTab: (tab: TabId) => void;
}

const MAP_IMG = '/src/assets/images/masvingo_hughes_map_1795915363433.jpg';

const STANDARD_ICONS = {
  heart: Heart,
  parking: Car,
  healing: HeartHandshake,
};

export function AboutTrustView({ onSelectTab }: AboutTrustViewProps) {
  return (
    <div className="flex flex-col gap-6 md:gap-10">
      {/* Section 1: Header */}
      <section className="space-y-2 max-w-2xl">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
          <BadgeCheck className="w-4 h-4" />
          <span>Verified Clinical Reputation · Masvingo</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-tight text-balance">
          Trusted Specialist Surgical Care Backed by Patient Confidence
        </h1>
        <p className="text-[15px] sm:text-base text-text-muted leading-relaxed">
          Transparent, ethical specialist surgical practice dedicated to compassionate care, patient safety, and clinical recovery across Masvingo Province.
        </p>
      </section>

      {/* Section 2: Primary Verified Review Hero Card + Credentials */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        <div className="lg:col-span-5 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="space-y-3.5 sm:space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-medium text-text-muted">
                  Independent Medical Review Source
                </span>
                <div className="flex items-center gap-2.5 mt-1">
                  <span className="font-display text-3xl font-bold text-primary leading-none tabular-nums">
                    {PRACTICE_INFO.rating}
                  </span>
                  <StarRating rating={4.8} size="md" />
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
                <BadgeCheck className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-surface-container-low rounded-lg p-3 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-whatsapp shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-text-main tabular-nums">
                4.8 Google Rating (31 Verified Patient Reviews)
              </span>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-text-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span>Verified Google Maps Business Profile</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-secondary shrink-0" />
                <span>
                  Registered Specialist Surgeon · Medical &amp; Dental Practitioners Council
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <a
              href={buildWhatsAppUrl(
                'Hi Dr Zvakare Practice, I would like to book a surgical consultation'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] w-full rounded-xl bg-whatsapp hover:bg-whatsapp-hover active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Book Consultation on WhatsApp</span>
            </a>
            <a
              href={PRACTICE_INFO.phoneHref}
              className="min-h-[48px] w-full rounded-xl bg-surface-container-low hover:bg-secondary-fixed active:scale-[0.98] text-primary-container font-semibold text-sm flex items-center justify-center gap-2 transition-all tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call Practice Direct: {PRACTICE_INFO.phoneCompact}</span>
            </a>
          </div>
        </div>

        {/* Section 3: Clinical Pillars & Patient Standards */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-3.5 sm:gap-4">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-secondary">
              Core Practice Standard
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-primary">
              Clinical Pillars &amp; Patient Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:gap-4 flex-1">
            {TRUST_STANDARDS.map((item) => {
              const Icon = STANDARD_ICONS[item.icon];
              return (
                <article
                  key={item.id}
                  className="bg-surface-white rounded-xl border border-border-divider p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs font-semibold text-secondary">
                      {item.kicker}
                    </p>
                    <h3 className="font-display text-base font-semibold text-primary leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Verified Patient Voices */}
      <section className="space-y-3.5 sm:space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-secondary">
              Community Confidence
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-primary">
              Verified Patient Voices
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('reviews')}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View All Google Maps Reviews</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          {TRUST_PATIENT_VOICES.map((review) => (
            <article
              key={review.id}
              className="bg-surface-white rounded-xl border border-border-divider p-4 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-primary-container text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {review.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text-main truncate">
                        {review.author}
                      </p>
                      <p className="text-xs text-text-muted truncate">
                        {review.context}
                      </p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} size="sm" />
                </div>

                <blockquote className="text-sm text-text-main italic leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-2 border-t border-border-divider/70 flex items-center gap-2 text-xs text-text-muted">
                <BadgeCheck className="w-4 h-4 text-whatsapp shrink-0" />
                <span className="font-semibold text-whatsapp">
                  Verified Google Review
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">5.0 / 5.0</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 5 & 6: Physical Accessibility + Immediate Assistance Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        <div className="lg:col-span-7 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div>
            <span className="text-xs font-semibold text-secondary">
              Practice Logistics
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-primary">
              Physical Location &amp; Accessibility
            </h2>
          </div>

          <div className="relative h-44 sm:h-48 rounded-xl overflow-hidden border border-border-divider bg-surface-container">
            <ClinicImage
              src={MAP_IMG}
              alt="Map of 08 Hughes Street in central Masvingo, Zimbabwe"
              className="w-full h-full object-cover"
              fallbackType="map"
              fallbackTitle="08 Hughes St, Masvingo"
            />
            <div className="absolute bottom-3 left-3 right-3 bg-primary-container/90 backdrop-blur-sm text-white rounded-lg px-3.5 py-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-4 h-4 text-secondary-container shrink-0" />
                <span className="text-xs sm:text-sm font-medium truncate">
                  {PRACTICE_INFO.shortAddress}
                </span>
              </div>
              <span className="text-xs text-secondary-fixed shrink-0">
                CBD Area
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-secondary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-text-main">Physical Address</p>
                <p className="text-text-muted">{PRACTICE_INFO.address}</p>
                <p className="text-xs text-secondary mt-0.5">
                  On-site accessible free parking
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-secondary mt-1 shrink-0" />
              <div className="tabular-nums">
                <p className="font-semibold text-text-main">Consulting Hours</p>
                <p className="text-text-muted">Mon – Fri: 8:00 AM – 4:00 PM</p>
                <p className="text-text-muted">Saturday: 8:00 AM – 1:00 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-lg p-3.5 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-semibold text-primary">Acute Emergencies</p>
              <p className="text-text-muted mt-0.5 leading-relaxed">
                Masvingo Provincial Hospital referral notes accepted for acute trauma and urgent surgical evaluations.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-primary-container text-white rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 sm:gap-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-on-primary-container">
              Immediate Assistance
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
              Have questions regarding surgical procedures or referrals?
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Speak directly with Dr C Zvakare’s surgical rooms in Masvingo via WhatsApp or telephone for appointment coordination.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href={buildWhatsAppUrl(
                'Hi Dr Zvakare Practice, I would like to schedule an appointment'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] w-full rounded-xl bg-whatsapp hover:bg-whatsapp-hover active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Schedule on WhatsApp</span>
            </a>
            <a
              href={PRACTICE_INFO.phoneHref}
              className="min-h-[48px] w-full rounded-xl bg-white/10 hover:bg-white/20 active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call Practice Directly</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
