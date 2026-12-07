# Directory: where everything lives

Every folder, file and command in the Rollin’ Asia repository, with a link and a few words on each.

[← Back to the README](../README.md) · [Live website](https://rollinasiarestaurant.com) · [Live Storybook](https://rollinasia-storybook.vercel.app)

## Jump to what you need

| I want to…                         | Go here                                                                                                                                                    |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **See the live site**              | [Menu](https://rollinasiarestaurant.com) · [Catering](https://rollinasiarestaurant.com/catering) · [Our story](https://rollinasiarestaurant.com/our-story) |
| **Open the brand kitchen**         | [The live Storybook](https://rollinasia-storybook.vercel.app), or [run it in three steps](#run-it-in-three-steps)                                          |
| **Grab a logo**                    | [`public/brand/`](../public/brand)                                                                                                                         |
| **Grab the mascot**                | [`public/illustrations/`](../public/illustrations)                                                                                                         |
| **Find any picture**               | [`brand-library/`](../brand-library), listed [below](#the-brand-library)                                                                                   |
| **Change a dish**                  | [`src/data/menu.ts`](../src/data/menu.ts)                                                                                                                  |
| **Change the address or phone**    | [`src/data/business.ts`](../src/data/business.ts)                                                                                                          |
| **Change catering dishes, prices** | [`src/data/catering.ts`](../src/data/catering.ts)                                                                                                          |
| **See the TV menus**               | [Menus and signage](#menus-and-signage)                                                                                                                    |
| **Play the moving TV sign**        | Open [`prototypes/tv-signage/index.html`](../prototypes/tv-signage/index.html) in a browser                                                                |
| **See what is waiting on Joy**     | [Still to confirm](#still-to-confirm-with-the-restaurant)                                                                                                  |
| **Publish a change**               | [How changes go live](#how-changes-go-live)                                                                                                                |

## Run it in three steps

You need [Node](https://nodejs.org) 22.12 or newer.

```sh
npm ci                # 1. install, once
npm run storybook     # 2. the brand kitchen → http://127.0.0.1:6006
npm run dev           # 3. the website       → http://127.0.0.1:5180
```

- **Storybook** is the brand kitchen. It opens on _Start here → Overview_.
- **The website** reloads by itself when you save a file.
- A hosted copy of Storybook is at [rollinasia-storybook.vercel.app](https://rollinasia-storybook.vercel.app).

## What is in this repository

| Folder                                    | What it is                                                 |
| ----------------------------------------- | ---------------------------------------------------------- |
| [`src/`](../src)                          | The website and the Storybook pages                        |
| [`public/`](../public)                    | Files the live site serves: logos, mascot, photos, icons   |
| [`brand-library/`](../brand-library)      | Every brand picture, gathered in one place. Storybook only |
| [`prototypes/`](../prototypes)            | The moving TV sign prototype                               |
| [`tv-menu-boards/`](../tv-menu-boards)    | The TV menu screens as pictures, ready for a TV            |
| [`docs/`](../docs)                        | Short written guides                                       |
| [`assets/`](../assets)                    | Records of where each picture came from                    |
| [`scripts/`](../scripts)                  | Helper commands                                            |
| [`api/`](../api) · [`server/`](../server) | The newsletter signup                                      |

## The brand

| What                   | Where                                                                | Quick context                                   |
| ---------------------- | -------------------------------------------------------------------- | ----------------------------------------------- |
| Logos                  | [`public/brand/`](../public/brand)                                   | English, cream, Chinese and the favicon, as SVG |
| Mascot, 11 drawings    | [`public/illustrations/`](../public/illustrations)                   | One color, transparent, SVG                     |
| Icons, 36              | [`brand-library/icons/`](../brand-library/icons)                     | Rounded line icons, SVG                         |
| Color                  | [Color page](../src/docs/foundations/Color.mdx)                      | Red, cream, oxblood, with contrast figures      |
| Type                   | [Typography page](../src/docs/foundations/Typography.mdx)            | DM Serif Display, DM Sans, Anton                |
| Shape and motion       | [Shape and motion page](../src/docs/foundations/ShapeMotion.mdx)     | Hard edges, short animations                    |
| How the brand sounds   | [Voice page](../src/docs/foundations/Voice.mdx)                      | Warm, playful, plain                            |
| Photography            | [Photography page](../src/docs/brand/Photography.mdx)                | Food, campaign and brand scenes                 |
| Packaging              | [Takeout packaging page](../src/docs/packaging/TakeoutPackaging.mdx) | Bowls, boxes, trays, bags                       |
| How the look was found | [Brand exploration page](../src/docs/brand/BrandExploration.mdx)     | Each round of exploration, in order             |

The colors and type rules themselves are in [`src/styles/global.css`](../src/styles/global.css).

## Menus and signage

| What                      | Where                                                                         | Quick context                                             |
| ------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------- |
| The dish list             | [`src/data/menu.ts`](../src/data/menu.ts)                                     | One list. The website and the TV boards both read it      |
| TV menu boards            | [`src/signage/`](../src/signage) · [page](../src/docs/menus/TvMenuBoards.mdx) | Calm boards for two or three wide screens, drawn in code  |
| TV boards as pictures     | [`tv-menu-boards/`](../tv-menu-boards)                                        | One 1920 × 1080 picture per screen                        |
| Five livelier TV concepts | [page](../src/docs/menus/TvMenuConcepts.mdx)                                  | Bolder, with more of the mascot. Generated sketches       |
| Tall screen storyboards   | [page](../src/docs/menus/TallScreenStoryboards.mdx)                           | The five concepts on the upright screen, four frames each |
| Moving TV sign            | [`prototypes/tv-signage/`](../prototypes/tv-signage)                          | Scenes, transitions, happy hour, new dish, sold out       |
| Printed fold-out menu     | [page](../src/docs/menus/PrintedMenu.mdx)                                     | Six concepts, none chosen                                 |
| Catering menu             | [`src/data/catering.ts`](../src/data/catering.ts)                             | Dishes, portions and prices from the restaurant           |

A peek at the tall screen storyboards:

|                                       Color-block party                                        |                                       Comic strip                                        |                                       The noodle road                                        |                                       Sticker sheet                                        |                                       The wok star                                        |
| :--------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------: |
| ![Color-block party on the tall screen](../brand-library/tall-screen-on-wall/c1-f2-thumb.webp) | ![Comic strip on the tall screen](../brand-library/tall-screen-on-wall/c2-f2-thumb.webp) | ![The noodle road on the tall screen](../brand-library/tall-screen-on-wall/c3-f2-thumb.webp) | ![Sticker sheet on the tall screen](../brand-library/tall-screen-on-wall/c4-f2-thumb.webp) | ![The wok star on the tall screen](../brand-library/tall-screen-on-wall/c5-f2-thumb.webp) |

## The website

| What                               | Where                                                           | Quick context                          |
| ---------------------------------- | --------------------------------------------------------------- | -------------------------------------- |
| Pages                              | [`src/pages/`](../src/pages)                                    | Menu (home), catering, our story       |
| Building blocks                    | [`src/components/`](../src/components)                          | Header, footer, menu sections, mascots |
| Address, phone, hours, review link | [`src/data/business.ts`](../src/data/business.ts)               | One place for every business detail    |
| Titles and descriptions for Google | [`src/data/pages.ts`](../src/data/pages.ts)                     | One entry per page                     |
| Restaurant details for Google      | [`src/data/structured-data.ts`](../src/data/structured-data.ts) | Built from the files above             |
| English and Simplified Chinese     | [`src/i18n/`](../src/i18n)                                      | Every customer-facing line has both    |
| Styles                             | [`src/styles/`](../src/styles)                                  | One file per part of the site          |
| Photos on the live site            | [`public/images/`](../public/images)                            | Five widths of each photo              |
| Newsletter signup                  | [`api/`](../api) · [`server/`](../server)                       | Sends a confirmation email first       |
| Tests                              | [`src/test/`](../src/test)                                      | Run with `npm test`                    |

## The brand library

198 pictures and icons in 20 folders. Each picture is saved twice: `name.webp` (large) and `name-thumb.webp` (small). The full list, with titles and notes, is in [`brand-library/manifest.json`](../brand-library/manifest.json).

| Folder                                                         | What is in it                                 | Items |
| -------------------------------------------------------------- | --------------------------------------------- | ----: |
| [`website-mockups/`](../brand-library/website-mockups)         | The live website on a phone                   |     6 |
| [`brand-scenes/`](../brand-library/brand-scenes)               | The whole brand in one picture                |     4 |
| [`mascot-scenes/`](../brand-library/mascot-scenes)             | The mascot in ten moods                       |    10 |
| [`icons/`](../brand-library/icons)                             | The rounded icon set                          |    36 |
| [`icon-directions/`](../brand-library/icon-directions)         | Three icon styles that were tried             |     3 |
| [`food/`](../brand-library/food)                               | Every menu dish, plus five noodle ideas       |    16 |
| [`campaign/`](../brand-library/campaign)                       | “Made for good company” photos                |    20 |
| [`packaging/`](../brand-library/packaging)                     | Takeout packaging, with food                  |     8 |
| [`packaging-system/`](../brand-library/packaging-system)       | The empty containers, as a family             |    10 |
| [`tv-menu-boards/`](../brand-library/tv-menu-boards)           | The calm TV menu screens                      |     5 |
| [`tv-in-place/`](../brand-library/tv-in-place)                 | Those screens on a wall                       |     2 |
| [`tv-menu-concepts/`](../brand-library/tv-menu-concepts)       | Five livelier TV concepts                     |     5 |
| [`tall-screen-on-wall/`](../brand-library/tall-screen-on-wall) | Storyboards on the upright screen in the shop |    20 |
| [`tall-screen-frames/`](../brand-library/tall-screen-frames)   | The same storyboard frames, flat              |    20 |
| [`printed-menu/`](../brand-library/printed-menu)               | Fold-out printed menu concepts                |     6 |
| [`review-cards/`](../brand-library/review-cards)               | Google review cards for the bag               |     5 |
| [`sharing-banners/`](../brand-library/sharing-banners)         | The picture shown when a link is shared       |     3 |
| [`instagram/`](../brand-library/instagram)                     | Instagram posts                               |     5 |
| [`google-profile/`](../brand-library/google-profile)           | Google Business Profile pictures              |     6 |
| [`website-directions/`](../brand-library/website-directions)   | Early website designs                         |     8 |

> **Good to know:** almost every food and packaging picture is a generated mockup, not a photo of the real dish or container. Storybook labels each one.

## Storybook, folder by folder

| Folder          | What you will find                                                                                                                                                                                                                                                                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Start here      | [Overview](../src/docs/start-here/Overview.mdx) · [What’s inside](../src/docs/start-here/Directory.mdx) · [Status board](../src/docs/start-here/StatusBoard.mdx)                                                                                                                                                                                             |
| Website         | The menu, catering and our story pages at desktop, tablet and phone sizes                                                                                                                                                                                                                                                                                    |
| Brand           | [Logo](../src/docs/brand/Logo.mdx) · [Mascot](../src/docs/brand/Mascot.mdx) · [Icons](../src/docs/brand/Icons.mdx) · [Photography](../src/docs/brand/Photography.mdx) · [Brand exploration](../src/docs/brand/BrandExploration.mdx)                                                                                                                          |
| Foundations     | [Color](../src/docs/foundations/Color.mdx) · [Typography](../src/docs/foundations/Typography.mdx) · [Shape and motion](../src/docs/foundations/ShapeMotion.mdx) · [Voice](../src/docs/foundations/Voice.mdx)                                                                                                                                                 |
| Menus & signage | [Overview](../src/docs/menus/Overview.mdx) · [TV menu boards](../src/docs/menus/TvMenuBoards.mdx) · [TV menu concepts](../src/docs/menus/TvMenuConcepts.mdx) · [Tall screen storyboards](../src/docs/menus/TallScreenStoryboards.mdx) · [TV signage prototype](../src/docs/menus/TvSignagePrototype.mdx) · [Printed menu](../src/docs/menus/PrintedMenu.mdx) |
| Packaging       | [Takeout packaging](../src/docs/packaging/TakeoutPackaging.mdx) · [Review cards](../src/docs/packaging/ReviewCards.mdx)                                                                                                                                                                                                                                      |
| Marketing       | [Overview](../src/docs/marketing/Overview.mdx) · [Link banners](../src/docs/marketing/LinkBanners.mdx) · [Instagram](../src/docs/marketing/Instagram.mdx) · [Google Business Profile](../src/docs/marketing/GoogleBusinessProfile.mdx)                                                                                                                       |
| Components      | The website’s building blocks, in [`src/stories/`](../src/stories)                                                                                                                                                                                                                                                                                           |
| Concepts        | Ideas that are built but switched off, such as the Google review prompts                                                                                                                                                                                                                                                                                     |

The links open each page’s source file. To read a page as designed, run Storybook.

## Commands

**Every day**

| Command             | What it does             |
| ------------------- | ------------------------ |
| `npm run storybook` | Open the brand kitchen   |
| `npm run dev`       | Open the website         |
| `npm test`          | Run the tests            |
| `npm run format`    | Tidy the code formatting |

**Before publishing**

| Command                   | What it does                                   |
| ------------------------- | ---------------------------------------------- |
| `npm run build`           | Build the website exactly as it will go live   |
| `npm run typecheck`       | Check the code for type mistakes               |
| `npm run format:check`    | Check the formatting without changing files    |
| `npm run build-storybook` | Build a copy of Storybook that could be hosted |

**Pictures**

| Command                                  | What it does                                                     |
| ---------------------------------------- | ---------------------------------------------------------------- |
| `npm run library:build`                  | Rebuild `brand-library/`. Add `-- --force` to redo every picture |
| `npm run tv:export`                      | Save each TV menu screen as a picture. Storybook must be running |
| `node scripts/place-portrait-frames.mjs` | Place tall-screen artwork on the photo of the shop’s upright TV  |
| `npm run assets:sizes`                   | Make the missing sizes of website photos                         |
| `npm run assets:prepare`                 | Download the website’s generated photos again                    |
| `npm run assets:vectorize`               | Trace the mascot drawings into SVG again                         |

`library:build` and `place-portrait-frames` read working folders that sit beside this repository on the studio computer, so they only run there. Their results are saved here.

## How changes go live

1. Make a branch and open a pull request.
2. Vercel builds a private preview of the website for that pull request.
3. Merge to `main`. The live site at [rollinasiarestaurant.com](https://rollinasiarestaurant.com) updates in about a minute.

`brand-library/`, `tv-menu-boards/` and `prototypes/` are never part of the live site.

## Six rules worth knowing

- **This repository is public.** Keep contracts, supplier quotes, private contact details and unapproved photos out of it.
- **New picture, new name.** Browsers keep pictures for 30 days. To replace one, save it under a new file name and point the page at the new name.
- **One dish list.** After changing [`src/data/menu.ts`](../src/data/menu.ts), run `npm run tv:export` and reload the TVs.
- **Two languages.** Every customer-facing line needs a Simplified Chinese entry in [`src/i18n/zh-CN.json`](../src/i18n/zh-CN.json).
- **No unconfirmed claims.** No prices, hours, dietary or allergen claims until the restaurant confirms them.
- **Same on the server and in the browser.** Anything that depends on the visitor, such as the clock or the saved language, must render the same both times. Details in the [website notes](website-notes.md#how-the-site-is-built).

## Still to confirm with the restaurant

- [ ] Opening hours and pickup instructions
- [ ] Regular-menu prices
- [ ] The final name and recipe for “Shaanxi mixed noodles”, and which dishes are spicy
- [ ] DoorDash and Uber Eats links
- [ ] Real food photographs to replace the generated ones
- [ ] Which TV menu concept to build, and how many screens there will be
- [ ] Whether there will be a happy hour or a lunch deal
- [ ] Container sizes from the packaging supplier
- [ ] A fluent reader’s check of the Simplified Chinese text

## More guides

| Guide                                               | Read it when…                                             |
| --------------------------------------------------- | --------------------------------------------------------- |
| [Website notes](website-notes.md)                   | You want to know how a part of the website behaves        |
| [Newsletter setup](newsletter-setup.md)             | The signup emails or the domain’s mail settings need work |
| [Analytics setup](analytics-setup.md)               | You are checking Google Analytics or the consent banner   |
| [Search Console setup](search-console-setup.md)     | You are checking how Google sees the site                 |
| [Where the pictures came from](../assets/README.md) | You need the source of a logo, photo or drawing           |

**Stack:** React 19 · Vite · TypeScript · Storybook 10 · hosted on Vercel
