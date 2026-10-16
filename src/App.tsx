import { MenuPage } from './pages/MenuPage';
import { CateringPage } from './pages/CateringPage';
import { OurStoryPage } from './pages/OurStoryPage';
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/catering') return <CateringPage />;
  if (path === '/our-story') return <OurStoryPage />;
  return <MenuPage />;
}
