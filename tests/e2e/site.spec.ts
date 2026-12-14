import { readFile } from 'node:fs/promises'

import { AxeBuilder } from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'

import { site } from '../../src/site.config.ts'

const PAGES = [
  { path: '/', heading: 'Muhammad Hafizh Faiqunnabil' },
  { path: '/work/icn-observability', heading: 'ICN lab monitoring' },
  { path: '/work/clepsydra', heading: 'Clepsydra' },
  { path: '/work/bcc-provisioning-portal', heading: 'BCC provisioning portal' },
  { path: '/styleguide', heading: 'Style guide' },
]
const PUBLIC_PAGES = PAGES.filter(({ path }) => path !== '/styleguide')

/** Small phones to very large monitors, with phones on their side in between. */
const SIZES = [
  [320, 568],
  [360, 740],
  [430, 932],
  [667, 375],
  [768, 1024],
  [844, 390],
  [1024, 768],
  [1280, 720],
  [1920, 1080],
  [2560, 1440],
] as const

const SECTIONS = ['about', 'work', 'experience', 'teaching', 'skills', 'contact']

/** Distance from the top of the window to the panel that a section link points to. */
const panelTop = (page: Page, id: string) =>
  page.evaluate((target) => {
    const panel = document.getElementById(target)?.nextElementSibling
    return Math.abs(Math.round(panel?.getBoundingClientRect().top ?? Number.NaN))
  }, id)

const BANNED_COPY =
  /—|\b(passionate|driven|enthusiast|crafting|seamless|cutting-edge|leveraging)\b|turning ideas into reality|build something amazing/i

for (const { path, heading } of PAGES) {
  test.describe(path, () => {
    test('renders one h1, its landmarks, and no console errors', async ({ page }) => {
      const errors: string[] = []
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
      page.on('pageerror', (error) => errors.push(error.message))

      const response = await page.goto(path)

      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
      await expect(page.getByRole('main')).toBeVisible()
      await expect(page.getByRole('banner')).toBeVisible()
      await expect(page.getByRole('contentinfo')).toBeVisible()
      expect(errors).toEqual([])
    })

    test('fits every window size', async ({ page, isMobile }) => {
      test.skip(isMobile, 'sets its own sizes')
      await page.emulateMedia({ reducedMotion: 'reduce' })
      for (const [width, height] of SIZES) {
        await page.setViewportSize({ width, height })
        await page.goto(path)
        const outside = await page.evaluate(() =>
          [...document.querySelectorAll('body *')]
            .filter((element) => !element.closest('.table-scroll table, .sr-only, .skip, svg'))
            .filter((element) => {
              const { left, right } = element.getBoundingClientRect()
              return right > innerWidth + 1 || left < -1
            })
            .map((element) => element.outerHTML.slice(0, 120)),
        )
        expect(outside, `${width}x${height}`).toEqual([])
      }
    })

    for (const colorScheme of ['light', 'dark'] as const) {
      test(`passes axe in the ${colorScheme} theme`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
        await page.goto(path)
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze()
        expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html)])).toEqual([])
      })
    }
  })
}

for (const { path } of PUBLIC_PAGES) {
  test(`${path} has its own metadata and keeps to the copy rules`, async ({ page }) => {
    await page.goto(path)

    await expect(page).toHaveTitle(/Muhammad Hafizh Faiqunnabil/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new URL(path, site.url).href,
    )
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    )
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
    expect(await page.locator('body').innerText()).not.toMatch(BANNED_COPY)
  })
}

test('the Open Graph image exists at the declared size', async ({ page, request }) => {
  await page.goto('/')
  const declared = await page.locator('meta[property="og:image"]').getAttribute('content')
  const response = await request.get(new URL(declared ?? '').pathname)
  expect(response.headers()['content-type']).toBe('image/png')
  const png = await response.body()
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
})

test('internal links resolve, including their fragments', async ({ page, request }) => {
  const targets = new Set<string>()
  for (const { path } of PAGES) {
    await page.goto(path)
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((links) =>
        links.map((link) => new URL(link.getAttribute('href') ?? '', link.baseURI).href),
      )
    for (const href of hrefs) {
      if (new URL(href).origin === new URL(page.url()).origin) targets.add(href)
    }
  }
  expect(targets.size).toBeGreaterThan(PAGES.length)

  for (const target of targets) {
    const { hash } = new URL(target)
    const response = await request.get(target)
    expect(response.status(), target).toBe(200)
    if (hash) expect(await response.text(), target).toContain(`id="${hash.slice(1)}"`)
  }
})

test('every CV link opens the PDF in a new tab', async ({ page, request }) => {
  await page.goto('/')
  const links = page.locator(`a[href="${site.cv.href}"]`)
  await expect(links).toHaveCount(3)
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAccessibleName(/CV.*\(PDF, new tab\)/)
  }

  const response = await request.get(site.cv.href)
  expect(response.headers()['content-type']).toBe('application/pdf')
  expect(response.headers()['content-disposition']).toBeUndefined()
  expect((await response.body()).equals(await readFile(`public${site.cv.href}`))).toBe(true)
})

test('the photo loads and keeps its 4:5 shape', async ({ page }) => {
  await page.goto('/')
  const photo = page.getByRole('img', { name: site.name })
  await photo.scrollIntoViewIfNeeded()
  await expect
    .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0)
  expect(
    await photo.evaluate((image: HTMLElement) => image.offsetWidth / image.offsetHeight),
  ).toBeCloseTo(4 / 5, 1)
})

test('section links land on their panel, also after it is stuck or from another page', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const start of ['/', '/work/clepsydra']) {
    await page.goto(start)
    for (const id of [...SECTIONS, 'work', 'about']) {
      await page.goto(`/#${id}`)
      await expect.poll(() => panelTop(page, id), { message: `#${id} from ${start}` }).toBe(0)
    }
  }
})

test('the pause button stops the drawings and the choice survives navigation', async ({ page }) => {
  await page.goto('/#work')
  const pause = page.getByRole('button', { name: 'Pause animations' })
  const packets = () => page.locator('#lab').innerHTML()
  const moves = async () => {
    const before = await packets()
    await page.waitForTimeout(400)
    return (await packets()) !== before
  }
  await expect.poll(moves).toBe(true)

  await pause.click()
  await expect(pause).toHaveAttribute('aria-pressed', 'true')
  await page.waitForTimeout(100)
  expect(await moves()).toBe(false)

  await page.goto('/work/clepsydra')
  await expect(pause).toHaveAttribute('aria-pressed', 'true')
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('every section can be read and nothing is stuck over it', async ({ page }) => {
    await page.goto('/')
    const headings = page.getByRole('heading', { level: 2 })
    expect(await headings.count()).toBeGreaterThan(6)
    for (const heading of await headings.all()) await expect(heading).toBeVisible()
    await expect(page.locator('[data-stacked]')).toHaveCount(0)
    await expect(page.getByRole('link', { name: site.email })).toBeVisible()
  })
})

test('the theme toggle switches both ways and survives navigation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Dark theme' })
  const background = () =>
    page.evaluate(() => {
      const panel = document.querySelector('.band .cell, .study')
      return panel && getComputedStyle(panel).backgroundColor
    })
  const light = await background()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')

  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(background).not.toBe(light)

  await page.goto('/work/clepsydra')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect.poll(background).toBe(light)
})

test('reduced motion removes every animation and transition', async ({ page }) => {
  const moving = () =>
    page.evaluate(() =>
      [...document.querySelectorAll('*')].some((element) => {
        const style = getComputedStyle(element)
        return (
          style.animationName !== 'none' ||
          style.transitionDuration.split(', ').some((duration) => duration !== '0s')
        )
      }),
    )

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  expect(await moving()).toBe(true)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(await moving()).toBe(false)
})

test('the keyboard reaches the skip link first and focus is visible', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'informatics student association' })).toBeFocused()
})

test('no panel or bar covers the control that has the keyboard focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const total = await page.locator('main :is(a[href], button, summary)').count()
  await page.getByRole('main').focus()

  for (const key of ['Tab', 'Shift+Tab']) {
    for (let step = 0; step < total - 1; step += 1) {
      await page.keyboard.press(key)
      const covered = () =>
        page.evaluate(() => {
          const control = document.activeElement
          if (!control?.closest('main')) return null
          const { left, top, width, height } = control.getClientRects()[0] ?? new DOMRect()
          const front = document.elementFromPoint(left + width / 2, top + height / 2)
          return control.contains(front) ? null : control.outerHTML.slice(0, 120)
        })
      await expect.poll(covered, { message: `${key} ${step}` }).toBeNull()
    }
  }
})

test('the build writes every page as static HTML', async () => {
  for (const { path, heading } of PAGES) {
    expect(await readFile(`.output/public${path}/index.html`, 'utf8'), path).toContain(
      `>${heading}</h1>`,
    )
  }
})

test('the style guide stays out of search engines', async ({ page, request }) => {
  await page.goto('/styleguide')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')

  const sitemap = await readFile('.output/public/sitemap.xml', 'utf8')
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
  expect(new Set(listed)).toEqual(
    new Set(PUBLIC_PAGES.map(({ path }) => new URL(path, site.url).href)),
  )

  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain(`Sitemap: ${site.url}/sitemap.xml`)
})

test('an unknown address returns a 404 page', async ({ page }) => {
  const response = await page.goto('/nothing-here')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('No page at this address')
})

test('load results and manual times keep their qualifiers', async ({ page }) => {
  await page.goto('/')
  for (const text of ['simulated 2x overload', 'estimated 10 minutes', '50 production test runs']) {
    await expect(page.getByText(text)).toBeVisible()
  }
})
