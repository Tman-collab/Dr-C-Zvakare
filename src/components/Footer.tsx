import { Building2, Clock, MapPin, Phone, AlertCircle } from 'lucide-react';
import { PRACTICE_INFO, TabId } from '../data/practiceData';

interface FooterProps {
  onSelectTab: (tab: TabId) => void;
}

export function Footer({ onSelectTab }: FooterProps) {
  return (
    <footer className="bg-primary-container text-white mt-8 md:mt-12 rounded-t-2xl">
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-8 pb-24 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pb-6 md:pb-8 border-b border-white/15">
          {/* Practice Identity */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-whatsapp shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {PRACTICE_INFO.practiceTitle}
                </h3>
                <p className="text-xs text-on-primary-container">
                  General &amp; Specialist Surgical Consultations
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Patient-first specialist surgical care, diagnostic consultations, and attentive post-operative recovery at {PRACTICE_INFO.shortAddress}.
            </p>
          </div>

          {/* Location & Hours */}
          <div className="space-y-2.5 text-sm text-white/85">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-whatsapp shrink-0 mt-1" />
              <span>{PRACTICE_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-whatsapp shrink-0 mt-1" />
              <span className="tabular-nums">{PRACTICE_INFO.hoursShort}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-secondary-container shrink-0 mt-1" />
              <span className="text-secondary-fixed font-medium">
                Emergency triage: Refer immediately to Masvingo Provincial Hospital.
              </span>
            </div>
          </div>

          {/* Navigation & Direct Contact */}
          <div className="flex flex-col justify-between gap-4">
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80">
              {(
                [
                  ['overview', 'Overview'],
                  ['services', 'Clinical Services'],
                  ['about', 'Trust & Credentials'],
                  ['reviews', 'Patient Reviews'],
                  ['location', 'Location & Hours'],
                ] as [TabId, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectTab(id)}
                  className="min-h-[40px] flex items-center hover:text-white underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
                >
                  {label}
                </button>
              ))}
            </div>
            <a
              href={PRACTICE_INFO.phoneHref}
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-whatsapp hover:text-white transition-colors w-fit tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Direct Practice Line: {PRACTICE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-on-primary-container">
          <span>© Dr C Zvakare Surgical Practice · Masvingo, Zimbabwe</span>
          <span>Registered Specialist Surgeon · Medical &amp; Dental Practitioners Council</span>
        </div>
      </div>
    </footer>
  );
}
