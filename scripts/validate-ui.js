// Optional Chrome smoke test. By default exercise the single-file build with networking off.
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const { chromium } = createRequire(import.meta.url)('playwright-core')
const url = process.argv[2] || new URL('../dist/black-hole.html', import.meta.url).href
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(20000)
  if (url.startsWith('file:')) await page.context().setOffline(true)
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text().slice(0, 200))
  })
  await page.goto(url)
  await page.waitForSelector('#loading', { state: 'hidden' })
  const el = (selector) => page.locator(selector)
  const click = (selector) => el(selector).click()
  const key = (k) => page.keyboard.press(k)
  const pressed = async (selector) =>
    assert.equal(await el(selector).getAttribute('aria-pressed'), 'true')
  assert.ok(await el('#sky').isVisible(), errors.join(' '))
  assert.equal(await el('#animate').isChecked(), false)
  assert.ok(
    await page.evaluate(() =>
      [...document.querySelectorAll('.presets img')].every((i) => i.naturalWidth > 0),
    ),
  )
  for (const mode of [1, 2, 0]) {
    const selector = '[data-mode="' + mode + '"]'
    await click(selector)
    await pressed(selector)
    assert.equal(await el('#legend').isVisible(), mode !== 0)
  }
  for (const preset of ['edge', 'pole', 'orbit']) {
    const selector = '[data-preset=' + preset + ']'
    await click(selector)
    await pressed(selector)
  }
  await click('#near')
  assert.notEqual(await el('#coords').textContent(), '44.0 rɡ')
  await click('#rotate')
  await pressed('#rotate')
  await key('Space')
  assert.equal(await el('#rotate').getAttribute('aria-pressed'), 'false')
  await click('#settings')
  await el('#spin').press('End')
  assert.equal(await el('#spin-value').textContent(), '0.998')
  await el('#spin').press('Home')
  assert.match(await el('#isco').textContent(), /6.00/)
  await el('#exposure').press('End')
  await el('#quality').selectOption('fast')
  await key('Escape')
  assert.ok(await el('#controls').isHidden())
  await key('r')
  await key('h')
  assert.ok(await el('#hud').isHidden())
  await key('Escape')
  await click('#about')
  assert.ok(await el('#model').isVisible())
  await key('Escape')
  await click('#full')
  await page.waitForFunction(() => document.fullscreenElement)
  await click('#full')
  await page.waitForFunction(() => !document.fullscreenElement)
  const [download] = await Promise.all([page.waitForEvent('download'), click('#save')])
  const data = await readFile(await download.path())
  assert.equal(data.toString('ascii', 1, 4), 'PNG')
  assert.ok(data.length > 50000)
  console.log('PNG', data.readUInt32BE(16), data.readUInt32BE(20), data.length, 'bytes')
  for (const [width, height] of [
    [1366, 768],
    [1024, 768],
    [820, 1180],
    [768, 1024],
    [568, 320],
    [390, 844],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height })
    const overlap = await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('button')].filter(
        (b) => b.offsetWidth && getComputedStyle(b).visibility === 'visible',
      )
      return buttons
        .filter((b) => {
          const r = b.getBoundingClientRect()
          return (
            r.x < 0 ||
            r.y < 0 ||
            r.right > innerWidth + 1 ||
            r.bottom > innerHeight + 1 ||
            !b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
          )
        })
        .map((b) => b.id || b.textContent.trim())
    })
    assert.deepEqual(overlap, [], width + 'px obscured buttons: ' + overlap)
  }
  await click('#settings')
  await click('#dismiss')
  await click('#clean')
  await click('#reveal')
  assert.deepEqual(errors, [])
  const fallback = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await fallback.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null
  })
  await fallback.goto(url)
  await fallback.waitForSelector('#hud.static')
  assert.ok(await fallback.locator('#fallback').evaluate((i) => i.naturalWidth > 0))
  assert.ok(await fallback.locator('#save').isDisabled())
  await fallback.locator('#about').click()
  assert.ok(await fallback.locator('#model').isVisible())
  console.log('UI checks passed, including static fallback.')
} finally {
  await browser.close()
}
