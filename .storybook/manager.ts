import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Rollin’ Asia · Design Kitchen',
    brandImage: '/brand/logo-english.svg',
    brandUrl: 'http://127.0.0.1:5180/menu',
    colorPrimary: '#B33217',
    colorSecondary: '#B33217',
    appBg: '#F8F0DD',
    appContentBg: '#F8F0DD',
    appBorderColor: '#D9B6A0',
    textColor: '#772622',
    barTextColor: '#772622',
    barSelectedColor: '#B33217',
    fontBase: '"DM Sans", sans-serif',
    fontCode: 'monospace',
  }),
});
