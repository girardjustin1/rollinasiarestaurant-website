import { useLocale } from '../i18n';
import type { SVGProps } from 'react';

export const iconNames = [
  'noodles',
  'dumplings',
  'rice-bowls',
  'crispy-favorites',
  'frozen-packs',
  'takeout',
  'leaf',
  'vegan',
  'chili',
  'wheat',
  'soy',
  'sesame',
  'peanut',
  'milk',
  'egg',
  'fish',
  'shellfish',
  'clock',
  'arrow',
  'arrow-up-right',
  'arrow-up',
  'arrow-down',
  'asterisk',
  'sparkle',
  'chevron-left',
  'chevron-right',
  'search',
  'close',
  'menu',
  'star',
] as const;
export type IconName = (typeof iconNames)[number];
const paths: Record<IconName, React.ReactNode> = {
  noodles: (
    <>
      <g className="category-icon-bowl">
        <path d="M6 24h36c-2 12-8 17-18 17S8 36 6 24ZM15 44h18" />
      </g>
      <g className="category-icon-noodles">
        <path d="M18 24V9q0-4 3-4t3 4v15m5 0V9q0-4 3-4t3 4v8M12 18h28" />
      </g>
      <g className="category-icon-steam" opacity="0" strokeWidth="1.6">
        <path d="M9 20c-4-4 3-6 0-10M41 16c-4-4 3-6 0-10" />
      </g>
    </>
  ),
  dumplings: (
    <>
      <g className="category-icon-dumpling">
        <path d="M5 30C9 10 39 10 43 30c-5 12-33 12-38 0Z" />
        <path d="m8 26 5 3 2-9 6 7 3-10 4 10 6-7 1 9 5-3M5 30c10 7 28 7 38 0" />
      </g>
      <g className="category-icon-sparkles" opacity="0" strokeWidth="1.5">
        <path d="M6 13V7m-3 3h6M41 11V5m-3 3h6" />
      </g>
    </>
  ),
  'rice-bowls': (
    <>
      <g className="category-icon-rice-bowl">
        <path d="M7 25h34c-1 11-8 17-17 17S8 36 7 25ZM19 44h10" />
      </g>
      <g className="category-icon-rice">
        <path d="M11 25c0-16 26-16 26 0m-20-8 2 3m6-6 1 4m5 1-1 2" />
      </g>
      <path className="category-icon-rice-steam" d="M20 7V3m8 5 2-4" />
    </>
  ),
  'crispy-favorites': (
    <>
      <g className="category-icon-chicken">
        <path d="M13 12c7-8 25-3 26 7s-11 19-21 17S4 22 13 12Z" />
        <path d="m15 17 2-2m9 0 2 1m3 8-2 2m-11 2-2-1M11 34l-5 5m0 0c-5-2-5 5-1 5 1 4 7 2 5-1l5-6" />
      </g>
      <g className="category-icon-crumbs" opacity="0" strokeWidth="1.6">
        <path d="m5 12 2-2m34 24 2 1m-6 6 2-1" />
      </g>
    </>
  ),
  'frozen-packs': (
    <>
      <g className="category-icon-pack">
        <path d="M11 8h26v35H11zM11 13h26M17 4v4m14-4v4" />
        <path
          className="category-icon-snowflake"
          d="M24 20v16m-7-12 14 8m0-8-14 8m7-12-3 3m3-3 3 3m-10 1 1 4m-1-4 4-1m10 1-4-1m4 1-1 4m-6 8-3-3m3 3 3-3"
        />
      </g>
      <g className="category-icon-frost" opacity="0" strokeWidth="1.5">
        <path d="M4 23v-6m-3 3h6M43 18v-6m-3 3h6" />
      </g>
    </>
  ),
  takeout: (
    <>
      <g className="category-icon-takeout">
        <path
          className="category-icon-takeout-handle"
          d="M14 15V8c0-4 2-5 6-4l12 3c4 1 6 3 6 7v7"
        />
        <path d="m7 18 4 21 16 5 10-6 5-22M29 23l-2 21m2-21 9 15M14 31l10 2c-1 6-8 5-10-2Zm3-2 1-5m3 6 1-5" />
        <g className="category-icon-takeout-lid">
          <path d="m7 18 12-6 23 4-13 7ZM14 15l3-5 19 4 6 2" />
        </g>
      </g>
      <g className="category-icon-takeout-hearts" opacity="0" fill="currentColor" stroke="none">
        <path d="M5 12C-1 8 2 4 5 7c3-3 6 1 0 5ZM42 10c-6-4-3-8 0-5 3-3 6 1 0 5Z" />
      </g>
    </>
  ),
  leaf: (
    <>
      <path d="M11 34C2 14 22 7 40 7c1 22-9 36-24 30M10 41l22-25M19 31l-1-10m6 5 10-1" />
    </>
  ),
  vegan: (
    <>
      <path d="m9 10 11 28 11-28M30 37c-3-9 4-14 13-14 0 10-5 18-13 14Zm-4 5 12-13" />
    </>
  ),
  chili: (
    <>
      <path d="M36 11c-3 18-14 30-31 26 11-4 10-15 18-20 4-2 8-1 13-6Z" />
      <path d="M32 13c-3-6 2-10 7-8m-15 22 3-4" />
    </>
  ),
  wheat: (
    <>
      <path d="M24 44V7m0 22c-11 0-14-6-13-12 8 0 12 5 13 12Zm0 10c11 0 14-6 13-12-8 0-12 5-13 12Zm0-20c11 0 14-6 13-12-8 0-12 5-13 12Zm0-9c-6-2-7-7 0-12 7 5 6 10 0 12Z" />
    </>
  ),
  soy: (
    <>
      <path d="M10 7c32 2 35 24 23 34C15 43 4 28 10 7Z" />
      <circle cx="18" cy="17" r="4" />
      <circle cx="25" cy="27" r="4" />
      <circle cx="32" cy="36" r="3" />
    </>
  ),
  sesame: (
    <>
      <path d="M23 20c-14-1-15-14-10-15 7-1 12 8 10 15Zm9 3c0-12 11-17 13-12 3 6-4 13-13 12Zm-12 8c-10-9-22-4-18 2 4 6 14 3 18-2Zm7 1c-10 6-8 17-2 15 7-2 7-10 2-15Zm9 1c-1 12 8 17 11 11 3-6-4-11-11-11Z" />
    </>
  ),
  peanut: (
    <>
      <path d="M8 9c9-9 18 4 18 9 0 6 19 8 14 20-5 13-22 2-23-5-1-5-18-14-9-24Z" />
      <path d="m11 13 5 6m15 11 4 6M17 23l5 4" />
    </>
  ),
  milk: (
    <>
      <path d="m13 5 20 0 5 10v29H10V15Zm-3 10h28M14 5l4 10v29" />
    </>
  ),
  egg: (
    <>
      <path d="M24 4C15 4 5 24 7 34c3 16 31 16 34 0C43 24 33 4 24 4Z" />
      <circle cx="24" cy="30" r="9" />
    </>
  ),
  fish: (
    <>
      <path d="M4 24c12-18 25-12 31-4l9-7v22l-9-7C29 36 16 42 4 24Z" />
      <circle cx="14" cy="23" r="1" />
      <path d="m23 18 4 6-4 6" />
    </>
  ),
  shellfish: (
    <>
      <path d="M7 17c4-12 28-11 34 2 4 12-10 24-25 22l9-8c-18 0-23-10-18-16Z" />
      <path d="m17 12 1 13m9-13-3 14m13-8-9 12M8 17 1 10m8 11L1 20" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="19" />
      <path d="M24 12v13l8 5" />
    </>
  ),
  arrow: <path d="M8 24h31M28 12l12 12-12 12" />,
  'arrow-up-right': <path d="m11 37 26-26M11 11h26v26" />,
  'arrow-up': <path d="M24 40V8M12 20 24 8l12 12" />,
  'arrow-down': <path d="M24 8v32M12 28l12 12 12-12" />,
  asterisk: <path d="M24 5v38M5 24h38M10.5 10.5l27 27m0-27-27 27" />,
  sparkle: (
    <path
      d="M24 3c2.5 14 7 18.5 21 21-14 2.5-18.5 7-21 21C21.5 31 17 26.5 3 24c14-2.5 18.5-7 21-21Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  'chevron-left': <path d="m30 11-13 13 13 13" />,
  'chevron-right': <path d="m18 11 13 13-13 13" />,
  search: (
    <>
      <circle cx="21" cy="21" r="13" />
      <path d="m31 31 10 10" />
    </>
  ),
  close: <path d="m11 11 26 26m0-26L11 37" />,
  menu: <path d="M8 15h32M8 24h32M8 33h32" />,
  star: <path d="M24 5l5 12.1 13.1 1-10 8.5 3.1 12.8L24 32.5l-11.2 6.9 3.1-12.8-10-8.5 13.1-1Z" />,
};

export function BrandIcon({
  name,
  title,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName; title?: string }) {
  const { t } = useLocale();
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...props}
    >
      {title && <title>{t(title)}</title>}
      {paths[name]}
    </svg>
  );
}
