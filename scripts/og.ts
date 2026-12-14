import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { chromium } from '@playwright/test'

import { site } from '../src/site.config.ts'

const root = join(import.meta.dirname, '..')
const font = await readFile(
  join(root, 'node_modules/@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2'),
  'base64',
)

const [first, middle, last] = site.name.split(' ')

const html = `<!doctype html>
<style>
  @font-face { font-family: Anybody; font-weight: 100 900; font-stretch: 50% 150%;
    src: url(data:font/woff2;base64,${font}) }
  body { margin: 0; width: 1200px; height: 630px; display: grid;
    grid-template: repeat(3, 210px) / 720px 480px; font-family: Anybody; text-transform: uppercase; }
  div { display: flex; align-items: center; padding: 0 36px; overflow: hidden; }
  b { font-size: 226px; font-weight: 900; line-height: 1; white-space: nowrap; }
  p { margin: 0; font-size: 43px; font-weight: 800; font-stretch: 78%; line-height: 1.08;
    text-transform: none; }
</style>
<div style="grid-column: 1 / -1; background: #ffcb05; color: #1b1204"><b>${first}</b></div>
<div style="background: #63dcff; color: #03202b"><b>${middle}</b></div>
<div style="background: #5a22d6; color: #fff"><p>Informatics Engineering student at Universitas Brawijaya</p></div>
<div style="grid-column: 1 / -1; background: #ff4f1f; color: #1c0903"><b>${last}</b></div>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(async () => {
  await document.fonts.ready
  for (const word of document.querySelectorAll('b')) {
    const room = (word.parentElement?.clientWidth ?? 0) - 72
    let stretch = 150
    do word.style.fontStretch = `${stretch}%`
    while (word.offsetWidth > room && --stretch >= 50)
    word.style.transformOrigin = '0 50%'
    word.style.transform = `scaleX(${room / word.offsetWidth})`
  }
})
await page.screenshot({ path: join(root, 'public/images/og-default.png') })
await browser.close()
