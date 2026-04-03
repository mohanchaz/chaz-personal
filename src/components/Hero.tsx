import { useRef, useEffect } from 'react'
import { pct, lerp } from '../hooks/useScroll'
import styles from './Hero.module.css'

interface Props { scrollY: number }

export default function Hero({ scrollY }: Props) {
  const spacerRef = useRef<HTMLDivElement>(null)
  const titleRef  = useRef<HTMLHeadingElement>(null)
  const subRef    = useRef<HTMLParagraphElement>(null)
  const ctaRef    = useRef<HTMLDivElement>(null)
  const arrowRef  = useRef<HTMLDivElement>(null)
  const bgRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const spacer = spacerRef.current
    if (!spacer) return
    const top = spacer.offsetTop
    const h   = spacer.offsetHeight
    const vh  = window.innerHeight

    // p: 0 → 1 over the entire hero scroll budget
    const p = pct(scrollY, top, top + h - vh)

    // Title: starts full, shrinks + fades over first 40%
    const tp = Math.min(p / 0.4, 1)
    if (titleRef.current) {
      titleRef.current.style.transform = `scale(${lerp(1, 0.78, tp)}) translateY(${lerp(0, -30, tp)}px)`
      titleRef.current.style.opacity   = String(lerp(1, 0, tp))
    }

    // Sub fades in at 0% then fades out by 35%
    const sp = Math.min(p / 0.35, 1)
    if (subRef.current) {
      subRef.current.style.opacity   = String(lerp(1, 0, sp))
      subRef.current.style.transform = `translateY(${lerp(0, -20, sp)}px)`
    }

    // CTA fades out fast
    if (ctaRef.current)   ctaRef.current.style.opacity   = String(lerp(1, 0, Math.min(p / 0.2, 1)))
    if (arrowRef.current) arrowRef.current.style.opacity = String(lerp(1, 0, Math.min(p / 0.1, 1)))

    // bg radial grows
    if (bgRef.current) {
      const s = lerp(80, 120, p)
      bgRef.current.style.background = `radial-gradient(ellipse ${s}% ${s * 0.7}% at 50% 50%, rgba(37,99,235,0.07) 0%, transparent 65%)`
    }
  })

  return (
    <div ref={spacerRef} className={styles.spacer} id="about">
      <div className={styles.sticky}>
        <div ref={bgRef} className={styles.bg} />
        <div className={styles.content}>
          <div className={styles.pill}>☁️ &nbsp;Cloud Engineer · Builder · Investor</div>
          <h1 ref={titleRef} className={styles.title}>
            Hi, I'm<br /><em>Mohan.</em>
          </h1>
          <p ref={subRef} className={styles.sub}>
            I architect cloud infrastructure by day,<br />
            build personal finance tools by night.
          </p>
          <div ref={ctaRef} className={styles.cta}>
            <a className={styles.btnDark}  onClick={() => document.getElementById('work')?.scrollIntoView({behavior:'smooth'})}>Explore work</a>
            <a className={styles.btnLight} onClick={() => document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>Get in touch</a>
          </div>
        </div>
        <div ref={arrowRef} className={styles.arrow}>
          <span>scroll</span>
          <div className={styles.arrowLine} />
        </div>
      </div>
    </div>
  )
}
