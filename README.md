<p>
  <img src="public/brand/logo-english.svg" alt="Rollin’ Asia" height="44" />
</p>

# Rollin’ Asia: website and brand kitchen

A website and a brand system for a family-run Chinese comfort food restaurant in Woburn, Massachusetts. The website is live. The brand, from the mascot to the takeout bag to the menus on the wall, is kept in a Storybook.

### [Open the live website →](https://rollinasiarestaurant.com) · [Open the Storybook →](https://rollinasia-storybook.vercel.app)

<p>
  <a href="https://rollinasiarestaurant.com">
    <img src="brand-library/website-mockups/01-menu-and-catering-on-two-phones.webp" alt="The Rollin’ Asia menu and catering pages on two phones" />
  </a>
</p>

## The work in four lines

- **Built and live.** Three pages in English and Simplified Chinese: [the menu](https://rollinasiarestaurant.com), [catering](https://rollinasiarestaurant.com/catering) and [our story](https://rollinasiarestaurant.com/our-story).
- **One system.** One red, one cream, one mascot and three typefaces, used the same way on a phone, a takeout bag and a TV. See [Color](https://rollinasia-storybook.vercel.app/?path=/docs/foundations-color--docs), [Typography](https://rollinasia-storybook.vercel.app/?path=/docs/foundations-typography--docs) and [the mascot](https://rollinasia-storybook.vercel.app/?path=/docs/brand-mascot--docs).
- **Small, friendly motion.** [Chili marks that dance](https://rollinasia-storybook.vercel.app/?path=/story/components-chili-animations--all-levels), a mascot that hugs a dumpling, a scooter that rides. All of it stops for people who ask for less motion.
- **Explored, not final.** Menus for the restaurant’s screens, as [boards built in code](https://rollinasia-storybook.vercel.app/?path=/docs/menus-signage-tv-menu-boards--docs), [storyboards](https://rollinasia-storybook.vercel.app/?path=/docs/menus-signage-tall-screen-storyboards--docs) and [a moving prototype](https://rollinasia-storybook.vercel.app/?path=/docs/menus-signage-tv-signage-prototype--docs). These are concepts, waiting on the restaurant’s choices.

## Where to look

| If you have             | Open                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1 minute**            | [Overview](https://rollinasia-storybook.vercel.app/?path=/docs/start-here-overview--docs): the whole thing on one page                                                                                                                                                                                                                                     |
| **5 minutes**           | [The menu page](https://rollinasia-storybook.vercel.app/?path=/story/website-menu--desktop), then [the mascot](https://rollinasia-storybook.vercel.app/?path=/docs/brand-mascot--docs)                                                                                                                                                                     |
| **15 minutes**          | [The packaging](https://rollinasia-storybook.vercel.app/?path=/docs/packaging-takeout-packaging--docs), [the tall screen storyboards](https://rollinasia-storybook.vercel.app/?path=/docs/menus-signage-tall-screen-storyboards--docs) and [the moving sign](https://rollinasia-storybook.vercel.app/?path=/docs/menus-signage-tv-signage-prototype--docs) |
| **A specific question** | [What’s inside](https://rollinasia-storybook.vercel.app/?path=/docs/start-here-what-s-inside--docs) and [the status board](https://rollinasia-storybook.vercel.app/?path=/docs/start-here-status-board--docs)                                                                                                                                              |

<p>
  <img src="brand-library/brand-scenes/04-the-mascot-hosts-the-table.webp" alt="A wall painting of the Rollin’ Asia mascot presenting a noodle bowl, a box of dumplings and a katsu tray" width="49%" />
  <img src="brand-library/website-mockups/02-the-menu-page-on-brand-red.webp" alt="The Rollin’ Asia menu page on a phone, on a red background" width="49%" />
</p>

## What is real, and what is not

- **Real:** the three website pages and their words, the catering menu and its prices, the family’s story and photo, the logo and the mascot drawings.
- **Generated mockups:** almost every food and packaging picture. They show a direction, not the real dish or container.
- **Sketches and samples:** the TV menu concepts and storyboards, where every price reads $00 on purpose, and the offers and hours in the moving sign.
- **Not shown anywhere:** regular menu prices and opening hours, because the restaurant has not confirmed them.

## Run it locally

Requires [Node](https://nodejs.org) 22.12 or newer.

```sh
npm ci
npm run storybook     # the brand kitchen → http://127.0.0.1:6006
npm run dev           # the website       → http://127.0.0.1:5180
```

## For the curious

| To understand                                    | Read                                                                                                                                                    |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Where every folder, file and command is          | [The directory](docs/directory.md)                                                                                                                      |
| The brand colors and type                        | [`src/styles/global.css`](src/styles/global.css)                                                                                                        |
| The one dish list the site and the TV boards use | [`src/data/menu.ts`](src/data/menu.ts)                                                                                                                  |
| How each part of the website behaves             | [Website notes](docs/website-notes.md)                                                                                                                  |
| Where each picture came from                     | [Imagery](https://rollinasia-storybook.vercel.app/?path=/docs/brand-imagery--docs) in Storybook · [picture sources](assets/README.md)                   |
| How Storybook wears the brand                    | [`.storybook/theme.ts`](.storybook/theme.ts)                                                                                                            |
| The Start here pages as source                   | [Overview](src/docs/start-here/Overview.mdx) · [What’s inside](src/docs/start-here/Directory.mdx) · [Status board](src/docs/start-here/StatusBoard.mdx) |
| The moving sign, on its own                      | [`prototypes/tv-signage/index.html`](prototypes/tv-signage/index.html)                                                                                  |

**Built with** React 19 · Vite · TypeScript · Storybook 10 · hosted on Vercel
