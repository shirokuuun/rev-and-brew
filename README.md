# Rev & Brew

React and Vite website for Rev & Brew, a pop-up café in Poblacion, Padre Garcia, Batangas.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` for a production build and `npm run lint` to check the source.

## Content

Business details, social links, email, and hours live in `src/data/business.js`. Hours are Monday–Saturday, 6 PM–midnight, and Sunday, 4 PM–midnight. Page titles and descriptions live in `src/data/seo.js`; keep the static metadata in `index.html` consistent when updating business details.

`src/data/coffee.js` contains the supplied Rev & Brew menu: 27 drinks across six categories, serving notes, descriptions, prices, and three drink add-ons. Each drink has an `image: null` field ready for its photo. Menu components use neutral icons until images are available; the previous image files remain in the assets folder. The existing food listings in `src/data/food.js` remain **draft content**, with a separate notice on the menu page, pending a confirmed food menu.

Photos, drink images, video, and fonts are unchanged for the separate asset pass. The navigation, entry menu, favicon, and circular page transition use the supplied scooter logo in `src/assets/revandbrew-scooter.png`. Page changes use cream, orange, and brown circles with a centered logo; reduced-motion preferences skip the wipe.

The location map shows the Poblacion area. Its directions link searches for Rev & Brew rather than reusing the former café's pin. Replace these with a verified pin when available.

Homepage and About typography use `display-heading`, `section-subheading`, and `body-copy` in `src/index.css`. Shared containers keep the hero's 1600px maximum width and 24px mobile / 40px desktop gutters; primary actions reuse the filled ThirdWaveStory button style.

The About page has three short scroll chapters. Edit their copy and photos in `src/data/story.js`: import each photo from `src/assets`, replace `image: null` with that import, and supply accurate `alt` text. Until the original shop photos are ready, branded placeholders mark each photo slot. No dates or founder history have been invented. The photo stays in view while the text rises in; reduced-motion visitors get a static sequence.

## Production URL

Copy `.env.example` to `.env.local` and set `VITE_SITE_URL` to the confirmed production origin if needed. Otherwise, runtime canonical and sharing URLs use the current site's origin. The old brand's sitemap and robots sitemap reference were removed; add a sitemap for the confirmed domain before launch.

Brand content was informed by [Rev & Brew on Facebook](https://www.facebook.com/revandbrew), the supplied wordmark and scooter references, and the confirmed hours and email. The linked Instagram account is [@_revandbrew](https://www.instagram.com/_revandbrew/).
