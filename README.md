# Portfolio

Portfolio of Muhammad Hafizh Faiqunnabil: infrastructure and backend work, with a number, a repository, or a screenshot behind each claim. Live at [ablebil.vercel.app](https://ablebil.vercel.app).

![Landing page in the light theme](docs/screenshots/home-desktop-light.webp)

Five prerendered pages: the landing page, three case studies, and `/styleguide`, which shows every control in every state and is kept out of the sitemap and search engines.

## Run it

Requires Node 24 or newer. There are no environment variables.

```sh
npm ci
npm run dev          # http://localhost:3000
npm run build        # image variants, server build, prerendered HTML, sitemap
npm start            # serves the last build
npm run check        # format, lint, types, unit tests
npm run test:e2e     # Playwright against the last build
```

The first e2e run needs a browser: `npx playwright install chromium`. Installing dependencies also installs the pre-commit hook (lefthook).

## Update content

| What                                        | Where                                 |
| ------------------------------------------- | ------------------------------------- |
| Landing page text, experience, skills       | `src/content/landing.ts`              |
| Case studies                                | `src/routes/work/*.tsx`               |
| Name, links, CV, photo, screenshots, domain | `src/site.config.ts`                  |
| Lab map counts                              | constants in `components/lab-map.tsx` |
| Colors, type, spacing                       | `@theme` in `src/styles.css`          |

TypeScript checks the content, and the e2e suite fails if a page loses its qualifiers ("simulated", "estimated", "production test runs") or gains a banned phrase.

### Swap the photo

1. Add `public/images/profile.jpg`, at least 720×900. It is cropped to 4:5 from the top.
2. Set `profilePhoto: '/images/profile.jpg'` in `src/site.config.ts`.

The alt text, dimensions, and AVIF and WebP sizes follow from that value. `null` brings the initials back.

Screenshots work the same way: add the file to `public/images/` and set `src` on its entry in `screenshots`. They are cropped to 16:10. For the Open Graph image, add a 1200×630 PNG or JPEG and set `openGraphImage`. While it is `null`, the site uses `og-default.png`, which `npm run og` draws.

### Swap the CV

Replace `public/cv/Muhammad_Hafizh_Faiqunnabil_CV.pdf`. If the file name or page count changes, update `cv` in `src/site.config.ts`.

## Deploy on Vercel

1. In the Vercel project, open Settings, Git, and connect this repository with `main` as the production branch.
2. In Settings, Build and Deployment, set the framework preset to TanStack Start and clear any build, install, or output overrides left from an earlier site. Use Node 24.
3. Deploy. Nitro detects Vercel and writes the Build Output API format. Every page is a static file, and the one function only answers unknown addresses with a 404.

## Design decisions

**Rack cabinet, not dashboard.** The light theme is RAL 7035, the grey that server racks are painted in. The only accent is RAL 1003 signal yellow, used for the primary action and the one node that raised an alert. The dark theme is the same cabinet in anthracite. Both come from one set of tokens through `light-dark()`.

**A drawing in place of statistics.** The panel under the header draws the lab one mark per device, so the counts can be checked by counting. It says that it is a drawing. There is no fake live data on the page.

**B612 and Spline Sans Mono.** B612 was drawn for Airbus cockpit displays and keeps similar characters apart, which suits a page full of numbers and host names. Spline Sans Mono sets tags, dates, and code. Both are self-hosted.

**One control family.** A button is a label and an icon bay with a gap between them. Hover draws the bay in and press closes the gap, in 60 to 140 ms. Motion stops under `prefers-reduced-motion`.

**No hydration.** React renders the HTML at build time and never runs in the browser. `src/client.ts` is the whole client bundle, under 1 KB: the theme toggle and the download confirmation. The cost is that navigation loads a full document, which is fine for five small static pages. A feature that needs client state would change this decision.

## Stack

| Need         | Choice                  | Why                                                                                                                                                             |
| ------------ | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework    | TanStack Start, Nitro   | Typed file routes and static prerendering. Nitro is the setup Vercel documents for it. Nitro 3 is a release candidate, so its version is pinned.                |
| Components   | shadcn/ui, Tailwind CSS | The component source lives in this repository, so it could be rebuilt on the site's own tokens. Stock colors and radii are removed from the theme.              |
| Animation    | None, CSS only          | Every motion is a transform on press, hover, or load. A library would add more JavaScript than the rest of the site.                                            |
| Icons        | Seven inline SVGs       | The site needs seven, and each has a part that moves with its button. An icon package does not offer that.                                                      |
| Content      | TypeScript modules      | One author and no prose long enough to need Markdown. Types catch a missing field at build time.                                                                |
| Images       | sharp, at build time    | Fixed sizes in AVIF and WebP, with no image service at runtime and nothing to pay for per request.                                                              |
| Lint, format | oxlint, oxfmt           | One fast toolchain with type-aware rules, import sorting, and Tailwind class sorting. It replaces ESLint, Prettier, and their plugins.                          |
| Tests        | node:test, Playwright   | The unit tests need no runner beyond Node. Playwright covers pages, links, the CV download, themes, reduced motion, and axe checks at phone and desktop widths. |

## License

The code is under the [MIT License](LICENSE). The CV, photo, and project texts are personal content and are not covered by it.
