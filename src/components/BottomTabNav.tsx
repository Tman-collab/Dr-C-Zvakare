import { Stethoscope, ClipboardList, ShieldCheck, MessageSquareQuote, MapPin, MessageCircle } from 'lucide-react';
import { PRACTICE_INFO, TabId, buildWhatsAppUrl } from '../data/practiceData';

interface BottomTabNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  hideFab?: boolean;
}

const MOBILE_TABS: { id: TabId; label: string; icon: typeof Stethoscope }[] = [
  { id: 'overview', label: 'Overview', icon: Stethoscope },
  { id: 'services', label: 'Services', icon: ClipboardList },
  { id: 'about', label: 'About', icon: ShieldCheck },
  { id: 'reviews', label: 'Reviews', icon: MessageSquareQuote },
  { id: 'location', label: 'Location', icon: MapPin },
];

export function BottomTabNav({
  activeTab,
  onSelectTab,
  hideFab = false,
}: BottomTabNavProps) {
  return (
    <>
      {/* Floating Direct WhatsApp Action */}
      {!hideFab && (
        <a
          href={buildWhatsAppUrl(
            'Hi Dr Zvakare Practice, I would like to book a surgical consultation'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Consultation"
          className="md:hidden fixed bottom-[68px] right-3.5 z-40 w-12 h-12 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white flex items-center justify-center shadow-[0_4px_14px_rgba(37,211,102,0.35)] ring-2 ring-white active:scale-95 transition-transform duration-150"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      )}

      {/* Fixed Bottom Navigation Tab Bar */}
      <nav
        aria-label="Mobile Tab Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface-white/95 backdrop-blur-md border-t border-border-divider shadow-[0_-2px_10px_rgba(15,59,95,0.05)]"
      >
        <div className="grid grid-cols-5 items-center h-[54px] px-1">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] w-full transition-all duration-150 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                  isActive
                    ? 'text-primary-container font-semibold'
                    : 'text-text-muted hover:text-primary-container'
                }`}
              >
                {isActive && (
                  <span
                    className="absolute top-0 w-7 h-0.5 bg-secondary rounded-b-full"
                    aria-hidden="true"
                  />
                )}
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
                <span className="text-[10px] leading-none tracking-tight whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
