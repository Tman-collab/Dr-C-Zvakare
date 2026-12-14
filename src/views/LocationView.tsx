import { useState } from 'react';
import {
  Navigation,
  MessageCircle,
  Phone,
  MapPin,
  ExternalLink,
  BadgeCheck,
  Car,
  Accessibility,
  Clock,
  AlertTriangle,
  Map,
  Bus,
  ClipboardList,
  Headset,
  ArrowRight,
} from 'lucide-react';
import {
  PRACTICE_INFO,
  CONSULTING_SCHEDULE,
  REGIONAL_DISTRICTS,
  buildWhatsAppUrl,
} from '../data/practiceData';
import { ClinicImage } from '../components/ClinicImage';

const MAP_IMG = '/src/assets/images/masvingo_hughes_map_1795915363433.jpg';

export function LocationView() {
  const [selectedDistrict, setSelectedDistrict] = useState(REGIONAL_DISTRICTS[0].name);
  const activeDistrict =
    REGIONAL_DISTRICTS.find((d) => d.name === selectedDistrict) ||
    REGIONAL_DISTRICTS[0];

  return (
    <div className="flex flex-col gap-6 md:gap-10">
      {/* Header & Quick Action CTAs */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
            <Navigation className="w-4 h-4" />
            <span>Surgical Practice Location &amp; Access · Masvingo</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-tight text-balance">
            Practice Location, Hours &amp; Direct Contact
          </h1>
          <p className="text-[15px] sm:text-base text-text-muted leading-relaxed">
            Find Dr C Zvakare&apos;s specialist surgical consulting rooms in downtown Masvingo. Welcoming patients from across Masvingo Province and surrounding districts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(
              'Hi Dr Zvakare Practice, I would like to book a surgical consultation'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-whatsapp hover:bg-whatsapp-hover active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Book Consultation on WhatsApp</span>
          </a>
          <a
            href={PRACTICE_INFO.phoneHref}
            className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-surface-container-high hover:bg-secondary-fixed active:scale-[0.98] text-primary-container font-semibold text-sm flex items-center justify-center gap-2 transition-all tabular-nums whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            <span>Call {PRACTICE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* Visual Location Map + Amenities */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Map Card */}
        <div className="lg:col-span-7 bg-surface-white rounded-xl border border-border-divider overflow-hidden flex flex-col justify-between">
          <div className="relative h-48 sm:h-64 bg-surface-container">
            <ClinicImage
              src={MAP_IMG}
              alt="Street map layout of 08 Hughes Street in Masvingo commercial center, Zimbabwe"
              className="w-full h-full object-cover"
              fallbackType="map"
              fallbackTitle="08 Hughes St, Masvingo"
            />
            <div className="absolute bottom-3 left-3 bg-primary-container/95 backdrop-blur-sm text-white px-3.5 py-2 rounded-lg shadow-md flex items-center gap-2">
              <MapPin className="w-4 h-4 text-secondary-fixed shrink-0" />
              <span className="text-xs sm:text-sm font-medium">{PRACTICE_INFO.shortAddress}</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-base sm:text-lg font-semibold text-text-main">
                  {PRACTICE_INFO.address}
                </h2>
                <p className="text-sm text-text-muted mt-1 leading-relaxed">
                  Centrally situated in Masvingo commercial and medical precinct, easily accessible via main transit corridors.
                </p>
              </div>
            </div>

            <a
              href={PRACTICE_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] w-full px-4 py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container active:scale-[0.99] text-primary font-semibold text-sm flex items-center justify-between transition-all"
            >
              <span className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-secondary" />
                <span>Get Directions via Google Maps</span>
              </span>
              <ExternalLink className="w-4 h-4 text-text-muted shrink-0" />
            </a>
          </div>
        </div>

        {/* Patient Amenities & Access */}
        <div className="lg:col-span-5 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-secondary" />
              <h2 className="font-display text-base sm:text-lg font-semibold text-primary">
                Patient Amenities &amp; Access
              </h2>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 sm:p-4 rounded-xl bg-surface-container-low flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                  <Car className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text-main">
                    Free on-site parking lot
                  </p>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Dedicated, barrier-free secure parking for patient mobility, elderly accompaniment, and emergency drop-offs.
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl bg-surface-container-low flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                  <Accessibility className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text-main">
                    Barrier-Free Accessibility
                  </p>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    Step-free clinical entrance and accessible reception rooms designed for wheelchair access and assisted walking.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-text-muted italic border-t border-border-divider pt-3">
            Appointments are prioritized to ensure minimal waiting times and unhurried doctor consultations.
          </p>
        </div>
      </section>

      {/* Consulting Schedule + Regional Patient Coverage */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Consulting Schedule */}
        <div className="lg:col-span-5 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-container" />
                <h2 className="font-display text-base sm:text-lg font-semibold text-primary">
                  Consulting Schedule
                </h2>
              </div>
              <span className="text-xs font-semibold text-secondary">
                Open Mon–Sat
              </span>
            </div>

            <div className="space-y-2.5">
              {CONSULTING_SCHEDULE.map((row) => (
                <div
                  key={row.days}
                  className={`p-3.5 rounded-lg flex items-center justify-between gap-3 ${
                    row.closed ? 'bg-surface-container' : 'bg-surface-container-low'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        row.closed ? 'text-text-muted' : 'text-text-main'
                      }`}
                    >
                      {row.days}
                    </p>
                    <p className="text-xs text-text-muted">{row.detail}</p>
                  </div>
                  <span
                    className={`font-semibold tabular-nums text-right shrink-0 ${
                      row.closed ? 'text-error text-xs' : 'text-primary text-xs sm:text-sm'
                    }`}
                  >
                    {row.closed ? 'Closed' : row.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-primary-container text-white space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary-fixed">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Emergency Notice</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed">
              {PRACTICE_INFO.emergencyNotice}
            </p>
          </div>
        </div>

        {/* Regional Patient Coverage & Referral Districts */}
        <div className="lg:col-span-7 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Map className="w-5 h-5 text-secondary shrink-0" />
              <h2 className="font-display text-base sm:text-lg font-semibold text-primary">
                Regional Patient Coverage &amp; Referral Districts
              </h2>
            </div>

            <p className="text-sm text-text-muted">
              Providing specialist surgical care, outpatient assessments, and post-operative monitoring for residents across Masvingo Province. Tap a district for travel &amp; preparation guidance:
            </p>

            {/* Interactive District Selector */}
            <div className="flex flex-wrap gap-2">
              {REGIONAL_DISTRICTS.map((district) => {
                const isSelected = district.name === selectedDistrict;
                return (
                  <button
                    key={district.name}
                    type="button"
                    onClick={() => setSelectedDistrict(district.name)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-primary-container text-white shadow-xs'
                        : 'bg-surface-container-low text-primary hover:bg-secondary-fixed'
                    }`}
                  >
                    {district.name}
                  </button>
                );
              })}
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-surface-container-low flex items-start gap-3">
              <Bus className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="text-sm font-semibold text-primary">
                    {activeDistrict.name}
                  </span>
                  <span className="text-xs text-text-muted">
                    · {activeDistrict.travelWindow}
                  </span>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  {activeDistrict.guidance}
                </p>
              </div>
            </div>
          </div>

          {/* Referral & Consultation Preparation */}
          <div className="pt-4 border-t border-border-divider grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-7 space-y-1">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                <ClipboardList className="w-4 h-4 text-secondary shrink-0" />
                <span>Referral &amp; Consultation Preparation</span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Referral notes from local district clinics, private practitioners, and Masvingo Provincial Hospital are accepted. Bring relevant ultrasound scans, lab workups, or medication profiles.
              </p>
            </div>

            <div className="sm:col-span-5">
              <a
                href={buildWhatsAppUrl(
                  `Hi Dr Zvakare Practice, I am traveling from ${activeDistrict.name} for a surgical consultation`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] w-full px-3.5 py-2.5 rounded-xl bg-secondary-fixed hover:bg-primary-fixed active:scale-[0.98] text-on-secondary-fixed font-semibold text-xs flex items-center justify-center gap-1.5 transition-all text-center"
              >
                <Headset className="w-4 h-4 shrink-0" />
                <span>Confirm Availability on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
