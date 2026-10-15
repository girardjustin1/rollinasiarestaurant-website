import type { Decorator } from '@storybook/react-vite';

const pageStories: Record<string, string> = {
  '/home': 'pages-home--desktop',
  '/menu': 'pages-menu--desktop',
  '/our-story': 'pages-our-story--desktop',
};

// Keep page navigation inside the workshop; the production app uses ordinary URLs.
export const withPreviewNavigation: Decorator = (Story) => (
  <div
    onClick={(event) => {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target === '_blank') return;
      const url = new URL(anchor.href);
      const story = pageStories[url.pathname];
      if (url.origin !== window.location.origin || !story) return;
      event.preventDefault();
      const destination = url.hash && document.getElementById(url.hash.slice(1));
      if (destination) destination.scrollIntoView({ behavior: 'smooth' });
      else window.parent.location.assign(`/?path=/story/${story}`);
    }}
  >
    <Story />
  </div>
);
