/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { TabId } from './data/practiceData';
import { Header } from './components/Header';
import { BottomTabNav } from './components/BottomTabNav';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { OverviewView } from './views/OverviewView';
import { ServicesView } from './views/ServicesView';
import { AboutTrustView } from './views/AboutTrustView';
import { ReviewsView } from './views/ReviewsView';
import { LocationView } from './views/LocationView';

const VALID_TABS: TabId[] = ['overview', 'services', 'about', 'reviews', 'location'];

function getInitialTab(): TabId {
  const hash = window.location.hash.replace('#', '') as TabId;
  return VALID_TABS.includes(hash) ? hash : 'overview';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(getInitialTab);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as TabId;
      if (VALID_TABS.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (topic?: string) => {
    setBookingTopic(topic);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-background-main text-text-main">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenBooking={handleOpenBooking}
      />

      <main className="flex-1 w-full pt-[66px] sm:pt-20 md:pt-24 pb-4 md:pb-8">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-4 md:px-6">
          {activeTab === 'overview' && (
            <OverviewView
              onSelectTab={handleSelectTab}
              onOpenBooking={handleOpenBooking}
            />
          )}
          {activeTab === 'services' && (
            <ServicesView onOpenBooking={handleOpenBooking} />
          )}
          {activeTab === 'about' && (
            <AboutTrustView onSelectTab={handleSelectTab} />
          )}
          {activeTab === 'reviews' && <ReviewsView />}
          {activeTab === 'location' && <LocationView />}
        </div>
      </main>

      <Footer onSelectTab={handleSelectTab} />

      <BottomTabNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        hideFab={bookingOpen}
      />

      <ConsultationModal
        isOpen={bookingOpen}
        initialTopic={bookingTopic}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

