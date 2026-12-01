import type { StorybookConfig } from '@storybook/react-vite';
const config: StorybookConfig = {
  // Written pages (Start here, Foundations, Brand, Menus & signage, Packaging, Marketing)
  // are MDX in src/docs; everything else is a story beside the code it shows.
  stories: ['../src/docs/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  // brand-library/ is Storybook-only: the website build never copies it.
  staticDirs: [
    '../public',
    { from: '../brand-library', to: '/library' },
    { from: '../prototypes', to: '/prototypes' },
  ],
  core: { disableTelemetry: true },
};
export default config;
