# Appton website

The landing page for [appton.io](https://appton.io), built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). It builds to a fully static site.

## Commands

Requires Node 22.23.4 or later.

| Command           | Action                                        |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start the dev server at `localhost:4321`      |
| `npm run check`   | Type-check the project                        |
| `npm run build`   | Type-check, then build the site to `./dist/`  |
| `npm run preview` | Preview the production build locally          |

## Editing content

- **Neura:** texts, store links and features in `src/data/neura.ts`, with the icon, screens, clouds and video in `src/assets/neura/`. The texts follow the store listing in the `neura` repo (`app/ios/fastlane/metadata/en-US/` and `app/store/captions.json`) and the images come from `neura-website`, so update them here when those change. Both store buttons open the smart link, `get.neuradecode.com`.
- **Team:** `src/data/members.ts`, with photos in `src/assets/team/`. Each member gets a page at `/<slug>`, so that a search for their name can find Appton.
- **Company details, tagline, search description and email:** `src/data/site.ts`.
- **Structured data for search engines:** `src/data/schema.ts`. It reads the files above.
- **Analytics:** visits are counted by our Umami at [stats.appton.io](https://stats.appton.io), set up under `umami` in `src/data/site.ts`. It only runs on `appton.io`, not on localhost.

Images in `src/assets/` are resized and converted to WebP at build time, so add them at full size. Files in `public/` are served as they are.

## The hero arch

The Neura icon rides along the concrete arch in `src/assets/background.png`. Its path is a circle measured on that photo, set in the `.arm` styles in `src/components/Hero.astro`. If you change the photo, update those values.

## Deploying

Railway deploys every push to `main`. `railway.json` picks the Railpack builder, which runs `npm run build` and serves `dist/` with the `Caddyfile`, as for neuradecode.com. There is no start command. Railway only switches to a new version once `/health` answers.
