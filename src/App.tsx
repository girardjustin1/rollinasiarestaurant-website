import { MenuPage } from './pages/MenuPage';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/home') return <HomePage />;
  if (path === '/our-story') return <OurStoryPage />;
  return <MenuPage />;
}
