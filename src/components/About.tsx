import { useRef } from 'react'
import { useScrollY, useElementTop, progress } from '../hooks/useScroll'
import styles from './About.module.css'

const tags = ['Azure','Cloud Architecture','React','TypeScript','Supabase','Personal Finance','Indian Markets']

export default function About() {
  const lockRef = useRef<HTMLDivElement>(null)
  const scrollY = useScrollY()
  const { top, height } = useElementTop(lockRef)

  const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
  const lerp  = (a: number, b: number, t: number) => a + (b - a) * t

  const avatarP  = progress(scrollY, top, top + height * 0.3)
  const avatarSc = lerp(0.88, 1, clamp(avatarP * 2))
  const avatarOp = lerp(0,    1, clamp(avatarP * 2))

  const ab1In  = progress(scrollY, top, top + height * 0.25)
  const ab1Out = progress(scrollY, top + height * 0.4, top + height * 0.6)
  const ab1Op  = clamp(Math.min(ab1In, 1 - ab1Out))
  const ab1Y   = lerp(30, 0, ab1In) + lerp(0, -20, ab1Out)

  const ab2P  = progress(scrollY, top + height * 0.55, top + height * 0.8)
  const ab2Op = clamp(ab2P)
  const ab2Y  = lerp(30, 0, ab2P)

  return (
    <div ref={lockRef} className={styles.lock} id="about">
      <div className={styles.sticky}>
        {/* Left – avatar */}
        <div className={styles.left}>
          <div
            className={styles.avatar}
            style={{ transform: `scale(${avatarSc})`, opacity: avatarOp }}
          >🧑‍💻</div>
          <div className={`${styles.badge} ${styles.b1}`}>
            <span className={styles.dot} style={{ background: '#22c55e' }} />
            Open to opportunities
          </div>
          <div className={`${styles.badge} ${styles.b2}`}>☁️ Azure Expert</div>
          <div className={`${styles.badge} ${styles.b3}`}>📈 INFolio Builder</div>
        </div>

        {/* Right – text */}
        <div className={styles.right}>
          <span className="sec-label" style={{ marginBottom: 20 }}>About Me</span>

          <div style={{ opacity: ab1Op, transform: `translateY(${ab1Y}px)`, willChange: 'transform,opacity' }}>
            <h2 className={styles.heading}>The person<br />behind the code.</h2>
            <p className={styles.body}>
              I'm a cloud infrastructure engineer who turns complex systems into elegant,
              efficient solutions. Whether it's optimising Azure costs or building personal
              finance dashboards, I bring the same intensity to everything I build.
            </p>
          </div>

          <div style={{ opacity: ab2Op, transform: `translateY(${ab2Y}px)`, willChange: 'transform,opacity', marginTop: 32 }}>
            <p className={styles.body}>
              Based in the UK, I'm passionate about financial independence, open-source tools,
              and software that helps people make better decisions with their money and time.
            </p>
            <div className={styles.tags}>
              {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
