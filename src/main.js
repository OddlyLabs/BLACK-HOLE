import './style.css'
import { createGesture, panBy } from './gestures.js'
import { createGlass } from './glass.js'
import orbit from './orbit.webp?inline'
import edge from './edge.webp?inline'
import pole from './pole.webp?inline'
import nearView from './close.webp?inline'
import wide from './wide.webp?inline'
import below from './below.webp?inline'
import preview from './kerr-preview.jpg?inline'
import { createRenderer } from './render.js'
import { isco, horizon, presets, presetDistances, clamp } from './physics.js'

const $ = (id) => document.getElementById(id)
const canvas = $('sky'),
  viewport = $('viewport')
const initial = {
  spin: 0.92,
  distance: presetDistances.orbit,
  tilt: presets.orbit,
  exposure: 0,
  mode: 0,
  azimuth: 0,
  panX: 0,
  panY: 0,
  panMode: false,
  time: 0,
  quality: 'auto',
  animate: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  rotate: false,
}
const state = { ...initial }
const zoom = $('zoom-range')
const minDistance = 15,
  maxDistance = 110
const distanceRatio = maxDistance / minDistance
$('fallback').src = preview
for (const button of document.querySelectorAll('[data-preset]')) {
  button.querySelector('img').src = { orbit, edge, pole, close: nearView, wide, below }[
    button.dataset.preset
  ]
}
let resumeMotion = null
function isPlaying() {
  return state.rotate || (state.mode === 0 && state.animate)
}
function togglePlayback() {
  if (failed) return
  if (isPlaying()) {
    resumeMotion = { animate: state.animate, rotate: state.rotate }
    state.rotate = false
    if (!state.mode) state.animate = false
  } else if (resumeMotion) {
    Object.assign(state, resumeMotion)
    resumeMotion = null
  } else if (state.mode) state.rotate = true
  else state.animate = true
  sync()
}
const modes = [
  ['optical', '吸积盘辐射随光线弯曲，多普勒效应让一侧更亮。', ''],
  [
    'shadow',
    '移除吸积盘，用均匀背光标出被黑洞捕获的光线。',
    '黑色 · 被捕获　 灰蓝 · 逃逸　 紫色 · 未分类',
  ],
  ['lensing', '用天球网格对照远处星光的偏折和重像。', '橙线 · 天球赤道　 蓝线 · 经纬网'],
]
let engine,
  animationFrame,
  failed = false,
  dirty = true,
  motionUntil = 0,
  lastFrame = 0,
  lastPaint = 0,
  toastTimeout,
  exporting = false
function notify(message) {
  const el = $('toast')
  el.textContent = message
  el.hidden = false
  clearTimeout(toastTimeout)
  toastTimeout = setTimeout(() => (el.hidden = true), 3300)
}
function sync() {
  for (const id of ['spin', 'exposure']) {
    const input = $(id)
    input.value = state[id]
    input.style.setProperty(
      '--pct',
      (100 * (input.value - input.min)) / (input.max - input.min) + '%',
    )
  }
  $('spin-out').value = state.spin.toFixed(Math.round(state.spin * 1000) % 10 === 0 ? 2 : 3)
  $('exposure-out').value = (state.exposure >= 0 ? '+' : '') + state.exposure.toFixed(1)
  $('animate').checked = state.animate
  $('pan-mode').checked = state.panMode
  canvas.classList.toggle('pan', state.panMode)
  $('drag-hint').textContent = state.panMode ? '拖动平移' : '拖动环绕'
  $('rotate').setAttribute('aria-pressed', state.rotate)
  $('spin-value').textContent = $('spin-out').value
  $('near').disabled = state.distance <= minDistance || failed
  $('far').disabled = state.distance >= maxDistance || failed
  const distanceFraction = Math.log(state.distance / minDistance) / Math.log(distanceRatio)
  zoom.value = Math.round((1 - distanceFraction) * zoom.max)
  zoom.setAttribute('aria-valuetext', state.distance.toFixed(1) + ' rɡ')
  zoom.parentElement.style.setProperty('--zoom', 100 * distanceFraction + '%')
  $('animate').disabled = state.mode !== 0 || failed
  const playback = $('playback'),
    playing = isPlaying()
  playback.classList.toggle('paused', !playing)
  $('signal').textContent = playing ? '实时渲染' : '静止观测'
  playback.title = playing ? '暂停动画' : state.mode ? '开始环绕' : '继续动画'
  playback.setAttribute('aria-label', playback.title)
  playback.querySelector('path').setAttribute('d', playing ? 'M8 5v14M16 5v14' : 'M7 5L18 12L7 19Z')
  $('quality').value = state.quality
  $('horizon').innerHTML = horizon(state.spin).toFixed(2) + ' <small>rɡ</small>'
  $('isco').innerHTML = isco(state.spin).toFixed(2) + ' <small>rɡ</small>'
  $('inclination').innerHTML = state.tilt.toFixed(1) + '<small>°</small>'
  $('coords').textContent = state.distance.toFixed(1) + ' rɡ'
  document
    .querySelectorAll('[data-preset]')
    .forEach((b) =>
      b.setAttribute(
        'aria-pressed',
        !state.panX &&
          !state.panY &&
          Math.abs(presets[b.dataset.preset] - state.tilt) < 0.001 &&
          Math.abs(presetDistances[b.dataset.preset] - state.distance) < 0.001,
      ),
    )
  document
    .querySelectorAll('[data-mode]')
    .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.mode === state.mode))
  const [, description, legend] = modes[state.mode]
  $('mode-description').textContent = description
  $('legend').hidden = !legend
  $('legend').textContent = legend
  dirty = true
}
function move() {
  motionUntil = performance.now() + 110
  sync()
}
function setView(tilt, distance, azimuth) {
  state.tilt = clamp(tilt, 0.2, 179.8)
  if (Math.abs(state.tilt - 90) < 0.02) state.tilt = state.tilt < 90 ? 89.98 : 90.02
  state.distance = clamp(distance, minDistance, maxDistance)
  state.azimuth = azimuth % (Math.PI * 2)
  move()
}
function reset() {
  cancelGesture()
  Object.assign(state, initial)
  resumeMotion = null
  motionUntil = 0
  sync()
}
function fail(error) {
  console.error(error)
  failed = true
  $('loading').hidden = true
  canvas.hidden = true
  $('fallback').hidden = false
  $('view-status').lastElementChild.textContent = '需启用 WebGL 2'
  $('signal').textContent = '静态预览'
  $('hud').classList.add('static')
  panel(false)
  notify('当前为静态预览，请启用 WebGL 2 和硬件加速')
  for (const el of document.querySelectorAll(
    '.modes button,.presets button,.zoom button,#zoom-range,#controls input,#controls select,#save,#playback,#rotate,#reset',
  ))
    el.disabled = true
  $('mode-description').textContent =
    '当前环境无法运行 WebGL 2 浮点渲染。请在启用硬件加速的浏览器中打开。'
}
$('reset').onclick = reset
$('playback').onclick = togglePlayback
function panel(open) {
  const focused = $('controls').contains(document.activeElement)
  $('controls').hidden = !open
  $('settings').setAttribute('aria-expanded', open)
  if (open) $('dismiss').focus({ preventScroll: true })
  else if (focused) $('settings').focus()
}
$('settings').onclick = () => panel($('controls').hidden)
// Return pointer users to the scene without stealing keyboard focus from buttons.
$('hud').addEventListener('click', (e) => {
  if (
    e.detail &&
    e.target.closest('button') &&
    e.target.closest('.presets,.modes,.zoom,.dock') &&
    $('controls').hidden &&
    !failed
  )
    canvas.focus({ preventScroll: true })
})
$('dismiss').onclick = () => panel(false)
// Dismissing a panel with a tap must not also enter the immersive view.
let dismissPointer = null
viewport.addEventListener(
  'pointerdown',
  (e) => {
    if (!e.target.closest('#controls,#settings') && !$('controls').hidden) {
      if (e.target === canvas) dismissPointer = e.pointerId
      panel(false)
    }
  },
  true,
)
let revealTimer
function clean(on, showButton = false) {
  panel(false)
  dirty = true
  $('hud').hidden = on
  $('reveal').hidden = !on
  clearTimeout(revealTimer)
  $('reveal').classList.toggle('idle', !showButton)
  if (on && showButton) revealTimer = setTimeout(() => $('reveal').classList.add('idle'), 1800)
  if (!failed) canvas.focus({ preventScroll: true })
}
$('clean').onclick = () => clean(true, true)
$('reveal').onclick = () => clean(false)
// The static fallback has no canvas to receive pointer events.
viewport.addEventListener('click', (e) => {
  if (failed && e.target === viewport) clean(!$('hud').hidden)
})
const glass = createGlass(() => {
  dirty = true
})
$('about').onclick = () => $('model').showModal()
$('close').onclick = () => $('model').close()
$('model').addEventListener('click', (e) => {
  if (
    e.target === $('model') &&
    (e.clientX < e.target.getBoundingClientRect().left ||
      e.clientX > e.target.getBoundingClientRect().right ||
      e.clientY < e.target.getBoundingClientRect().top ||
      e.clientY > e.target.getBoundingClientRect().bottom)
  )
    e.target.close()
})
for (const id of ['spin', 'exposure'])
  $(id).oninput = (e) => {
    state[id] = +e.target.value
    id === 'spin' ? move() : sync()
  }
$('animate').onchange = (e) => {
  resumeMotion = null
  state.animate = e.target.checked
  sync()
}
$('pan-mode').onchange = (e) => {
  state.panMode = e.target.checked
  sync()
}
$('rotate').onclick = () => {
  resumeMotion = null
  state.rotate = !state.rotate
  sync()
}
// Match the logarithmic wheel scale. Native range handles touch, mouse and keyboard.
zoom.oninput = () => {
  const distance = minDistance * distanceRatio ** (1 - zoom.valueAsNumber / zoom.max)
  setView(state.tilt, distance, state.azimuth)
}
zoom.onchange = finishMotion
$('near').onclick = () => setView(state.tilt, state.distance * 0.87, state.azimuth)
$('far').onclick = () => setView(state.tilt, state.distance / 0.87, state.azimuth)
$('quality').onchange = (e) => {
  state.quality = e.target.value
  sync()
}
document.querySelectorAll('[data-mode]').forEach(
  (b) =>
    (b.onclick = () => {
      resumeMotion = null
      state.mode = +b.dataset.mode
      sync()
    }),
)
document.querySelectorAll('[data-preset]').forEach(
  (b) =>
    (b.onclick = () => {
      cancelGesture()
      state.panX = state.panY = 0
      state.tilt = presets[b.dataset.preset]
      state.distance = presetDistances[b.dataset.preset]
      sync()
    }),
)
$('full').onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else
    try {
      await viewport.requestFullscreen()
    } catch {
      clean(true)
      notify('浏览器不支持全屏，已隐藏界面')
    }
  updateFull()
}
function updateFull() {
  const full = !!document.fullscreenElement
  $('full')
    .querySelector('use')
    .setAttribute('href', full ? '#collapse' : '#expand')
  const name = full ? '退出全屏 (F)' : '全屏 (F)'
  $('full').setAttribute('aria-label', name)
  $('full').title = name
  document.body.style.overflow = full ? 'hidden' : ''
  dirty = true
}
document.addEventListener('fullscreenchange', updateFull)
function finishMotion() {
  if (motionUntil) {
    motionUntil = 0
    dirty = true
  }
}
const gesture = createGesture(state)
canvas.oncontextmenu = (e) => e.preventDefault()
canvas.onpointerdown = (e) => {
  if (failed || (e.button !== 0 && e.button !== 2)) return
  canvas.setPointerCapture(e.pointerId)
  gesture.begin(e, e.pointerId !== dismissPointer)
  dismissPointer = null
}
canvas.onpointermove = dragPointer
function dragPointer(e) {
  if (!gesture.active) return
  const change = gesture.drag(e, canvas.clientWidth, canvas.clientHeight)
  if (!change) return
  const { tilt, distance, azimuth, panX, panY } = { ...state, ...change }
  state.panX = panX
  state.panY = panY
  setView(tilt, distance, azimuth)
}
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(name, (e) => {
    if (!gesture.active) return
    if (name === 'pointerup') dragPointer(e)
    if (gesture.end(e)) clean(!$('hud').hidden)
    if (!gesture.active) finishMotion()
  })
}
function cancelGesture() {
  gesture.cancel()
  dismissPointer = null
  finishMotion()
}
window.addEventListener('blur', cancelGesture)
document.addEventListener('visibilitychange', cancelGesture)
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    gesture.cancelTap()
    setView(
      state.tilt,
      state.distance * Math.exp(clamp(e.deltaY * (e.deltaMode ? 16 : 1), -200, 200) * 0.0014),
      state.azimuth,
    )
  },
  { passive: false },
)
window.addEventListener('keydown', (e) => {
  if ($('model').open || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === 'Escape') {
    if ($('hud').hidden) clean(false)
    else if (!$('controls').hidden) panel(false)
    return
  }
  if (e.target.matches('select,input') && e.target !== zoom) return
  if (e.key.toLowerCase() === 'h' && !e.repeat) clean(!$('hud').hidden)
  if (e.key.toLowerCase() === 'f' && !e.repeat) $('full').click()
  if (failed) return
  if (e.key.toLowerCase() === 'r') reset()
  if (e.code === 'Space' && !e.target.matches('button')) {
    e.preventDefault()
    if (!e.repeat) togglePlayback()
  }
  if (e.key.toLowerCase() === 'm' && !e.repeat) {
    state.panMode = !state.panMode
    sync()
    notify(state.panMode ? '拖动平移 · M 切换环绕' : '拖动环绕 · M 切换平移')
  }
  if (e.key === 'Home' && e.target !== zoom) {
    e.preventDefault()
    cancelGesture()
    state.panX = state.panY = 0
    sync()
  }
  if (e.target !== canvas) return
  if (e.shiftKey && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault()
    gesture.cancelTap()
    const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')
    const dy = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp')
    Object.assign(state, panBy(state, dx * 0.03, dy * 0.03))
    move()
    return
  }
  const { tilt, distance, azimuth } = state
  const actions = {
    ArrowUp: [tilt - 3, distance, azimuth],
    ArrowDown: [tilt + 3, distance, azimuth],
    ArrowLeft: [tilt, distance, azimuth - 0.13],
    ArrowRight: [tilt, distance, azimuth + 0.13],
    '+': [tilt, distance * 0.9, azimuth],
    '=': [tilt, distance * 0.9, azimuth],
    '-': [tilt, distance * 1.1, azimuth],
  }
  if (Object.hasOwn(actions, e.key)) {
    e.preventDefault()
    gesture.cancelTap()
    setView(...actions[e.key])
  }
})
$('save').onclick = async () => {
  if (!engine || failed || exporting) return
  exporting = true
  $('save').disabled = true
  $('view-status').lastElementChild.textContent = '正在输出 PNG'
  try {
    const snapshot = { ...state }
    const frameSize = canvas.getBoundingClientRect()
    let progress
    do {
      await new Promise(requestAnimationFrame)
      if (failed) throw Error('渲染中断')
      progress = engine.draw(snapshot, false, true, frameSize)
      $('view-status').lastElementChild.textContent =
        '正在输出 PNG · ' + progress.samples + '/' + progress.target
    } while (progress.samples < progress.target)
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
    if (!blob) throw Error('PNG 导出失败')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'kerr-' + modes[snapshot.mode][0] + '-' + Date.now() + '.png'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
    notify('已生成 ' + canvas.width + ' × ' + canvas.height + ' PNG')
  } catch (error) {
    console.error(error)
    notify('导出失败，请降低画面尺寸后重试')
  } finally {
    exporting = false
    $('save').disabled = failed
    dirty = true
  }
}
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  cancelGesture()
  cancelAnimationFrame(animationFrame)
  $('loading').hidden = false
  failed = true
})
canvas.addEventListener('webglcontextrestored', () => {
  // Three.js restores its own resources. Keep one renderer and one frame loop.
  if (!engine || canvas.hidden) return
  engine.invalidate()
  failed = false
  $('save').disabled = exporting
  sync()
  animationFrame = requestAnimationFrame(frame)
})
function frame(now) {
  if (failed) return
  const dt = Math.min(0.1, (now - lastFrame) / 1000)
  lastFrame = now
  if (!exporting && !document.hidden) {
    if (state.animate && !state.mode) state.time += dt * 2.1
    if (state.rotate) state.azimuth = (state.azimuth + dt * 0.095) % (2 * Math.PI)
    const moving = now < motionUntil
    const dynamic = isPlaying()
    if (
      dirty ||
      (!moving && motionUntil) ||
      (dynamic && now - lastPaint >= (engine.software ? 95 : 16))
    ) {
      if (!moving) motionUntil = 0
      try {
        const { w, h, samples, target } = engine.draw(state, moving)
        $('loading').hidden = true
        $('fallback').hidden = true
        const label =
          w + ' × ' + h + (moving ? ' · 交互中' : target > 1 ? ' · ' + samples + '× SSAA' : '')
        const status = $('view-status').lastElementChild
        if (status.textContent !== label) status.textContent = label
        dirty = samples < target
        lastPaint = now
      } catch (error) {
        fail(error)
        return
      }
    }
  }
  animationFrame = requestAnimationFrame(frame)
}
function start() {
  try {
    engine = createRenderer(canvas, glass)
    sync()
    animationFrame = requestAnimationFrame(frame)
  } catch (error) {
    fail(error)
  }
}
sync()
requestAnimationFrame(start)
