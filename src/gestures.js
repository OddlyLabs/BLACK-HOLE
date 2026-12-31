import { clamp } from './physics.js'

// Keep the optical axis on screen. Fractions survive resizing and PNG export.
export function panBy(view, dx, dy) {
  return {
    panX: clamp(view.panX + dx, -0.5, 0.5),
    panY: clamp(view.panY + dy, -0.5, 0.5),
  }
}

function pair(points) {
  const [a, b] = points.values()
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    span: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
  }
}

// Anchor both fingers to the same starting frame. Applying deltas separately
// causes zoom drift when one finger moves first at a distance limit.
export function createGesture(view) {
  const points = new Map()
  let tap, pinch
  function anchor() {
    if (points.size === 2)
      pinch = { ...pair(points), panX: view.panX, panY: view.panY, distance: view.distance }
    else pinch = null
  }
  function begin(e, allowTap) {
    const pan = e.button === 2 || e.shiftKey || view.panMode
    const p = { x: e.clientX, y: e.clientY, pan }
    tap =
      !points.size && e.isPrimary && allowTap && e.button === 0 && !e.shiftKey
        ? { ...p, time: e.timeStamp, radius: e.pointerType === 'touch' ? 8 : 3 }
        : null
    points.set(e.pointerId, p)
    anchor()
  }
  function withinTap(e) {
    return tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) <= tap.radius
  }
  function drag(e, width, height) {
    const p = points.get(e.pointerId)
    if (!p || withinTap(e) || !width || !height) return
    tap = null
    const dx = (e.clientX - p.x) / width,
      dy = (e.clientY - p.y) / height
    p.x = e.clientX
    p.y = e.clientY
    if (!dx && !dy) return
    if (pinch) {
      const { x, y, span } = pair(points)
      return {
        ...panBy(pinch, (x - pinch.x) / width, (y - pinch.y) / height),
        distance: (pinch.distance * pinch.span) / span,
      }
    }
    if (points.size === 1)
      return p.pan
        ? panBy(view, dx, dy)
        : { tilt: view.tilt - dy * 155, azimuth: view.azimuth - dx * 4.7 }
  }
  function end(e) {
    if (!points.delete(e.pointerId)) return false
    const clicked = e.type === 'pointerup' && withinTap(e) && e.timeStamp - tap.time < 500
    tap = null
    anchor()
    return !!clicked
  }
  function cancel() {
    points.clear()
    tap = pinch = null
  }
  return {
    begin,
    drag,
    end,
    cancel,
    cancelTap() {
      tap = null
    },
    get active() {
      return points.size > 0
    },
  }
}
