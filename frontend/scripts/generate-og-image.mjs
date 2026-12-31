import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from '@playwright/test'

// A 1200×630 branded card that mirrors the site's dark theme: the same near-black violet
// surface, the self-hosted Inter and JetBrains Mono, and the gradient headline from
// `.ls-gradient-text`. Colours are literals (this is a build asset drawn to a Playwright
// canvas, not app CSS) and must track the tokens in `src/index.css`.
function fontDataUrl(packageFile) {
  const path = fileURLToPath(new URL(`../node_modules/${packageFile}`, import.meta.url))
  return `data:font/woff2;base64,${readFileSync(path).toString('base64')}`
}

const interUrl = fontDataUrl('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')
const monoUrl = fontDataUrl(
  '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
)

const html = `<!doctype html><html><head><style>
  @font-face { font-family: 'Inter'; font-weight: 100 900; src: url(${interUrl}) format('woff2'); }
  @font-face { font-family: 'JetBrains Mono'; font-weight: 100 800; src: url(${monoUrl}) format('woff2'); }
  body { margin: 0 }
  .card {
    width: 1200px; height: 630px; box-sizing: border-box; padding: 88px; position: relative;
    display: flex; flex-direction: column; justify-content: center; gap: 28px;
    background: radial-gradient(900px 420px at 85% 8%, rgba(139,108,255,0.22), transparent 70%), #0a0814;
    color: #ece8fa; font-family: 'Inter', system-ui, sans-serif; overflow: hidden;
    border: 1px solid #251f3d;
  }
  .mark { font-family: 'JetBrains Mono', monospace; font-size: 30px; color: #a68bff; }
  .name {
    font-size: 96px; font-weight: 700; letter-spacing: -2px; line-height: 1.05;
    padding-bottom: 0.16em; margin-bottom: -0.16em; width: fit-content;
    color: #a68bff;
    background-image: linear-gradient(90deg, #ede7ff, #a68bff 55%, #4f6bff);
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  }
  .tagline { font-size: 36px; line-height: 1.3; color: #a29bba; }
  .tagline b { color: #ece8fa; font-weight: 500; }
</style></head><body>
  <div class="card">
    <div class="mark">&gt;_ my-vector-space</div>
    <div class="name">Aneesh Bose</div>
    <div class="tagline"><b>Applied Scientist</b> · shipped systems, scratchpad notes, and convincing matrices to behave in production.</div>
  </div>
</body></html>`

const outputPath = fileURLToPath(new URL('../public/og-image.png', import.meta.url))
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: outputPath })
  console.log(`Wrote ${outputPath}`)
} finally {
  await browser.close()
}
