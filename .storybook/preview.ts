import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/dm-sans';
import '@fontsource/dm-serif-display/400.css';
import '@fontsource/dm-serif-display/400-italic.css';
import '@fontsource/anton/latin-400.css';
import '../src/styles/global.css';
import { withPreviewNavigation } from './PreviewNavigation';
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
      },
    },
    a11y: { test: 'todo' },
    options: {
      storySort: {
        order: [
          'Start here',
          'Foundations',
          'Brand',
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
