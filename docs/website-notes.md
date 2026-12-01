# Website notes

How each part of the [live website](https://rollinasiarestaurant.com) behaves, and where to change it.

[← Back to the README](../README.md)

**Jump to:** [Header](#header-and-navigation) · [Languages](#two-languages) · [Menu page](#menu-page) · [Catering page](#catering-page) · [Our story page](#our-story-page) · [Newsletter](#newsletter-and-the-opening-popup) · [Footer and buttons](#footer-and-buttons) · [Ordering](#ordering) · [Pictures](#pictures) · [How the site is built](#how-the-site-is-built) · [Link previews](#link-previews) · [Not confirmed yet](#not-confirmed-yet)

## Header and navigation

- **Links:** The Menu (home), Catering, Our Story and Follow Us. On desktop the links sit either side of the centred logo.
- **Follow Us** opens the [Instagram profile](https://www.instagram.com/rolling_asia_woburn/) in a new tab. It is in the header, the mobile menu and the footer.
- **Announcement row:** fades between brand lines, playful food lines and the hours message. It changes every 6.5 seconds with a 240 ms fade.
  - It stays still for visitors who ask for reduced motion.
  - It does not read every change aloud to screen readers.
  - It reads confirmed hours from [`src/data/business.ts`](../src/data/business.ts). Unknown hours say “coming soon”.
  - Code: [`RotatingAnnouncement.tsx`](../src/components/RotatingAnnouncement.tsx).
- **Our Story header:** the same layout on an oxblood ground, with cream lettering and the cream logo, to match the video.
- **Bottom action bar:** on Our Story and Catering, a bar appears when you scroll back up. It holds The menu, the phone number, directions and Instagram.
  - It hides on the way down and near the top of the page.
  - Four columns on desktop, a two-by-two grid on phones.
  - The menu page does not have it.
  - Code: [`ScrollActionBar.tsx`](../src/components/ScrollActionBar.tsx), styles in [`scroll-action-bar.css`](../src/styles/scroll-action-bar.css).

## Two languages

- **The switch:** plain text at the top right. It shows **简体中文** while reading English and **EN** while reading Chinese.
- **What switches:** everything a customer reads, on every page. Navigation, dish names, catering portions, the family story, forms, dialogs and screen-reader labels.
- **What stays:** brand names, artwork, email, phone, address, web addresses and USD prices.
- **Where the text lives:** [`src/i18n/zh-CN.json`](../src/i18n/zh-CN.json). Add every new customer-facing line there, next to its English source.
- **Memory:** the choice is remembered across pages, reloads and tabs. If the browser blocks storage, the switch still works for the current page.
- **Search:** the menu search accepts English and Chinese in either language.
- **No outside service:** nothing is translated live, and no key is needed.
- Switching does not reset the page, so searches, open dialogs and email drafts survive.

## Menu page

- **Dishes:** the 11 dishes on the restaurant’s menu, in [`src/data/menu.ts`](../src/data/menu.ts). “Shaanxi mixed noodles” is a working name, and the descriptions are draft copy.
- **Noodle ideas:** five extra noodle concepts live in `noodleConcepts`. They show only in the Storybook story labelled **With Noodle Concepts**, never on the live menu.
- **Heat marks:** one pepper wiggles, two tango, three do a conga, and extra hot adds a flame.
  - Hover or keyboard focus plays the gesture once. A click or tap replays it.
  - Each mark on the live menu is labelled **Heat idea**. The levels are suggestions, not confirmed recipes.
  - Change the motion in [`heat-motion.css`](../src/styles/heat-motion.css) and the messages in [`src/data/heat.ts`](../src/data/heat.ts).
- **Dumpling mascot:** a short happy-hug animation in the menu sidebar. Code: [`DumplingMascot.tsx`](../src/components/DumplingMascot.tsx).
- **Delivery badge:** a round cream seal with “Good Food. Good Mood.” and the scooter rider, on the delivery photo. Code: [`DeliveryBadge.tsx`](../src/components/DeliveryBadge.tsx).
- **Dietary guide:** a legend only. It does not filter dishes and is not a safety certificate. No health or “free from” claims are made.

## Catering page

- **Two designs** are built: `editorial` and `celebration`. Both hold the same content.
- **The menu:** 11 catering dishes with exact USD prices, portion labels and chili marks, copied from the restaurant’s catering menu.
  - Dishes: [`src/data/catering.ts`](../src/data/catering.ts).
  - Layout: [`CateringMenu.tsx`](../src/components/CateringMenu.tsx) and [`catering-menu.css`](../src/styles/catering-menu.css).
- **Notice:** catering needs at least three days’ notice.
- **Enquiries** go by email or phone. There is no form, booking system or checkout.
- **Not stated:** how many guests a tray feeds, and noodle tray prices. Nothing is guessed.
- **Photos:** four generated tray pictures in the brand’s cream and red.

## Our story page

- **Opening:** an oversized headline over a centred video, then the story of the food and the people behind it.
- **Video:** an 18-second silent loop, about 2 MB, cut from the family’s own film. It plays muted with a pause button.
  - Visitors who ask for reduced motion get a still picture, and the video loads only if they press Play.
  - Code: [`StoryVideoHero.tsx`](../src/components/StoryVideoHero.tsx). Details of the cut: [`assets/about-video.json`](../assets/about-video.json).
- **The story:** Joy’s cooking roots with her mother and grandmother, her change of career from tech, and her wish to bring people together through food. The family photo is their own, resized for the web.
- **Values cards:** illustrated cards that lift on hover. Code: [`StoryValues.tsx`](../src/components/StoryValues.tsx).
- **Rolling links:** two moving rows that link to the menu and to catering. One button pauses both. Code: [`StoryExplore.tsx`](../src/components/StoryExplore.tsx).
- **Family seal:** “From our family / To your table”, with the scooter mascot. Code: [`DeliveryMascot.tsx`](../src/components/DeliveryMascot.tsx).
- **Invitation:** “What are you waiting for?”, with a link to the menu and the phone number. Code: [`StoryInvitation.tsx`](../src/components/StoryInvitation.tsx).
- Styles: [`our-story.css`](../src/styles/our-story.css) and [`story-sections.css`](../src/styles/story-sections.css).

## Newsletter and the opening popup

- **The popup:** opens after 12 seconds on the page, once per visit. It shows the mascot, the opening message and the newsletter signup.
  - It waits while a visitor is typing or another dialog is open.
  - It closes with the close button, the Escape key, a click outside, or “Maybe later”.
  - Settings: [`src/data/opening.ts`](../src/data/opening.ts). Code: [`OpeningAnnouncement.tsx`](../src/components/OpeningAnnouncement.tsx).
- **Signing up:** both forms send to `POST /api/newsletter`.
  - The visitor ticks a box to opt in, then gets a confirmation email in English or Simplified Chinese.
  - Nobody is subscribed until they press the button on the confirmation page. The link lasts 48 hours.
  - If something fails, the form says so. It never pretends the signup worked.
  - Keys stay on the server and never reach the browser.
- **In Storybook** the forms are previews. They send and store nothing.
- Full setup: [newsletter setup](newsletter-setup.md). Code: [`api/`](../api) and [`server/newsletter.ts`](../server/newsletter.ts).

## Footer and buttons

- **Footer:** an oxblood newsletter band, then a cream “Good Food. Good Mood.” marquee in brand red. The marquee has a pause button and stays still for reduced motion. Styles: [`newsletter.css`](../src/styles/newsletter.css).
- **Buttons:** hard edges, and a fill that rises from the bottom in 240 ms on hover or keyboard focus. Styles: [`controls.css`](../src/styles/controls.css).
- **Fonts:** DM Serif Display, DM Sans and Anton, all bundled with the site.

## Ordering

This is a **display-only website**. DoorDash and Uber Eats will handle ordering and payment through outside links. Until those links are supplied, the buttons are visibly switched off. There is no cart, checkout or payment here.

## Pictures

- **Everything is saved in the repository.** Building the site does not download anything.
- **Five widths per photo:** `-tiny` (240 px), `-thumb` (400 px), `-small` (640 px), `-medium` (960 px) and the 1600 px original. Phones download a file close to the size they show.
  - After adding a photo, run `npm run assets:sizes`. A test fails if a width is missing.
- **New picture, new name.** Browsers keep pictures for 30 days ([`vercel.json`](../vercel.json)). To replace one, save it under a new name, such as `food-01-v2`, and point the page at the new name.
- **Mascot drawings** are real SVGs in [`public/illustrations/`](../public/illustrations), in one colour, `#C63B16`, with transparent backgrounds. Place one by name with [`BrandIllustration.tsx`](../src/components/BrandIllustration.tsx).
- **Food pictures are generated mockups**, not photos of the real dishes.
- Where each picture came from: [assets/README.md](../assets/README.md).

## How the site is built

- `npm run build` makes `dist/`. `npm run build-storybook` makes `storybook-static/`.
- **Pages are built ahead of time.** After the browser build, [`src/entry-server.tsx`](../src/entry-server.tsx) renders each page to HTML and [`scripts/prerender.mjs`](../scripts/prerender.mjs) writes it into the built files. Visitors and search engines get the content before any JavaScript runs.
- **Same on the server and in the browser.** Anything that depends on the visitor, such as the clock, “today” in Eastern Time, the saved language or the analytics choice, must use the same value on the server and in the first browser render. Use `useClientValue` in [`src/lib/client.ts`](../src/lib/client.ts), or read the value in an effect.
- **One title, one description, one web address per page.** The build fails if a page has more or fewer. Titles and descriptions live in [`src/data/pages.ts`](../src/data/pages.ts).
- **Restaurant details for Google** are built in [`src/data/structured-data.ts`](../src/data/structured-data.ts) from [`src/data/business.ts`](../src/data/business.ts).
- **Routes:** `/`, `/catering` and `/our-story`. `/home` and `/menu` show the menu and point to `/` as the main address.
- [`vercel.json`](../vercel.json) serves the pages and the two newsletter functions. A host that only serves files can show the pages, but the newsletter needs the functions.

## Link previews

- **The picture:** a 1200 × 633 “Good Food. Good Mood.” banner at [`public/images/social/`](../public/images/social).
- **How it works:** [`scripts/sharing-metadata.ts`](../scripts/sharing-metadata.ts) writes the preview details straight into each page’s HTML, so Facebook, Messages and other apps can read them without running JavaScript.
- Every page shares the banner and has its own title and description.
- Apps keep old previews for a while. A changed banner may take time to show.

## Not confirmed yet

Prices, exact ingredients, allergens, opening hours and the delivery links still need the restaurant’s word. Until then:

- The site shows “To be confirmed” for hours.
- No regular-menu prices are shown.
- The sample-hours story in Storybook is labelled as a sample and is not on the live site.
