import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/dm-sans';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import '@fontsource/anton/latin-400.css';
import '../src/styles/global.css';
import { withPreviewNavigation } from './PreviewNavigation';
import { rollinAsiaTheme } from './theme';
const preview: Preview = {
  decorators: [withPreviewNavigation],
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        mobile: { name: 'Mobile · 390', styles: { width: '390px', height: '844px' } },
        smallMobile: { name: 'Small mobile · 320', styles: { width: '320px', height: '740px' } },
        tablet: { name: 'Tablet · 768', styles: { width: '768px', height: '1024px' } },
        desktop: { name: 'Desktop · 1440', styles: { width: '1440px', height: '1000px' } },
        tv: { name: 'TV · 1920 × 1080', styles: { width: '1920px', height: '1080px' } },
      },
    },
    a11y: { test: 'todo' },
    docs: { theme: rollinAsiaTheme },
    options: {
      storySort: {
        // Nine folders, top to bottom:
        //   Start here        what this is, where everything lives, where the work stands
        //   Foundations       colour, type, shape and motion, voice
        //   Brand             logo, mascot, icons, photography, how the look was found
        //   Menus & signage   TV menu boards, livelier concepts, the moving prototype, the printed menu
        //   Packaging         takeaway containers and the review cards that go in the bag
        //   Marketing         link banners, Instagram, Google Business Profile
        //   Components        the website's building blocks
        //   Pages             the three website pages at every size
        //   Concepts          ideas that are not live yet
        order: [
          'Start here',
          ['Overview', 'Directory', 'Status board'],
          'Foundations',
          ['Colour', 'Typography', 'Shape & motion', 'Voice'],
          'Brand',
          [
            'Logo',
            'Mascot',
            'Icons',
            'Photography',
            'Brand exploration',
            'Asset library',
            'Dumpling mascot motion',
            'Delivery mascot motion',
            'Delivery badge',
          ],
          'Menus & signage',
          [
            'Overview',
            'TV menu boards',
            'TV menu concepts',
            'Tall screen storyboards',
            'TV signage prototype',
            'Printed menu',
          ],
          'Packaging',
          ['Takeaway packaging', 'Review cards'],
          'Marketing',
          ['Overview', 'Link banners', 'Instagram', 'Google Business Profile'],
          'Components',
          'Pages',
          ['Menu', 'Catering', 'Our story'],
          'Concepts',
        ],
      },
    },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
};
export default preview;
