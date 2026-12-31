// Optional Chrome smoke test. By default exercise the single-file build with networking off.
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const { chromium } = createRequire(import.meta.url)('playwright-core')
const url = process.argv[2] || new URL('../dist/black-hole.html', import.meta.url).href
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  })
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
  for (const preset of ['edge', 'pole', 'close', 'wide', 'below', 'orbit']) {
    const selector = '[data-preset=' + preset + ']'
    await click(selector)
    await pressed(selector)
  }
  // Taps, drags and panel dismissal share the same canvas.
  const hud = el('#hud')
  const size = () => el('#sky').evaluate((c) => [c.width, c.height])
  const original = await size()
  await page.mouse.click(720, 450)
  assert.ok(await hud.isHidden())
  await page.mouse.move(720, 450)
  await page.mouse.down()
  await page.mouse.move(760, 470, { steps: 6 })
  if (original[0] * original[1] > 560000) assert.deepEqual(await size(), original)
  await page.mouse.up()
  assert.ok(await hud.isHidden(), 'a drag must not exit immersion')
  assert.notEqual(await el('#inclination').textContent(), '83.5°')
  await page.mouse.click(720, 450)
  assert.ok(await hud.isVisible())
  await click('#settings')
  await page.mouse.click(720, 450)
  assert.ok((await hud.isVisible()) && (await el('#controls').isHidden()))
  await key('r')
  // Check rendered pixels, including the position of the shadow in the saved PNG.
  // Hide the DOM with opacity only: the renderer still knows the lens geometry.
  const drag = async (button = 'left', dx = 288, dy = -135) => {
    await page.mouse.move(720, 450)
    await page.mouse.down({ button })
    await page.mouse.move(720 + dx, 450 + dy, { steps: 5 })
    await page.mouse.up({ button })
  }
  const pixels = async (png) =>
    page.evaluate(async (encoded) => {
      const image = new Image()
      image.src = 'data:image/png;base64,' + encoded
      await image.decode()
      const ctx = document.createElement('canvas').getContext('2d')
      ctx.canvas.width = 1440
      ctx.canvas.height = 900
      ctx.drawImage(image, 0, 0, 1440, 900)
      const value = (x, y) => ctx.getImageData(x, y, 1, 1).data[0]
      return {
        center: value(720, 450),
        shifted: value(1008, 315),
        dock: value(720, 802),
        corner: value(15, 16),
      }
    }, png.toString('base64'))
  const settled = async () => {
    await page.waitForFunction(
      () => !document.querySelector('#view-status').textContent.includes('交互中'),
    )
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    )
    return pixels(await page.screenshot())
  }
  await click('[data-mode="1"]')
  await drag('right')
  assert.ok(await hud.isVisible())
  assert.equal(await el('#inclination').textContent(), '83.5°')
  await hud.evaluate((h) => (h.style.opacity = '0'))
  const glass = await settled()
  assert.ok(glass.shifted < 4 && glass.center > 80, 'right drag shifts the shadow')
  await key('h')
  const clean = await settled()
  assert.ok(clean.dock > glass.dock + 25, 'hiding the HUD clears the refractive material')
  await key('h')
  await hud.evaluate((h) => h.style.removeProperty('opacity'))
  const [shadow] = await Promise.all([page.waitForEvent('download'), click('#save')])
  const saved = await pixels(await readFile(await shadow.path()))
  assert.ok(saved.shifted < 4 && saved.center > 80 && saved.corner > 80, 'export preserves pan')
  assert.ok(Math.abs(saved.dock - clean.dock) < 4, 'export has no glass')
  // Lose the context after convergence. A stale path cache would restore a blank frame.
  for (let attempt = 0; attempt < 2; attempt++) {
    await el('#sky').evaluate(
      (canvas) =>
        new Promise((resolve, reject) => {
          const ext = canvas.getContext('webgl2').getExtension('WEBGL_lose_context')
          if (!ext) return reject(Error('Missing WEBGL_lose_context'))
          canvas.addEventListener(
            'webglcontextlost',
            () => setTimeout(() => ext.restoreContext(), 100),
            { once: true },
          )
          canvas.addEventListener('webglcontextrestored', () => resolve(), { once: true })
          ext.loseContext()
        }),
    )
    await el('#loading').waitFor({ state: 'hidden' })
    const recovered = await settled()
    assert.ok(recovered.shifted < 4 && recovered.center > 80 && (await el('#sky').isVisible()))
  }
  await key('Home')
  await pressed('[data-preset=orbit]')
  const centered = await settled()
  assert.ok(centered.center < 4 && centered.shifted > 80, 'Home recenters')
  await page.keyboard.down('Shift')
  await drag()
  await page.keyboard.up('Shift')
  assert.ok((await settled()).shifted < 4)
  await click('[data-preset=orbit]')
  await pressed('[data-preset=orbit]')
  await key('Shift+ArrowLeft')
  assert.equal(await el('[data-preset=orbit]').getAttribute('aria-pressed'), 'false')
  await key('Home')
  await key('m')
  assert.ok(await el('#pan-mode').isChecked())
  await drag()
  assert.ok((await settled()).shifted < 4)
  await key('r')
  assert.ok(!(await el('#pan-mode').isChecked()))
  await pressed('[data-preset=orbit]')
  console.log('Verified pixel locations, framing, immersion, refraction and clean PNG export.')
  const slider = el('#zoom-range')
  const distance = async () => parseFloat(await el('#coords').textContent())
  const rail = await slider.boundingBox()
  await page.mouse.move(rail.x + rail.width / 2, rail.y + rail.height / 2)
  await page.mouse.down()
  await page.mouse.move(rail.x + rail.width / 2, rail.y + 5, { steps: 5 })
  await page.mouse.up()
  assert.equal(await distance(), 15)
  await slider.press('Home')
  assert.equal(await distance(), 110)
  await slider.press('ArrowUp')
  assert.ok((await distance()) < 110)
  await key('r')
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
  // Exercise Chrome's native touch input path, including a two-finger gesture.
  const touch = await page.context().newCDPSession(page)
  await touch.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 })
  await page.setViewportSize({ width: 390, height: 844 })
  const send = (type, ...points) =>
    touch.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    })
  const tap = async () => {
    await send('touchStart', [190, 400])
    await send('touchEnd')
  }
  await tap()
  assert.ok(await hud.isHidden())
  await tap()
  assert.ok(await hud.isVisible())
  const track = await slider.boundingBox()
  const x = track.x + track.width / 2
  await send('touchStart', [x, track.y + track.height / 2])
  await send('touchMove', [x, track.y + 4])
  const near = await distance()
  await send('touchMove', [x, track.y + track.height - 3])
  await send('touchEnd')
  assert.ok(near < 25 && (await distance()) > 90, 'dragging the zoom rail on touch')
  assert.ok(await hud.isVisible())
  const beforePinch = await distance()
  await send('touchStart', [145, 410], [240, 410])
  await send('touchMove', [110, 410], [275, 410])
  await send('touchEnd')
  assert.ok(
    (await distance()) < beforePinch && (await hud.isVisible()),
    'pinch must not toggle immersion',
  )
  await key('r')
  await click('#settings')
  await click('#pan-mode')
  await click('#dismiss')
  await send('touchStart', [150, 410])
  await send('touchMove', [200, 460])
  await send('touchEnd')
  assert.equal(await el('[data-preset=orbit]').getAttribute('aria-pressed'), 'false')
  assert.equal(await el('#inclination').textContent(), '83.5°')
  assert.ok(await hud.isVisible())
  await key('r')
  await send('touchStart', [110, 410], [225, 410])
  await send('touchMove', [145, 450], [260, 450])
  await send('touchEnd')
  assert.equal(await distance(), 44)
  assert.equal(await el('[data-preset=orbit]').getAttribute('aria-pressed'), 'false')
  await send('touchStart', [130, 410])
  await send('touchCancel')
  assert.ok(await hud.isVisible())
  await tap()
  assert.ok(await hud.isHidden())
  await tap()
  assert.ok(await hud.isVisible())
  console.log('Verified six views, drag resolution, click, touch, pinch and zoom.')
  assert.deepEqual(errors, [])
  const fallback = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await fallback.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null
  })
  await fallback.goto(url)
  await fallback.waitForSelector('#hud.static')
  assert.ok(await fallback.locator('#fallback').evaluate((i) => i.naturalWidth > 0))
  assert.ok(await fallback.locator('#save').isDisabled())
  await fallback.mouse.click(185, 400)
  assert.ok(await fallback.locator('#hud').isHidden())
  await fallback.mouse.click(185, 400)
  assert.ok(await fallback.locator('#hud').isVisible())
  await fallback.locator('#about').click()
  assert.ok(await fallback.locator('#model').isVisible())
  console.log('UI checks passed, including static fallback.')
} finally {
  await browser.close()
}
