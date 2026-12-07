import type { Decorator } from '@storybook/react-vite';
import { useEffect, type PropsWithChildren } from 'react';

const pageStories: Record<string, string> = {
  '/': 'website-menu--desktop',
  '/home': 'website-menu--desktop',
  '/menu': 'website-menu--desktop',
  '/catering': 'website-catering--editorial',
  '/our-story': 'website-our-story--desktop',
};

function PreviewNavigation({ storyId, children }: PropsWithChildren<{ storyId: string }>) {
  useEffect(() => {
    const section = new URLSearchParams(window.parent.location.search).get('section');
    if (section && storyId.startsWith('website-menu--')) {
      document.getElementById(section)?.scrollIntoView({ block: 'start' });
    }
  }, [storyId]);

  return (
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
        const samePage = storyId.split('--')[0] === story.split('--')[0];
        const destination = samePage && url.hash && document.getElementById(url.hash.slice(1));
        if (destination) destination.scrollIntoView({ behavior: 'smooth' });
        else {
          const next = new URL('/', window.location.origin);
          next.searchParams.set('path', `/story/${story}`);
          if (url.hash) next.searchParams.set('section', url.hash.slice(1));
          window.parent.location.assign(next.href);
        }
      }}
    >
      {children}
    </div>
  );
}

// Keep page navigation and menu-section links inside the workshop.
export const withPreviewNavigation: Decorator = (Story, context) => (
  <PreviewNavigation storyId={context.id}>
    <Story />
  </PreviewNavigation>
);
