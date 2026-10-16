import { MenuPage } from './pages/MenuPage';
import { CateringPage } from './pages/CateringPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { NewsletterConnection } from './components/NewsletterBand';
import { subscribeToNewsletter } from './lib/newsletter';
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  const page =
    path === '/catering' ? (
      <CateringPage />
    ) : path === '/our-story' ? (
      <OurStoryPage />
    ) : (
      <MenuPage />
    );
  return (
    <NewsletterConnection.Provider value={subscribeToNewsletter}>
      {page}
    </NewsletterConnection.Provider>
  );
}
