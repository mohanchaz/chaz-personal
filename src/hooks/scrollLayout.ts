/**
 * THE SCROLL TIMELINE
 * Every section owns a precise px range.
 * The total page height = sum of all ranges.
 * 1 VH = 1 screen height worth of scroll.
 */

export const VH = () => (typeof window !== 'undefined' ? window.innerHeight : 800)

// Each section's scroll budget in VH multiples
export const SECTIONS = {
  hero:    { start: () => 0,                         duration: () => VH() * 3 },
  about:   { start: () => VH() * 3,                  duration: () => VH() * 3 },
  work:    { start: () => VH() * 6,                  duration: () => VH() * 4 },
  hobbies: { start: () => VH() * 10,                 duration: () => VH() * 0 }, // normal flow
  journey: { start: () => VH() * 10 + 900,           duration: () => VH() * 5 }, // rough, recalculated live
  contact: { start: () => VH() * 15 + 900,           duration: () => VH() * 0 },
}
