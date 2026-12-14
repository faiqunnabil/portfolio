import { readFile } from 'node:fs/promises'

import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { site } from '../../src/site.config.ts'

const PAGES = [
  { path: '/', heading: 'Muhammad Hafizh Faiqunnabil' },
  { path: '/work/icn-observability', heading: 'ICN lab observability' },
  { path: '/work/clepsydra', heading: 'Clepsydra' },
  { path: '/work/bcc-provisioning-portal', heading: 'BCC provisioning portal' },
  { path: '/styleguide', heading: 'Style guide' },
]
const PUBLIC_PAGES = PAGES.filter(({ path }) => path !== '/styleguide')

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

    test('fits the viewport width', async ({ page, viewport }) => {
      for (const width of [320, viewport?.width ?? 360]) {
        await page.setViewportSize({ width, height: 740 })
        await page.goto(path)
        const overflow = await page.evaluate(() =>
          [...document.querySelectorAll('body *')]
            .filter((element) => !element.closest('.overflow-x-auto, .sr-only'))
            .filter((element) => element.getBoundingClientRect().right > innerWidth + 1)
            .map((element) => element.outerHTML.slice(0, 120)),
        )
        expect(overflow, `${width}px`).toEqual([])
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

test('the CV downloads intact and the button confirms it', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('link', { name: 'Download CV' }).first()

  const [download] = await Promise.all([page.waitForEvent('download'), button.click()])

  await expect(button).toHaveAttribute('data-state', 'done')
  expect(download.suggestedFilename()).toBe(site.cv.fileName)
  const served = await readFile(await download.path())
  const source = await readFile(`public${site.cv.href}`)
  expect(served.equals(source)).toBe(true)
  await expect(button).not.toHaveAttribute('data-state', 'done')
})

test('the photo slot shows the initials at 4:5 until a photo is set', async ({ page }) => {
  test.skip(site.profilePhoto !== null, 'a photo is configured')
  await page.goto('/')
  const slot = page.getByTestId('profile-photo')
  await expect(slot).toHaveText(site.initials)
  const box = await slot.boundingBox()
  expect((box?.width ?? 0) / (box?.height ?? 1)).toBeCloseTo(4 / 5, 1)
})

test('the theme toggle switches both ways and survives navigation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Dark theme' })
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  const light = await background()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')

  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  expect(await background()).not.toBe(light)

  await page.goto('/work/clepsydra')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  expect(await background()).toBe(light)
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
  await expect(page.getByRole('link', { name: 'Download CV' }).first()).toBeFocused()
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
  const work = page.locator('#work')
  await expect(work.getByText('Goodput under a simulated 2x overload')).toBeVisible()
  await expect(work.getByText('By hand, estimated')).toBeVisible()
  await expect(work.getByText('50 production test runs')).toBeVisible()
})
