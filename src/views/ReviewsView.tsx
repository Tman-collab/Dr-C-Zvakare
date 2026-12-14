import { useState } from 'react';
import {
  BadgeCheck,
  ShieldCheck,
  Quote,
  HeartPulse,
  MessageSquare,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  PRACTICE_INFO,
  GOOGLE_MAPS_REVIEWS,
  buildWhatsAppUrl,
} from '../data/practiceData';
import { StarRating } from '../components/StarRating';

type FilterCategory = 'all' | 'outcome' | 'life-saving' | 'care';

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All (4)' },
  { id: 'outcome', label: 'Outcomes' },
  { id: 'life-saving', label: 'Emergency' },
  { id: 'care', label: 'Bedside Care' },
];

export function ReviewsView() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');

  const filteredReviews =
    activeFilter === 'all'
      ? GOOGLE_MAPS_REVIEWS
      : GOOGLE_MAPS_REVIEWS.filter((r) => r.category === activeFilter);

  return (
    <div className="flex flex-col gap-6 md:gap-10">
      {/* Verified Header Intro */}
      <section className="space-y-2 max-w-2xl">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary">
          <BadgeCheck className="w-4 h-4" />
          <span className="tabular-nums">Verified Google Maps Reviews · 4.8 / 5.0</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-tight text-balance">
          Authentic Patient Experiences &amp; Clinical Care
        </h1>
        <p className="text-[15px] sm:text-base text-text-muted leading-relaxed">
          Read unedited feedback from surgical patients and families across Masvingo and surrounding districts who experienced Dr C Zvakare&apos;s dedicated surgical care and bedside reassurance.
        </p>
      </section>

      {/* Rating Summary & Segmented Filter Bar */}
      <section className="bg-surface-white rounded-xl border border-border-divider p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-5">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-3xl sm:text-4xl font-bold text-primary leading-none tabular-nums">
              {PRACTICE_INFO.rating}
            </span>
            <span className="text-sm text-text-muted tabular-nums">/ 5.0</span>
          </div>

          <div className="space-y-0.5">
            <StarRating rating={4.8} size="sm" />
            <p className="text-xs text-text-muted tabular-nums">
              {PRACTICE_INFO.reviewCount} Verified Reviews · Public Google Maps Records
            </p>
          </div>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          className="flex items-center gap-1 p-1 bg-surface-container-low rounded-xl w-full md:w-auto overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Filter patient reviews by topic"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-[44px] flex-1 md:flex-none px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 active:scale-[0.98] transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-container text-white shadow-xs'
                    : 'text-text-muted hover:text-primary'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Reviews Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {filteredReviews.map((review) => (
          <article
            key={review.id}
            className="bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 flex flex-col justify-between gap-4 transition-opacity duration-200"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-text-muted">
                  <span className="font-semibold text-secondary">
                    Google Maps Review
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{review.date}</span>
                </div>
                <StarRating rating={review.rating} size="sm" />
              </div>

              <div className="space-y-1.5">
                <Quote className="w-5 h-5 text-secondary/35" />
                <blockquote className="text-[15px] sm:text-base text-text-main font-medium italic leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
            </div>

            <div className="pt-3 border-t border-border-divider/70 flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-1.5 text-sm">
                <BadgeCheck className="w-4 h-4 text-whatsapp shrink-0" />
                <span className="font-semibold text-primary">{review.author}</span>
                <span className="text-text-muted text-xs">· {review.context}</span>
              </div>
              <span className="text-xs font-medium text-secondary">
                {review.focusLabel}
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* Clinical Standards & Conversion Action */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        <div className="lg:col-span-7 bg-surface-white rounded-xl border border-border-divider p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <HeartPulse className="w-5 h-5 text-secondary" />
            <h2 className="font-display text-base sm:text-lg font-semibold">
              Clinical Standards &amp; Assurance
            </h2>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 text-primary-container">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-main">
                  Transparent Patient-First Feedback
                </h3>
                <p className="text-sm text-text-muted">
                  All reviews are sourced directly from public Google Maps records without moderation or deletion.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 text-primary-container">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-main">
                  Direct Doctor-Patient Communication
                </h3>
                <p className="text-sm text-text-muted">
                  Clear explanation of surgical procedures and unhurried risk-benefit evaluations at every visit.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 text-primary-container">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-main">
                  Central Masvingo Rooms
                </h3>
                <p className="text-sm text-text-muted">
                  Accessible specialist consultation at 08 Hughes St, Masvingo.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-primary-container text-white rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-secondary-container">
              Consultation &amp; Referrals
            </span>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-white">
              Need to Discuss a Surgical Case?
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Speak directly with Dr C Zvakare&apos;s rooms via WhatsApp or telephone for prioritized surgical evaluations and second opinions.
            </p>
          </div>

          <div className="space-y-2.5">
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
              className="min-h-[48px] w-full rounded-xl bg-primary hover:bg-white/15 active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call Practice: {PRACTICE_INFO.phoneCompact}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
