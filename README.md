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

| What                                    | Where                           |
| --------------------------------------- | ------------------------------- |
| About text                              | `src/components/home/about.tsx` |
| Stickers, courses, skills, certificates | `src/content/landing.ts`        |
| Experience timeline                     | `src/content/experience.tsx`    |
| Project names, colors, addresses        | `src/content/projects.ts`       |
| Project panels on the landing page      | `src/components/home/work.tsx`  |
| Case studies                            | `src/routes/work/*.tsx`         |
| Links, CV, photo, screenshots, domain   | `src/site.config.ts`            |
| Colors of each world                    | `src/styles/worlds.css`         |

TypeScript checks the content, and the e2e suite fails if the landing page loses its qualifiers ("simulated", "estimated", "production test runs") or a page gains a banned phrase.

### Swap the photo

1. Replace `public/images/profile.jpg` with a photo of at least 800×1000. It is cropped to 4:5 from the top.
2. If the file name changes, update `profilePhoto` in `src/site.config.ts`.

The alt text, dimensions, and AVIF and WebP sizes follow from that value. `null` shows the initials instead.

For a screenshot, add the file to `public/images/` and set `src`, `width`, and `height` on its entry in `screenshots`. This repository is public, so cover names, phone numbers, and addresses in the file itself first. For the Open Graph image, add a 1200×630 PNG or JPEG and set `openGraphImage`. While it is `null`, the site uses `og-default.png`, which `npm run og` draws.

### Swap the CV

1. Replace `public/cv/Muhammad_Hafizh_Faiqunnabil_CV.pdf`.
2. Replace the pictures of its pages, `public/images/cv-page-1.png` and `cv-page-2.png`. They are shown next to the timeline and link to the PDF.

If a file name or the number of pages changes, update `cv` in `src/site.config.ts`.

## Deploy on Vercel

1. In the Vercel project, open Settings, Git, and connect this repository with `main` as the production branch.
2. In Settings, Build and Deployment, set the framework preset to TanStack Start and clear any build, install, or output overrides left from an earlier site. Use Node 24.
3. Deploy. Nitro detects Vercel and writes the Build Output API format. Every page is a static file, and the one function only answers unknown addresses with a 404.

## Design decisions

**One color per world.** Every project and section fills the window with its own color, and links, chips, and timeline cards borrow the color of the place they lead to. In the dark theme the panels turn nearly black and the color moves into the type and the drawings. Both themes come from one set of tokens through `light-dark()`.

**Type that fits its box.** Anybody is a variable font that runs from very narrow to very wide, so the three parts of the name each fill their band at any window size. Instrument Sans sets everything that is read as text. Both are self-hosted.

**Drawings that explain the project.** The lab shows one mark per device, the tank turns requests away when it is full, the portal plays an approval until SSH answers, and the crowd has one dot per registered person. Each one says what it is, so none of them can be taken for live data.

**Panels that stack without breaking links.** The large panels stay in place while the next one slides over them. An empty element in front of each panel keeps its real position, so section links and keyboard focus still land in the right place. Without JavaScript the panels are ordinary sections.

**Responsive by shape, not only by width.** The name stacks by aspect ratio, so a phone on its side keeps three bands. Type and spacing scale up on very large monitors. The e2e suite checks ten window sizes, from 320×568 to 2560×1440.

**Motion can be stopped.** A button in the navigation pauses every drawing and remembers the choice. `prefers-reduced-motion` turns motion off from the start.

**No hydration.** React renders the HTML at build time and never runs in the browser. `src/client.ts` is the whole client bundle: the drawings, the preferences, and the stacking. Pages change through cross-document view transitions, and a browser without them loads the page normally. A feature that needs client state would change this decision.

## Stack

| Need         | Choice                  | Why                                                                                                                                                                                                                     |
| ------------ | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework    | TanStack Start, Nitro   | Typed file routes and static prerendering. Nitro is the setup Vercel documents for it. Nitro 3 is a release candidate, so its version is pinned.                                                                        |
| Components   | shadcn/ui, Tailwind CSS | The component source lives in this repository, so it could be rebuilt on the site's own tokens. Stock colors are removed from the theme.                                                                                |
| Animation    | CSS, SVG, canvas        | Scroll-driven animations and view transitions run in the browser itself. One frame loop moves the drawings, and only the ones on screen. A library would add a download for the same result.                            |
| Icons        | Inline SVGs             | The site needs a handful, so an icon package is not worth a dependency.                                                                                                                                                 |
| Content      | TypeScript modules      | One author and no prose long enough to need Markdown. Types catch a missing field at build time.                                                                                                                        |
| Images       | sharp, at build time    | Fixed sizes in AVIF and WebP, with no image service at runtime and nothing to pay for per request.                                                                                                                      |
| Lint, format | oxlint, oxfmt           | One fast toolchain with type-aware rules, import sorting, and Tailwind class sorting. It replaces ESLint, Prettier, and their plugins.                                                                                  |
| Tests        | node:test, Playwright   | The unit tests need no runner beyond Node. Playwright covers pages, links, window sizes, keyboard focus, the CV, themes, pausing, reduced motion, pages without JavaScript, and axe checks at phone and desktop widths. |

## License

The code is under the [MIT License](LICENSE). The CV, photo, and project texts are personal content and are not covered by it.
