# Rollin’ Asia — website & Storybook

A local React + TypeScript website and Storybook workshop, beginning with the menu. The visual system combines cream, the supplied orange-red logos, oxblood, expressive serif headings, rounded line icons, the noodle mascot, and the earlier branded takeout imagery.

## Run locally

Use Node 22.12+ (Node 24 LTS recommended; also verified with the installed Node 25.8). From this repository:

```sh
npm ci
npm run dev
```

Website: **http://127.0.0.1:5180/** (the menu is the homepage). In a second terminal:

```sh
npm run storybook
```

Storybook: **http://127.0.0.1:6006/?path=/story/pages-menu--desktop**.

Both servers bind only to your computer. The dev port is fixed so Storybook’s website shortcut remains reliable. If either port is already occupied, stop the previous instance before restarting it. Production is configured for Vercel; see [newsletter and deployment setup](docs/newsletter-setup.md) for the server variables and Squarespace DNS records. Storybook remains a local workshop. Use Vercel Dev for local API testing; the ordinary Vite dev server serves the frontend only.

## Pages and stories

- `/` and `/menu`: the full menu, organized into Noodles, Dumplings, Rice Bowls, Crispy Favorites, and Frozen Packs. Search, desktop quick access, mobile category scrolling/select, native image dialogs, and the dietary accordion work.
- `/catering`: the editorial catering concept. Storybook → Pages → Catering also includes a bolder celebration concept, with tablet and phone previews of both.
- `/home`: a compatibility alias for the menu homepage; the previous separate homepage has been replaced by Catering.
- `/our-story`: a large mission headline over a silent kitchen-video loop, followed by Joy’s cooking roots, career change, and family story with Marcus and Leo and their supplied photograph.
- Storybook contains page previews at desktop, tablet, 390px, and 320px; search/empty states; an optional five-noodle-concept menu; component examples; brand logos; SVG icons; the three original icon directions; mascot illustrations; and the local photography library.

The reference screenshots inform layout, proportions, sticky navigation, rules, and the footer. The code, icons, brand assets, and restaurant content are specific to Rollin’ Asia. Délice’s dishes, pricing, reservations, gift cards, and contact details are not included.

## Where to edit

| File                      | Purpose                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `src/data/menu.ts`        | Listed dishes, categories, descriptions, image selections, and separate noodle concepts                      |
| `src/data/navigation.ts`  | Page links and the confirmed Instagram profile                                                               |
| `src/styles/catering.css` | Editorial and celebration catering layouts, including responsive rules                                       |
| `src/data/business.ts`    | Confirmed contact details, partner URLs, and daily Eastern Time hours                                        |
| `src/components/`         | Reusable header, category strip, hero, menu cards, dietary guide, image dialog, delivery band, hours, footer |
| `src/pages/`              | Customer-facing page compositions                                                                            |
| `src/stories/`            | Storybook page, component, and brand-library stories                                                         |
| `src/styles/global.css`   | Named brand tokens, component styles, responsive rules, reduced-motion support                               |
| `.storybook/`             | Local Storybook configuration, theme, and viewport presets                                                   |
| `assets/sources.json`     | Provenance and source URLs for the generated food/brand imagery                                              |
| `public/images/`          | Committed optimized WebP assets, served locally                                                              |
| `public/brand/`           | Supplied original English/Chinese SVG logos and custom favicon                                               |

## Content status

Navigation is The Menu (homepage), Catering, Our Story, and Follow Us. On desktop, the two link groups sit inward on either side of the centered logo. Follow Us opens the supplied [Instagram profile](https://www.instagram.com/rolling_asia_woburn/) in a new tab from the header, mobile menu, and footer.

The global announcement row fades between brand messages, playful food lines, the November 3 opening date, and “Hours coming soon.” It selects a different message every 6.5 seconds, with a 240ms fade and no pause/play control. It stays still for reduced-motion preferences and `motion="off"`, and does not announce every change to screen readers. `RotatingAnnouncement.tsx` reads confirmed pickup/delivery hours from `src/data/business.ts` when available, using the current Eastern weekday; unknown hours remain clearly marked as coming soon. The opening message changes after the deadline.

The right-aligned plain-text language action shows **简体中文** while reading English and **EN** while reading Chinese. It switches all customer-facing pages between English and Simplified Chinese, including navigation, menu names/descriptions, catering portions, family story, forms, dialogs, feedback, countdown units, and accessibility labels. `src/i18n/zh-CN.json` holds the editable translation catalog; `useLocale()` subscribes components without remounting them, so searches, open dialogs, and email drafts survive a switch. The choice persists locally across pages/reloads and synchronizes across tabs when storage is available. The default is English; browser storage failure still permits switching for the current page. Menu searches accept both English and Chinese in either language. Brand names, source artwork, email/phone/address values, routes, and USD prices retain their original identity. `html.lang` and local system Chinese font stacks update with the selection; no external translation service or API key is required. Add new customer copy to the catalog alongside its English source.

Our Story uses the same announcement alignment, header spacing, and responsive navigation layout as Menu and Catering. Its oxblood header and mobile navigation dialog use cream lettering, rules, and a cream variant of the supplied logo to match the video hero.

The opening countdown lives in a timed newsletter modal; there is no full-opening strip above the header. `OpeningAnnouncement.tsx` waits 12 visible seconds, then shows a centered cream/red card with the supplied `mascot-takeout.svg`, opening copy, four countdown tiles, and the square `NewsletterSignup`. It defers while a visitor is typing or another dialog is open. A session-storage flag keeps it to one showing per tab visit, including page navigation and reloads, with an in-memory fallback when storage is unavailable. Close, Escape, backdrop, and “Maybe later” dismiss it. Focus starts on Close to avoid opening a phone keyboard automatically, and returns to the previously focused element on dismissal. The background is inert through the native modal and body scrolling is locked. Countdown work runs only while open, does not announce every tick, catches up with the clock, and changes to a welcome after the deadline. `src/data/opening.ts` owns the delay, session key, and November 3, 2026 target (start of that date in Eastern Time; no restaurant opening hour is implied). Signup remains an explicit design preview until a newsletter provider is connected. Storybook → Components → Opening popup opens immediately for visual review without marking a visit; Delayed exercises the live timing. The regular message/language row stays in the header.

Our Story and both Catering concepts share `ScrollActionBar.tsx`: a fixed bottom bar appears after scrolling upward beyond the header, with The menu, the confirmed telephone number, Google Maps directions to 486 Main St, and Instagram. It hides on downward scroll and near the top, ignores tiny direction changes, and retains focused links during keyboard use. Hidden links are inert and excluded from the accessibility tree. Buttons fill upward in #C63B16 on hover or keyboard focus; reduced motion and `motion="off"` remove transitions. The four columns become a two-by-two grid on phones, with safe-area spacing. Styles are in `src/styles/scroll-action-bar.css`; existing Our Story and Catering page stories show the behavior. The menu page does not mount the bar.

Catering has two responsive design directions inspired by the group-meal and offsite-gathering structure of the [Momofuku events reference](https://www.momofuku.com/restaurants/noodle-bar-east-village/events). Both include the restaurant-supplied 11-dish catering menu, exact USD prices and portion labels, chili markers, email/phone inquiries, and the required three-day notice. Shaanxi mixed noodles and Zha jiang mian are featured for catering inquiries, with sizes and prices to be confirmed. No guest yields are inferred. Pickup/delivery arrangements are confirmed by inquiry; there is no form, booking backend, or checkout. Four new illustrative catering tray images follow the existing cream and #C63B16 branding.

Edit catering dishes in `src/data/catering.ts`, the reusable menu in `src/components/CateringMenu.tsx`, and its responsive styling in `src/styles/catering-menu.css`. Storybook → Components → Catering menu isolates the menu at desktop, tablet, mobile, and 320px widths; Pages → Catering shows it in both full-page concepts.

Catering’s category and favorite links use the same icon motion rules as the main menu. Occasion icons also play on keyboard focus or tap via `AnimatedBrandIcon`. Catering spice indicators reuse `HeatIndicator`, preserving the supplied one- and three-chili assignments. Motion is brief and honors system reduced motion; both catering story groups include a still preview.

The 11 listed dishes reflect the supplied menu, including the confirmed chicken katsu and frozen dumpling packs. Shaanxi mixed noodles remains a working name; descriptions are draft copy rather than verified recipes.

The five additional noodle ideas live in `noodleConcepts` and appear only in the clearly labeled **With Noodle Concepts** story. They are excluded from the default website menu.

Menu heat indicators use the supplied rounded SVGs in `#C63B16`: one pepper wiggles, two tango, three do a conga, and extra hot adds dancing peppers and a flame flicker. Hover and keyboard focus play one brief gesture; clicking or tapping replays it. Reaction bubbles also work without motion, and Escape dismisses them. System reduced motion disables the animations automatically. Storybook → Components → Chili animations includes all four levels, an adjustable playground, menu-specific reactions, mobile, and a still preview.

`heatIdea` entries in `src/data/menu.ts` are explicitly labeled **Heat idea** on the menu, with a confirmation note. The Shaanxi, Zha jiang mian, and fried chicken levels are visual suggestions, not confirmed recipes or spice customization options. Extra hot is available in the guide and the opt-in chili-oil noodle concept. Edit gestures in `src/styles/heat-motion.css` and default messages in `src/data/heat.ts`. The supplied original SVG files are preserved outside the repo; `assets/heat-icons.json` records the website copies and animation groups.

Food images are illustrative generated mockups, not photographs of final restaurant dishes. The supplied photograph of Joy, Marcus, and Leo sharing a meal at home is proportionally resized and encoded for the web, with source metadata removed. The story uses their confirmed relationships, Joy’s cooking roots with her mother and grandmother, her career change from tech, and her wish to bring friends and community together through food. The earlier Joy-and-son image is retained as an unused asset. The original image sheets remain in Storybook for review; production icons are scalable SVGs drawn to follow the approved rounded line style. See `assets/README.md`.

The Our Story opening adapts the oversized headline and centered video treatment of [Square’s about page](https://squareup.com/us/en/about), with the origin-to-people content progression of [Momofuku’s about page](https://www.momofuku.com/pages/about). All brand copy remains specific to Rollin’ Asia. `StoryVideoHero.tsx` uses an 18-second silent H.264 loop (about 2 MB) made from the supplied `video-about.mp4`. The original film is preserved outside the repository. The loop and poster are committed local assets; `assets/about-video.json` records the selections and encoding details. The video plays inline and muted with a pause control. Reduced-motion visitors receive the poster without requesting the MP4 until they explicitly choose Play. Storybook includes a Reduced Motion preview. Story layout lives in `src/styles/our-story.css`.

The story’s closing sections adapt the illustrated values cards and rolling links from [Délice’s restaurant page](https://delice.ca/en/restaurant/) into Rollin’ Asia’s own copy and artwork. `StoryValues.tsx` uses the existing category icons and waving mascot in a staggered desktop grid, two columns on tablet, and one column on phones. `StoryExplore.tsx` provides one accessible link each to the menu and catering, with repeating serif titles, circular food photos, mascots, and plate seals. The rows move in opposite directions, pause together with one button, pause individually on hover or keyboard focus, and stay still for reduced motion or `motion="off"`. Repeated content is decorative and does not add duplicate links or image announcements. Styling is in `src/styles/story-sections.css`; Storybook → Components → Story sections includes responsive and still previews. The 9:16 hero, confirmed family story, and family photograph remain in place.

The values cards lift diagonally on fine-pointer hover, revealing a hard warm-peach offset shadow. Keyboard focus on a control inside a card gives the same treatment. System reduced motion and `motion="off"` keep the shadow feedback while disabling the lift and transition. The “A little Joy” card uses the reusable `takeout` SVG icon in the brand color, with a noodle-bowl mark. Hovering the card gives the box a short bounce, lid pop, handle swing, and floating hearts. Its icon button also supports keyboard focus and click/tap replay through `AnimatedBrandIcon`. System reduced motion and the still preview disable the movement. Choreography lives alongside the other food icons in `src/styles/category-motion.css`.

The “From our family / To your table” seal includes the animated delivery mascot on desktop, tablet, and phones. `DeliveryMascot.tsx` reuses named groups from `mascot-delivery.svg`: the scooter takes a short bouncy ride, its wheel details roll, and the two original speed lines trail behind. Hover/focus plays once, and click/tap replays; reduced motion and `motion="off"` keep it still. The SVG itself embeds hover/focus CSS for direct viewing. A transparent standalone copy is saved to `brand-illustrations/svg/mascot-delivery.svg` beside the original PNG’s folder. `scripts/delivery-motion.mjs` preserves the animation during future vector exports. Storybook → Brand → Delivery mascot motion provides desktop, mobile, 320px, and still previews; the Asset library’s delivery mascot is interactive too.

The menu’s delivery photo uses `DeliveryBadge.tsx` in place of the old text stamp: a cream circular seal, double #C63B16 ring, curved “Good Food. Good Mood.” lettering, and the same animated scooter rider. The full badge is a hover/focus/tap target for the existing ride animation. Brand → Delivery badge includes the seal alone, a still preview, and its placement on the delivery photo at desktop and phone widths.

`StoryInvitation.tsx` sits after the catering marquee and before newsletter signup on Our Story. It pairs “What are you waiting for?” with a short invitation, a link to the menu homepage, and the confirmed restaurant phone number as a telephone link. The cream/red two-column layout stacks on smaller screens. Components → Story sections → Invitation isolates the section, and With newsletter and footer shows its placement in context.

Prices, precise ingredients, allergen assignments, contact details, actual hours, and delivery listing URLs need confirmation. The dietary guide is a legend, not a dish filter or a safety certification. No health or “free from” claims are made. The sample-hours story is labeled and separate from the website, which displays “To be confirmed.” Hours use US AM/PM formatting in the sample and `America/New_York` for the current weekday, respecting Eastern daylight saving time.

This is a **display-only website**. DoorDash and Uber Eats will handle ordering/payment through external links. Until listing URLs are supplied, those buttons are visibly inactive; there is no cart, checkout, payment integration, or internal ordering flow.

The shared footer begins with an oxblood newsletter signup band and a cream “Good Food. Good Mood.” marquee in brand red, placing both directly after the delivery section on the menu page. The catering marquee uses the same #C63B16 brand red with cream lettering and seals. The condensed display font is locally bundled Anton; DM Sans and DM Serif Display remain the site’s main typography. The marquee loops seamlessly, has a pause/resume control, exposes its tagline only once to assistive technology, and stays still for reduced motion. Styling lives in `src/styles/newsletter.css`. Storybook → Components → Newsletter & marquee includes desktop, tablet, 390px, 320px, still motion, and delivery-to-footer previews. Components → Story sections → With newsletter and footer shows the full menu/catering-to-footer color sequence.

Buttons and CTA links use hard edges and the shared upward fill in `src/styles/controls.css`, matching the fixed action bar. The newsletter field, input, and submit button are square in both the footer and opening modal. Hover and keyboard focus fill text/icon controls from bottom to top in 240ms; cream labels stay readable on the red surface. Controls already on brand red use oxblood for contrast. Reduced-motion preferences and existing still-motion contexts apply the fill instantly. Disabled controls do not animate. Food-image buttons use a square, filling arrow marker; mascot artwork retains its existing illustration gestures and square focus boundaries. The header language action stays plain text, with no hover fill or underline and a visible keyboard-focus outline. The shared control layer follows responsive component styles to keep these rules consistent on every page.

The website connects both newsletter forms to `POST /api/newsletter` through an app-level provider. Visitors explicitly opt in and receive a branded English or Simplified Chinese confirmation email through Resend. New contacts remain pending and globally unsubscribed until they press the confirmation page’s button; email scanners opening the link cannot activate a subscription. Confirmation links expire after 48 hours. Contact properties retain language, source, request timestamps, and confirmation status; confirmed subscribers join **Rollin’ Asia Newsletter** in Resend. Existing confirmed subscriptions and global unsubscribes are preserved, and replaying a used link cannot reverse an unsubscribe. Persistent per-email throttling and Resend email idempotency limit repeat confirmation messages. Credentials stay in server environment variables and never enter the frontend bundle. Missing configuration or provider errors report failure rather than claiming signup succeeded. The API is implemented in `api/` and `server/newsletter.ts`; [setup notes](docs/newsletter-setup.md) list the remaining deployment credentials and DNS configuration.

Isolated Storybook forms remain a clearly labeled **design preview**, unless supplied a simulated `NewsletterSubscribe` callback. They send and store nothing. The live app supplies the connection through `NewsletterConnection`; individual components retain their callback override for previews and tests.

## Checks

```sh
npm run typecheck
npm test
npm run build
npm run build-storybook
npm run format:check
```

Tests cover the menu homepage and compatibility routes, catering concepts, retained family story, Instagram navigation, actual menu/concept separation, search/reset, image preview, proposed heat labeling and accessible reactions, keyboard activation independent of image dialogs, mobile-navigation interaction, pending/external partner links, Eastern weekday/hour navigation, and video playback, pause/resume, reduced-motion loading, and media failure. Storybook includes the accessibility addon. Responsive browser checks cover the menu and shared components; an automated accessibility scan complements manual review and does not certify the entire site.

## Images

All required images are committed. Normal development and builds do not contact the original image CDN. To regenerate the optimized generated assets from the recorded URLs, run `npm run assets:prepare`; existing assets are retained. The original logos and family portrait are already local assets and do not need that command.

Each photo ships at five widths: `-tiny` (240px), `-thumb` (400px), `-small` (640px), `-medium` (960px), and the 1600px original, so phones and thumbnails download a file close to their displayed size. After adding a photo, run `npm run assets:sizes` to create the missing widths; a test fails if any photo lacks one. To rebuild one width for every photo, name it: `npm run assets:sizes -- medium`.

Photos, illustrations, icons, and brand files are cached by browsers for 30 days (`vercel.json`). **When replacing an image, give it a new file name** (for example `food-01-v2`) and update the reference, or returning visitors may keep seeing the old one for up to a month.

Standalone mascot artwork uses real transparent SVGs in `public/illustrations/`, with a single `#C63B16` fill. Use the typed `BrandIllustration` component to place an illustration by name. Storybook’s Brand → Asset library → Mascot shows all 11 on a transparency checkerboard, with additional cream and sage background stories and SVG download links. These SVGs contain paths, not embedded raster images.

The dumpling mascot has a brief happy-hug animation: a bounce and squeeze, a pulsing heart, drifting steam, and two floating hearts. `DumplingMascot.tsx` provides hover, keyboard-focus, and tap replay, plus the “Sorry, these dumplings are taken” reaction. It replaces the static mascot in the menu sidebar, catering inquiry, and asset library. System reduced motion and the `motion="off"` preview keep it still. The standalone `mascot-dumplings.svg` also animates when opened directly and hovered or focused. Storybook → Brand → Dumpling mascot motion isolates desktop, mobile, 320px, and reduced-motion previews. The original trace’s contours and transparent cutouts are retained. `scripts/dumpling-motion.mjs` adds the named groups and standalone CSS during future vector exports.

To retrace the supplied PNGs, run `npm run assets:vectorize` (defaults to the sibling `brand-illustrations` directory), or pass another folder: `npm run assets:vectorize -- "/path/to/illustrations"`. The command preserves the PNGs, writes the website SVGs and source/validation manifest, and exports matching standalone copies to the input directory’s `svg/` folder. The original noodle mascot is traced from its retained local source as well. Normal builds only use the committed SVGs and do not require the source PNG directory or tracing tool.

## Build output

`npm run build` produces `dist/`; `npm run build-storybook` produces `storybook-static/`. The website build includes an HTML entry for `/catering`, `/home`, `/menu`, and `/our-story`, in addition to the homepage. `vercel.json` serves those route files and the two Node.js API functions. A static-only host can serve the pages, but newsletter capture requires the server functions.

Pages are pre-rendered: after the browser build, `src/entry-server.tsx` renders each page to HTML and `scripts/prerender.mjs` writes it into the built files, so visitors and search engines get the content before JavaScript runs. React then hydrates that HTML. Anything that depends on the visitor — the clock, Eastern-time “today,” stored language or analytics choice — must use the same value on the server and the first browser render; use `useClientValue` in `src/lib/client.ts` or read it in an effect. Page titles and descriptions live in `src/data/pages.ts`; the Restaurant structured data for Google is built from `src/data/business.ts` in `src/data/structured-data.ts`.

The approved “Good Food. Good Mood.” banner is the shared 1200 × 633 JPEG at `public/images/social/rollinasia-good-food-good-mood-v1.jpg`. `scripts/sharing-metadata.ts` adds Open Graph and large-image card metadata directly to the initial HTML for Facebook, Messages, and other link-preview readers. Every page uses the same banner, with its own title, description, and canonical URL on the confirmed public domain `https://rollinasiarestaurant.com`. `/home` and `/menu` point to the menu homepage as their canonical URL. The development server also returns the appropriate metadata by route. Nothing depends on JavaScript executing in a crawler. Keep the image publicly accessible on the deployed domain; localhost and Storybook workshop links cannot provide public sharing previews. Existing third-party previews may remain cached until refreshed. The banner was generated with Higgsfield, then center-cropped to the approved size; other design concepts remain outside the repository in the sibling `sharing-banners` folder.
