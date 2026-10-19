import { MenuPage } from './pages/MenuPage';
import { CateringPage } from './pages/CateringPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { NewsletterConnection } from './components/NewsletterBand';
import { subscribeToNewsletter } from './lib/newsletter';
import { AnalyticsConsentProvider } from './components/AnalyticsConsent';
import { googleAnalyticsMeasurementId } from './data/analytics';
export default function App({ pathname = window.location.pathname }: { pathname?: string }) {
  const path = pathname.replace(/\/$/, '');
  const page =
    path === '/catering' ? (
      <CateringPage />
    ) : path === '/our-story' ? (
      <OurStoryPage />
    ) : (
      <MenuPage />
    );
  return (
    <AnalyticsConsentProvider
      measurementId={import.meta.env.PROD ? googleAnalyticsMeasurementId : undefined}
    >
      <NewsletterConnection.Provider value={subscribeToNewsletter}>
        {page}
      </NewsletterConnection.Provider>
    </AnalyticsConsentProvider>
  );
}
