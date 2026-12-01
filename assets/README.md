# Where the pictures came from

A record of the source of every logo, drawing, photo and video on the [live website](https://rollinasiarestaurant.com).

[← Back to the README](../README.md)

**Jump to:** [Logos](#logos) · [Family photo](#family-photo) · [Mascot drawings](#mascot-drawings) · [Icons](#icons) · [Food and catering photos](#food-and-catering-photos) · [Our story video](#our-story-video) · [The record files](#the-record-files)

## Logos

- English and Chinese SVG logos keep the outlines that were supplied, recoloured to `#C63B16`.
- Files: [`public/brand/`](../public/brand).

## Family photo

- The portrait of Joy, her husband Marcus and their son Leo sharing a meal at home is the family’s own photo.
- The web copies are resized and saved without the camera’s hidden details. Nothing was retouched or generated.
- An earlier portrait is kept as an unused file.
- Record: [`family-photo.json`](family-photo.json).

## Mascot drawings

- **Eleven drawings**, traced from the supplied artwork into single-colour `#C63B16` SVG paths. Backgrounds and inner gaps are transparent.
- Files: [`public/illustrations/`](../public/illustrations). The original PNGs are kept outside the repository.
- **Dumpling mascot:** the traced drawing, with its heart and steam grouped for a short hover animation. Added by [`scripts/dumpling-motion.mjs`](../scripts/dumpling-motion.mjs).
- **Delivery mascot:** the traced drawing, with its speed lines and wheel grouped for a short scooter ride. Added by [`scripts/delivery-motion.mjs`](../scripts/delivery-motion.mjs).
- Neither animation uses generated images or video.
- To trace the drawings again: `npm run assets:vectorize`.
- Records: [`illustration-sources.json`](illustration-sources.json) and [`illustrations.json`](illustrations.json).

## Icons

- The working icons in [`BrandIcon.tsx`](../src/components/BrandIcon.tsx) were drawn for this website, in the rounded line style of the brand’s icon sheets.
- The catering tray and chili icons in [`public/icons/rounded/`](../public/icons/rounded) are true vector copies from the supplied sheet.
- Chili icons and their animation groups: [`heat-icons.json`](heat-icons.json).

## Food and catering photos

- **Generated, not photographed.** The food pictures are concept images made with Higgsfield. They are mockups, not photos of the final dishes or portions.
- The web copies are saved in [`public/images/`](../public/images), so the site never depends on the original download links.
- **Catering:** four generated tray pictures: the shared spread, noodles, appetizers and entrées.
- To download the generated photos again: `npm run assets:prepare`.
- Records: [`sources.json`](sources.json) and [`catering-generations.json`](catering-generations.json).

The catering dish names, prices, portion labels, spice marks, contacts and the three-day notice are copied from the restaurant’s own catering menu. One spelling was corrected: “Chiken Lab” became “Chicken larb”, to match the dish it describes.

## Our story video

- An 18-second silent loop cut from the family’s own film. No generated footage.
- A 720 × 900 crop frames the kitchen and leaves out the captions in the original.
- File: `public/videos/about-kitchen-loop.mp4`. Still picture: `public/images/about-kitchen-poster.webp`.
- The original film is unchanged and kept outside the repository.
- Record: [`about-video.json`](about-video.json).

## The record files

| File                                                     | What it records                                   |
| -------------------------------------------------------- | ------------------------------------------------- |
| [`sources.json`](sources.json)                           | Each generated photo and where it was made        |
| [`catering-generations.json`](catering-generations.json) | The four catering pictures and how they were made |
| [`family-photo.json`](family-photo.json)                 | The family photo and its web sizes                |
| [`illustration-sources.json`](illustration-sources.json) | Which drawing each mascot SVG was traced from     |
| [`illustrations.json`](illustrations.json)               | Sizes and checks for each mascot SVG              |
| [`heat-icons.json`](heat-icons.json)                     | The chili icons and their animation parts         |
| [`about-video.json`](about-video.json)                   | The video cut: timings, size and still picture    |
