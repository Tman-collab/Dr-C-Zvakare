import { useState, useEffect } from 'react';
import { X, MessageCircle, Phone, Check, Copy, Lock } from 'lucide-react';
import { PRACTICE_INFO, buildWhatsAppUrl } from '../data/practiceData';

interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const CONSULTATION_TYPES = [
  'General & Laparoscopic Surgical Consultation',
  'Minor Outpatient Procedure / Biopsy',
  'Pre-Operative Assessment & Surgical Planning',
  'Post-Operative Follow-Up & Wound Care',
  'Out-of-District Availability Check',
];

const PREFERRED_WINDOWS = [
  'Mon–Fri Morning (8:00 AM – 12:00 PM)',
  'Mon–Fri Afternoon (12:00 PM – 4:00 PM)',
  'Saturday Morning (8:00 AM – 1:00 PM)',
];

export function ConsultationModal({
  isOpen,
  initialTopic,
  onClose,
}: ConsultationModalProps) {
  const [patientName, setPatientName] = useState('');
  const [consultationType, setConsultationType] = useState(
    initialTopic || CONSULTATION_TYPES[0]
  );
  const [preferredWindow, setPreferredWindow] = useState(PREFERRED_WINDOWS[0]);
  const [referralSource, setReferralSource] = useState('Self-Referral');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setConsultationType(initialTopic);
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedName = patientName.trim();
  const formattedMessage = [
    `Hi Dr Zvakare Practice, I would like to coordinate a consultation.`,
    trimmedName ? `Patient Name: ${trimmedName}` : null,
    `Inquiry: ${consultationType}`,
    `Preferred Time: ${preferredWindow}`,
    `Referral: ${referralSource}`,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-lg bg-surface-white rounded-t-3xl sm:rounded-2xl shadow-xl border border-border-divider overflow-hidden max-h-[92dvh] flex flex-col">
        <div className="px-4 sm:px-5 pt-2.5 pb-3.5 sm:py-4 bg-primary-container text-white">
          <div className="w-10 h-1 rounded-full bg-white/30 mx-auto mb-2.5 sm:hidden" aria-hidden="true" />
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 id="booking-modal-title" className="font-display text-base sm:text-lg font-semibold">
                Book Surgical Consultation
              </h2>
              <p className="text-xs text-secondary-fixed mt-0.5">
                Dr C Zvakare · 08 Hughes St, Masvingo
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close consultation booking modal"
              className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white transition-all cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-3.5 sm:space-y-4 overflow-y-auto overscroll-contain">
          <div>
            <label
              htmlFor="patient-name"
              className="block text-sm font-medium text-text-main mb-1.5"
            >
              Patient or Family Member Name
            </label>
            <input
              id="patient-name"
              type="text"
              autoComplete="name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="e.g. Tendai M."
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-border-divider bg-background-main text-base sm:text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>

          <div>
            <label
              htmlFor="consultation-type"
              className="block text-sm font-medium text-text-main mb-1.5"
            >
              Consultation or Procedure Inquiry
            </label>
            <select
              id="consultation-type"
              value={consultationType}
              onChange={(e) => setConsultationType(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-border-divider bg-background-main text-base sm:text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              {CONSULTATION_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
              {!CONSULTATION_TYPES.includes(consultationType) && (
                <option value={consultationType}>{consultationType}</option>
              )}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="preferred-window"
                className="block text-sm font-medium text-text-main mb-1.5"
              >
                Preferred Slot
              </label>
              <select
                id="preferred-window"
                value={preferredWindow}
                onChange={(e) => setPreferredWindow(e.target.value)}
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-border-divider bg-background-main text-base sm:text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                {PREFERRED_WINDOWS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="referral-source"
                className="block text-sm font-medium text-text-main mb-1.5"
              >
                Referral Status
              </label>
              <select
                id="referral-source"
                value={referralSource}
                onChange={(e) => setReferralSource(e.target.value)}
                className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-border-divider bg-background-main text-base sm:text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                <option value="Self-Referral">Self-Referral</option>
                <option value="District Clinic Referral">District Clinic Referral</option>
                <option value="Private GP Referral">Private GP Referral</option>
                <option value="Masvingo Provincial Hospital">
                  Masvingo Provincial Hospital
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="inquiry-notes"
              className="block text-sm font-medium text-text-main mb-1.5"
            >
              Brief Clinical Context (Optional)
            </label>
            <textarea
              id="inquiry-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Traveling from Gutu, bringing ultrasound report"
              className="w-full px-3.5 py-2.5 rounded-xl border border-border-divider bg-background-main text-base sm:text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Lock className="w-4 h-4 text-secondary shrink-0" />
            <span>Direct surgical practice line · Confidential medical inquiries</span>
          </div>
        </div>

        <div className="px-4 sm:px-5 pt-3.5 pb-4 sm:py-4 pb-safe bg-surface-container-low border-t border-border-divider flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-whatsapp hover:bg-whatsapp-hover active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Continue to WhatsApp Practice Desk</span>
          </a>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={PRACTICE_INFO.phoneHref}
              className="min-h-[46px] px-3 py-2 rounded-xl bg-surface-white border border-border-divider hover:bg-secondary-fixed active:scale-[0.99] text-primary-container font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="truncate">Call {PRACTICE_INFO.phoneCompact}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="min-h-[46px] px-3 py-2 rounded-xl bg-surface-white border border-border-divider hover:bg-surface-container active:scale-[0.99] text-text-main font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-whatsapp shrink-0" />
                  <span className="truncate">Message Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span className="truncate">Copy Inquiry</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
