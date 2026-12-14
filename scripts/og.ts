import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { chromium } from '@playwright/test'

import { site } from '../src/site.config.ts'

const NODES = 15
const INCIDENT_NODE = 3

const root = join(import.meta.dirname, '..')

async function fontFace(weight: 400 | 700) {
  const file = join(root, `node_modules/@fontsource/b612/files/b612-latin-${weight}-normal.woff2`)
  const data = await readFile(file, 'base64')
  return `@font-face { font-family: B612; font-weight: ${weight}; src: url(data:font/woff2;base64,${data}) }`
}

const servers = Array.from(
  { length: NODES },
  (_, index) => `<i${index + 1 === INCIDENT_NODE ? ' class="incident"' : ''}></i>`,
).join('')

const html = `<!doctype html>
<style>
  ${await fontFace(400)}
  ${await fontFace(700)}
  body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 72px 72px 0;
    display: flex; flex-direction: column; background: #cbd0cc; color: #111416; font-family: B612; }
  h1 { margin: 0; font-size: 104px; line-height: 0.98; letter-spacing: -0.04em; }
  p { margin: 28px 0 0; font-size: 32px; line-height: 1.35; letter-spacing: -0.015em; }
  div { margin-top: auto; display: grid; grid-template-columns: repeat(${NODES}, 1fr); gap: 12px;
    padding-top: 28px; position: relative; }
  div::before { content: ''; position: absolute; inset: 0 -72px auto; height: 4px; background: #111416; }
  i { position: relative; height: 132px; border: 4px solid #111416; border-bottom: 0;
    border-radius: 4px 4px 0 0; background: #dfe3df; }
  i::before { content: ''; position: absolute; bottom: 100%; left: calc(50% - 2px); width: 4px;
    height: 28px; background: #111416; }
  .incident { background: #f9a800; }
</style>
<h1>Muhammad<br>Hafizh Faiqunnabil</h1>
<p>Infrastructure and backend engineering<br>${new URL(site.url).host}</p>
<div>${servers}</div>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready.then(() => undefined))
await page.screenshot({ path: join(root, 'public/images/og-default.png') })
await browser.close()
