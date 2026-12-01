# Rollin’ Asia — website and brand kitchen

The website for Rollin’ Asia, Joy’s Chinese comfort food restaurant at 486 Main Street in Woburn, MA, together with everything the brand is made of: logos, mascot, photography, packaging mockups and in-store menu boards.

This page is a directory. It says what is in the repository and where to find it. The detail lives in Storybook.

|                                   |                                                                |
| --------------------------------- | -------------------------------------------------------------- |
| **Live website**                  | https://rollinasiarestaurant.com                               |
| **Storybook (the brand kitchen)** | `npm run storybook`, then http://127.0.0.1:6006                |
| **Stack**                         | React 19 · Vite · TypeScript · Storybook 10 · hosted on Vercel |

## Directory

### The brand

| What                                                                             | Where                            | In Storybook           |
| -------------------------------------------------------------------------------- | -------------------------------- | ---------------------- |
| Logos (English, cream, Chinese, favicon)                                         | `public/brand/`                  | Brand → Logo           |
| Mascot illustrations, 11 SVGs                                                    | `public/illustrations/`          | Brand → Mascot         |
| Every gathered image: mascot scenes, food, campaign, packaging, menus, marketing | `brand-library/`                 | Start here → Directory |
| Rounded icon set, 36 SVGs                                                        | `brand-library/icons/`           | Brand → Icons          |
| Colour, type, shape and motion rules                                             | `src/styles/global.css`          | Foundations            |
| How the brand sounds                                                             | `src/docs/foundations/Voice.mdx` | Foundations → Voice    |

`brand-library/manifest.json` lists every image with its title, note and size. Each image is saved as `<name>.webp` (long edge up to 2000 px) and `<name>-thumb.webp` (640 px).

| Collection                           | Folder                               | Items |
| ------------------------------------ | ------------------------------------ | ----- |
| Mascot scenes                        | `brand-library/mascot-scenes/`       | 10    |
| Icon directions                      | `brand-library/icon-directions/`     | 3     |
| Rounded icon set                     | `brand-library/icons/`               | 36    |
| Menu food photography                | `brand-library/food/`                | 16    |
| Made for good company (campaign)     | `brand-library/campaign/`            | 20    |
| Brand scenes                         | `brand-library/brand-scenes/`        | 4     |
| Takeaway packaging, with food        | `brand-library/packaging/`           | 8     |
| Packaging system, empty containers   | `brand-library/packaging-system/`    | 10    |
| TV menu boards                       | `brand-library/tv-menu-boards/`      | 5     |
| TV menu boards on the wall           | `brand-library/tv-in-place/`         | 2     |
| TV menu concepts, livelier           | `brand-library/tv-menu-concepts/`    | 5     |
| Tall screen storyboards, on the wall | `brand-library/tall-screen-on-wall/` | 20    |
| Tall screen storyboards, the frames  | `brand-library/tall-screen-frames/`  | 20    |
| Fold-out printed menu                | `brand-library/printed-menu/`        | 6     |
| Google review print pieces           | `brand-library/review-cards/`        | 5     |
| Link-sharing banners                 | `brand-library/sharing-banners/`     | 3     |
| Instagram · Good mood                | `brand-library/instagram/`           | 5     |
| Google Business Profile              | `brand-library/google-profile/`      | 6     |
| Early website directions             | `brand-library/website-directions/`  | 8     |

Almost every food and packaging image is a generated mockup, not a photograph of the real dish or container. Storybook marks each one.

### Menus and signage

| What                                                   | Where                                | In Storybook                              |
| ------------------------------------------------------ | ------------------------------------ | ----------------------------------------- |
| The dish list (one source for the website and the TVs) | `src/data/menu.ts`                   | Menus & signage → Overview                |
| TV menu boards, drawn in code                          | `src/signage/`                       | Menus & signage → TV menu boards          |
| TV screens as 1920 × 1080 pictures                     | `tv-menu-boards/`                    | Menus & signage → TV menu boards          |
| Five livelier two-screen concepts (generated)          | `brand-library/tv-menu-concepts/`    | Menus & signage → TV menu concepts        |
| Storyboards for the upright screen (generated)         | `brand-library/tall-screen-on-wall/` | Menus & signage → Tall screen storyboards |
| The moving sign: scenes, transitions, what-if cases    | `prototypes/tv-signage/`             | Menus & signage → TV signage prototype    |
| Fold-out printed menu concepts                         | `brand-library/printed-menu/`        | Menus & signage → Printed menu            |
| Catering dishes, portions and prices                   | `src/data/catering.ts`               | Components → Catering menu                |

### The website

| What                                                | Where                         | In Storybook                      |
| --------------------------------------------------- | ----------------------------- | --------------------------------- |
| Pages: menu (home), catering, our story             | `src/pages/`                  | Pages                             |
| Components                                          | `src/components/`             | Components                        |
| Address, phone, review link, hours                  | `src/data/business.ts`        |                                   |
| Page titles and descriptions for search and sharing | `src/data/pages.ts`           |                                   |
| Restaurant details for Google (structured data)     | `src/data/structured-data.ts` |                                   |
| English and Simplified Chinese text                 | `src/i18n/`                   |                                   |
| Styles                                              | `src/styles/`                 | Foundations                       |
| Photos the live site uses, five widths each         | `public/images/`              | Brand → Asset library             |
| Newsletter signup (Resend)                          | `api/`, `server/`             | Components → Newsletter & marquee |
| Tests                                               | `src/test/`                   |                                   |

### Written guides

| Guide                              | File                                                         |
| ---------------------------------- | ------------------------------------------------------------ |
| How the pages are built and behave | [docs/website-notes.md](docs/website-notes.md)               |
| Newsletter and deployment setup    | [docs/newsletter-setup.md](docs/newsletter-setup.md)         |
| Google Analytics setup             | [docs/analytics-setup.md](docs/analytics-setup.md)           |
| Search Console setup               | [docs/search-console-setup.md](docs/search-console-setup.md) |
| Storybook’s written pages          | `src/docs/` (one MDX file per page)                          |

## Storybook folders

Storybook opens on _Start here → Overview_. Nine folders, in this order:

| Folder          | Contents                                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Start here      | Overview, Directory (where every file lives), Status board (what is done and what is waiting)                                         |
| Foundations     | Colour with contrast figures, typography, shape and motion, voice                                                                     |
| Brand           | Logo, mascot, icons, photography, the record of each exploration round, and the live asset stories                                    |
| Menus & signage | TV menu boards for two or three screens, five livelier concepts, the moving signage prototype, and the printed fold-out menu concepts |
| Packaging       | Takeaway containers and the Google review cards that go in the bag                                                                    |
| Marketing       | Link banners, Instagram posts, Google Business Profile pictures                                                                       |
| Components      | The website’s building blocks                                                                                                         |
| Pages           | Menu, catering and our story at desktop, tablet and phone sizes                                                                       |
| Concepts        | Ideas that are built and switched off, such as the Google review prompts                                                              |

The written pages share one set of building blocks in `src/docs/components/Doc.tsx`.

## Run it

Requires Node 22.12 or newer.

```sh
npm ci
npm run dev              # website at http://127.0.0.1:5180
npm run storybook        # Storybook at http://127.0.0.1:6006
```

## Commands

| Command                                  | What it does                                                                                                                              |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                            | The website, with live reload                                                                                                             |
| `npm run storybook`                      | Storybook                                                                                                                                 |
| `npm run build`                          | Type-check, build the website into `dist/`, and pre-render each page’s HTML                                                               |
| `npm run build-storybook`                | A static Storybook in `storybook-static/`                                                                                                 |
| `npm test`                               | The test suite                                                                                                                            |
| `npm run typecheck`                      | TypeScript only                                                                                                                           |
| `npm run format` / `format:check`        | Prettier                                                                                                                                  |
| `npm run library:build`                  | Rebuild `brand-library/` from the studio folders (add `-- --force` to redo every image)                                                   |
| `npm run tv:export`                      | Save each TV menu screen as a 1920 × 1080 PNG in `tv-menu-boards/` (Storybook must be running; add `-- --prices` to draw the price slots) |
| `node scripts/place-portrait-frames.mjs` | Place tall-screen artwork on the photo of the upright TV in the shop (reads the studio folder `portrait-screen/`)                         |
| `npm run assets:sizes`                   | Make the missing widths for photos in `public/images/`                                                                                    |
| `npm run assets:prepare`                 | Re-download the website’s generated photos from their recorded sources                                                                    |
| `npm run assets:vectorize`               | Re-trace the mascot illustrations into SVG                                                                                                |

`library:build` reads working folders that sit beside this repository on the studio computer, so it only runs there. Its output is committed.

## Deploys

| What      | Where                                     | How                                                                    |
| --------- | ----------------------------------------- | ---------------------------------------------------------------------- |
| Website   | https://rollinasiarestaurant.com (Vercel) | Every merge to `main` deploys. Every pull request gets a preview link. |
| Storybook | Local only                                | `npm run storybook`. Not hosted yet.                                   |

`brand-library/`, `tv-menu-boards/` and `prototypes/` are not part of the website build, so they never ship to the live site.

The TV signage prototype is one web page with its own copies of the fonts, photos and mascot. Open `prototypes/tv-signage/index.html` in a browser; it needs no server and no internet. Its offers, hours and prices are samples.

## Rules worth knowing

- **This repository is public.** Keep contracts, supplier quotes, private contact details and unapproved photos out of it.
- **New image, new name.** Browsers keep images for 30 days. When replacing one, save it under a new file name and update the reference.
- **One dish list.** The website and the TV menu boards both read `src/data/menu.ts`. After changing it, run `npm run tv:export` and reload the TVs.
- **Pre-rendered pages.** Anything that depends on the visitor (the clock, the saved language, the analytics choice) must render the same on the server and in the first browser render. See [docs/website-notes.md](docs/website-notes.md).
- **Two languages.** Every customer-facing line needs a Simplified Chinese entry in `src/i18n/zh-CN.json`.
- **No unconfirmed claims.** No prices, hours, dietary or allergen claims until the restaurant confirms them.

## Still to confirm with the restaurant

- Opening hours, pickup instructions and regular-menu prices.
- The final name and recipe for “Shaanxi mixed noodles”, and which dishes are spicy.
- DoorDash and Uber Eats links.
- Real food photographs to replace the generated ones.
- Two TV screens or three, which TV menu concept to build, and the container sizes from the packaging supplier.
- Whether there will be a happy hour or a lunch deal, for the TV signage.
- A fluent reader’s check of the Simplified Chinese text.
