import { useEffect, useState } from 'react'

export function useScrollY() {
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    let raf = 0
    const loop = () => { setScrollY(window.scrollY); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return scrollY
}

export function pct(scrollY: number, start: number, end: number) {
  if (end <= start) return 0
  return Math.min(Math.max((scrollY - start) / (end - start), 0), 1)
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
