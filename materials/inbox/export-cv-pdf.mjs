import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import fs from 'node:fs'

const dir = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(path.join(dir, '_pdftool', 'package.json'))
const { chromium } = require('playwright-core')

const htmlPath = path.join(dir, 'ViktoriaChelly_cv.html')
const outPublic = path.resolve(dir, '../../site/public/assets/ViktoriaChelly_cv.pdf')
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

const browser = await chromium.launch({ executablePath: chromePath, headless: true })
const page = await browser.newPage()
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle', timeout: 120000 })
await page.emulateMedia({ media: 'print' })
await page.evaluate(async () => {
  if (document.fonts?.ready) await document.fonts.ready
  const img = document.getElementById('avatar-img')
  if (img && !img.complete) {
    await new Promise((resolve) => {
      img.onload = resolve
      img.onerror = resolve
      setTimeout(resolve, 4000)
    })
  }
})
await page.evaluate(() => {
  if (typeof fitA4Pages === 'function') fitA4Pages()
})
await page.waitForTimeout(100)
const meta = await page.evaluate(() =>
  [...document.querySelectorAll('.a4-page')].map((el) => {
    const fit = el.querySelector('.a4-fit')
    return {
      scale: el.dataset.fitScale,
      pageH: el.getBoundingClientRect().height,
      fitRectH: fit ? fit.getBoundingClientRect().height : null,
      zoom: fit ? getComputedStyle(fit).zoom : null,
    }
  })
)
await page.pdf({
  path: outPublic,
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0', right: '0', bottom: '0', left: '0' },
})
await browser.close()
console.log(JSON.stringify({ outPublic, size: fs.statSync(outPublic).size, meta }, null, 2))
