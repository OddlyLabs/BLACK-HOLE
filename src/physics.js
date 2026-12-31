// Geometrized units G = M = c = 1. Prograde equatorial circular orbits.
export function horizon(a) { return 1 + Math.sqrt(1 - a*a) }
export function isco(a) {
  const z1 = 1 + Math.cbrt(1-a*a) * (Math.cbrt(1+a) + Math.cbrt(1-a))
  const z2 = Math.sqrt(3*a*a + z1*z1)
  return 3 + z2 - Math.sqrt((3-z1) * (3+z1+2*z2))
}
export const presets = {orbit: 83.5, edge: 87.5, pole: 2, close: 86, wide: 65, below: 103}
export const presetDistances = {orbit: 44, edge: 44, pole: 76, close: 27, wide: 92, below: 51}
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
