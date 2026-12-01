import { create } from 'storybook/theming/create';

// Storybook's own chrome (sidebar, toolbar, docs pages) in Rollin’ Asia's colours.
// Values mirror src/styles/global.css; the theme cannot read CSS variables.
const cream = '#F8F0DD';
const white = '#FFFDF7';
const redInk = '#B33217';
const oxblood = '#772622';
const line = '#D9B6A0';

export const rollinAsiaTheme = create({
  base: 'light',
  brandTitle: 'Rollin’ Asia · Brand kitchen',
  brandImage: './brand/logo-english.svg',
  brandUrl: './?path=/docs/start-here-overview--docs',
  brandTarget: '_self',
  fontBase: '"DM Sans Variable", "DM Sans", "Avenir Next", "Segoe UI", system-ui, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  colorPrimary: redInk,
  colorSecondary: redInk,
  appBg: cream,
  appContentBg: cream,
  appPreviewBg: cream,
  appBorderColor: line,
  appBorderRadius: 0,
  textColor: oxblood,
  textInverseColor: cream,
  textMutedColor: '#8A5A4C',
  barBg: white,
  barTextColor: oxblood,
  barHoverColor: redInk,
  barSelectedColor: redInk,
  buttonBg: white,
  buttonBorder: line,
  booleanBg: cream,
  booleanSelectedBg: white,
  inputBg: white,
  inputBorder: line,
  inputTextColor: oxblood,
  inputBorderRadius: 0,
});
