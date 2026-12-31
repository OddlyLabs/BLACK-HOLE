import test from 'node:test'
import assert from 'node:assert/strict'
import { createGesture, panBy } from '../src/gestures.js'

const view = () => ({ panX: 0, panY: 0, panMode: false, tilt: 83.5, azimuth: 0, distance: 44 })
function at(id, x, y, extra = {}) {
  return {
    pointerId: id,
    clientX: x,
    clientY: y,
    isPrimary: id === 1,
    pointerType: 'touch',
    timeStamp: 50,
    button: 0,
    type: 'pointerup',
    ...extra,
  }
}

test('clamp the optical axis, allow immediate reversal and preserve other settings', () => {
  const state = view()
  const edge = panBy(state, 4, -7)
  assert.deepEqual(edge, { panX: 0.5, panY: -0.5 })
  assert.deepEqual(panBy(edge, -0.1, 0.1), { panX: 0.4, panY: -0.4 })
  assert.deepEqual(state, view())
})
test('ordinary drag orbits, while shift, right button and pan mode translate', () => {
  for (const options of [{}, { shiftKey: true }, { button: 2 }, { panMode: true }]) {
    const state = { ...view(), panMode: !!options.panMode }
    const g = createGesture(state)
    g.begin(at(1, 300, 200, options), true)
    const change = g.drag(at(1, 400, 150), 1000, 500)
    assert.deepEqual(
      change,
      Object.keys(options).length ? { panX: 0.1, panY: -0.1 } : { tilt: 99, azimuth: -4.7 * 0.1 },
    )
    g.drag(at(1, 300, 200), 1000, 500)
    assert.equal(g.end(at(1, 300, 200)), false)
  }
})
test('jitter is a tap, long press, panel dismissal, cancel and lost capture are not', () => {
  for (const [extra, allow, expected] of [
    [{}, true, true],
    [{ timeStamp: 550 }, true, false],
    [{}, false, false],
    [{ type: 'pointercancel' }, true, false],
    [{ type: 'lostpointercapture' }, true, false],
  ]) {
    const g = createGesture(view())
    g.begin(at(1, 20, 30), allow)
    if (allow) assert.equal(g.drag(at(1, 24, 33), 100, 100), undefined)
    assert.equal(g.end(at(1, 24, 33, extra)), expected)
    assert.equal(g.active, false)
  }
})
test('two-finger pan at the near limit has no zoom drift, pinch can also translate', () => {
  const state = { ...view(), distance: 15 }
  const g = createGesture(state)
  g.begin(at(1, 100, 100), true)
  g.begin(at(2, 200, 100), true)
  Object.assign(state, g.drag(at(2, 225, 110), 500, 500), { distance: 15 })
  assert.deepEqual(g.drag(at(1, 125, 110), 500, 500), { distance: 15, panX: 0.05, panY: 0.02 })
  assert.deepEqual(g.drag(at(2, 175, 110), 500, 500), { distance: 30, panX: 0, panY: 0.02 })
  assert.equal(g.end(at(2, 175, 110)), false)
  assert.equal(g.drag(at(1, 125, 110), 500, 500), undefined)
  assert.equal(g.end(at(1, 125, 110)), false)
})
test('a third finger suspends zoom and interruption clears all pointers', () => {
  const g = createGesture(view())
  for (let i = 1; i <= 3; i++) g.begin(at(i, i * 100, 10), true)
  assert.equal(g.drag(at(1, 50, 10), 500, 500), undefined)
  g.end(at(3, 300, 10))
  assert.equal(g.drag(at(2, 350, 10), 500, 500).distance, 22)
  g.cancel()
  assert.equal(g.drag(at(2, 200, 10), 500, 500), undefined)
  assert.equal(g.end(at(1, 50, 10)), false)
  g.begin(at(1, 10, 10), true)
  assert.equal(g.end(at(1, 10, 10)), true)
})
