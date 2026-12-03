// Horizontal placement on the 720-wide sky map. The map is turned so that the route sits in the middle.
export function centerOffset(ras) {
  if (!ras.length) return 0
  const middle = (Math.min(...ras) + Math.max(...ras)) / 2
  return ((((180 - middle) % 360) + 540) % 360) - 180
}

export const mapX = (ra, offset) => ((((360 - ra - offset) * 2) % 720) + 720) % 720
