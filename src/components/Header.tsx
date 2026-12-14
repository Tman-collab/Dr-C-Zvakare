import { ClinicLogo } from './ClinicLogo';
import { TabId } from '../data/practiceData';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenBooking: (defaultTopic?: string) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'location', label: 'Location' },
];

export function Header({ activeTab, onSelectTab, onOpenBooking }: HeaderProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 pt-safe bg-surface-white/95 backdrop-blur-md border-b border-border-divider">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-4 md:px-6 h-13 md:h-16 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className="flex items-center gap-2 sm:gap-2.5 min-h-[44px] whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary rounded-lg cursor-pointer active:opacity-80"
        >
          <ClinicLogo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-primary-container whitespace-nowrap shrink-0">
            Dr C Zvakare
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-text-muted hover:text-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-secondary rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="min-h-[40px] md:min-h-[42px] px-3.5 sm:px-4 py-2 rounded-lg bg-whatsapp hover:bg-whatsapp-hover active:scale-[0.98] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
