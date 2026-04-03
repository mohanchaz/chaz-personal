import { useRef } from 'react'
import { useScrollY, useElementTop, progress } from '../hooks/useScroll'
import styles from './Hero.module.css'

export default function Hero() {
  const lockRef = useRef<HTMLDivElement>(null)
  const scrollY = useScrollY()
  const { top, height } = useElementTop(lockRef)

  const hp = progress(scrollY, top, top + height * 0.45)
  const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  const titleScale = lerp(1, 0.82, hp)
  const titleOp    = lerp(1, 0, hp)
  const titleY     = lerp(0, -40, hp)

  const subOp = lerp(1, 0, clamp((hp - 0.1) / 0.6))
  const subY  = lerp(0, -20, hp)

  const ctaOp    = lerp(1, 0, clamp(hp * 3))
  const arrowOp  = 1 - clamp(hp * 6)

  return (
    <div ref={lockRef} className={styles.lock}>
      <div className={styles.sticky}>
        <div className={styles.bg} />
        <div className={styles.content}>
          <div className={styles.pill}>☁️ Cloud Engineer · Builder · Investor</div>

          <h1
            className={styles.title}
            style={{
              transform: `translateY(${titleY}px) scale(${titleScale})`,
              opacity: titleOp,
            }}
          >
            Hi, I'm<br /><em>Mohan.</em>
          </h1>

          <p
            className={styles.sub}
            style={{ transform: `translateY(${subY}px)`, opacity: subOp }}
          >
            I architect cloud infrastructure by day, build personal finance tools
            by night, and chase the next big idea always.
          </p>

          <div className={styles.cta} style={{ opacity: ctaOp }}>
            <a href="#work" className={`${styles.btn} ${styles.btnDark}`}
              onClick={e => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Explore my work
            </a>
            <a href="#contact" className={`${styles.btn} ${styles.btnOutline}`}
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Get in touch
            </a>
          </div>
        </div>

        <div className={styles.scrollHint} style={{ opacity: arrowOp }}>
          <span>Scroll</span>
          <div className={styles.line} />
        </div>
      </div>
    </div>
  )
}
