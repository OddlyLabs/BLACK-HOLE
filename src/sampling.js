// Opposing pairs keep the centroid at pixel center after each refinement pair.
export const offsets = [
  [0, 0], [.36, .14], [-.36, -.14], [-.14, .36], [.14, -.36],
  [.42, -.32], [-.42, .32], [.32, .42], [-.32, -.42]
]

export function sampleCount(state, moving, exporting, software) {
  if (software) return 1
  if (exporting) return 5
  if (moving || state.rotate || (state.animate && state.mode === 0)) return 1
  return {fast:1, auto:5, high:5, ultra:9}[state.quality]
}

// The HDR buffer stores a running mean. Exposure only affects its display.
export function nextSample(previous, key, target) {
  const count = previous.key === key && previous.count <= target ? previous.count : 0
  return {key, count:Math.min(count + 1, target), update:count < target}
}
