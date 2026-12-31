import { Vector2, Vector4 } from 'three'

// Geometry only. The original DOM controls keep focus, hit testing and text.
export function createGlass(invalidate) {
  const surfaces = [...document.querySelectorAll('.modes, #about, #full, .dock, #near, #far, #controls')]
  const rects = surfaces.map(() => new Vector4())
  const radii = new Float32Array(surfaces.length)
  const uniforms = {
    glassCount: { value: 0 },
    glassRects: { value: rects },
    glassRadii: { value: radii },
    glassSize: { value: new Vector2() },
    glassPointer: { value: new Vector2(-1000, -1000) },
  }
  let stale = true
  let count = 0
  const observer = new ResizeObserver(() => {
    stale = true
    invalidate()
  })
  observer.observe(document.getElementById('viewport'))
  observer.observe(document.querySelector('.tools'))
  for (const el of surfaces) observer.observe(el)
  const hud = document.getElementById('hud')
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  function highlight(e) {
    const pointer = uniforms.glassPointer.value
    if (e.type === 'pointermove' && motion.matches && e.target.closest('button, .dock, .modes, #controls')) {
      pointer.set(e.clientX, e.clientY)
    } else if (pointer.x >= 0) pointer.set(-1000, -1000)
    else return
    invalidate()
  }
  hud.addEventListener('pointermove', highlight)
  hud.addEventListener('pointerleave', highlight)
  hud.addEventListener('pointercancel', highlight)
  hud.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch') highlight(e)
  })
  function update(box, exporting) {
    if (exporting || hud.hidden) {
      uniforms.glassCount.value = 0
      stale = true
      return
    }
    if (stale) {
      stale = false
      count = 0
      uniforms.glassSize.value.set(box.width, box.height)
      for (const el of surfaces) {
        const { left, top, width, height } = el.getBoundingClientRect()
        if (!width || !height) continue
        const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius)
        radii[count] = Math.min(width / 2, height / 2, radius)
        rects[count++].set(left + width / 2, top + height / 2, width / 2, height / 2)
      }
    }
    uniforms.glassCount.value = count
  }
  return { uniforms, capacity: surfaces.length, update }
}
