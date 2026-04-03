import { useRef, useEffect } from 'react'
import { pct, lerp } from '../hooks/useScroll'
import styles from './About.module.css'

interface Props { scrollY: number }

export default function About({ scrollY }: Props) {
  const spacerRef = useRef<HTMLDivElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)
  const block1Ref = useRef<HTMLDivElement>(null)
  const block2Ref = useRef<HTMLDivElement>(null)
  const tagsRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const spacer = spacerRef.current
    if (!spacer) return
    const top = spacer.offsetTop
    const h   = spacer.offsetHeight
    const vh  = window.innerHeight
    const end = top + h - vh

    // Avatar: scale in 0→15% of section
    const avatarP = pct(scrollY, top, top + (end - top) * 0.2)
    if (avatarRef.current) {
      avatarRef.current.style.opacity   = String(lerp(0, 1, avatarP))
      avatarRef.current.style.transform = `scale(${lerp(0.85, 1, avatarP)})`
    }

    // Block 1: fade in 0→20%, fade out 45→65%
    const b1In  = pct(scrollY, top, top + (end - top) * 0.25)
    const b1Out = pct(scrollY, top + (end - top) * 0.5, top + (end - top) * 0.7)
    const b1Op  = Math.min(b1In, 1 - b1Out)
    const b1Y   = lerp(24, 0, b1In) + lerp(0, -24, b1Out)
    if (block1Ref.current) {
      block1Ref.current.style.opacity   = String(Math.max(0, b1Op))
      block1Ref.current.style.transform = `translateY(${b1Y}px)`
    }

    // Block 2: fade in 60→80%
    const b2In = pct(scrollY, top + (end - top) * 0.62, top + (end - top) * 0.85)
    if (block2Ref.current) {
      block2Ref.current.style.opacity   = String(b2In)
      block2Ref.current.style.transform = `translateY(${lerp(24, 0, b2In)}px)`
    }

    // Tags: stagger in after block2
    const tagsP = pct(scrollY, top + (end - top) * 0.75, top + (end - top) * 0.95)
    if (tagsRef.current) {
      tagsRef.current.style.opacity   = String(tagsP)
      tagsRef.current.style.transform = `translateY(${lerp(16, 0, tagsP)}px)`
    }
  })

  const tags = ['Azure','Cloud Architecture','React 18','TypeScript','Supabase','Personal Finance','Indian Markets']

  return (
    <div ref={spacerRef} className={styles.spacer}>
      <div className={styles.sticky}>

        {/* Left: avatar + badges */}
        <div className={styles.left}>
          <div ref={avatarRef} className={styles.avatarWrap}>
            <div className={styles.avatar}>🧑‍💻</div>
            <div className={`${styles.badge} ${styles.b1}`}>
              <span className={styles.dot} style={{background:'#22c55e'}}/>Open to opportunities
            </div>
            <div className={`${styles.badge} ${styles.b2}`}>☁️ Azure Expert</div>
            <div className={`${styles.badge} ${styles.b3}`}>📈 INFolio Builder</div>
          </div>
        </div>

        {/* Right: text layers */}
        <div className={styles.right}>
          <div className={styles.label}>About Me</div>

          <div ref={block1Ref} className={styles.block} style={{opacity:0,transform:'translateY(24px)'}}>
            <h2 className={styles.h2}>The person<br/>behind the code.</h2>
            <p className={styles.p}>
              I'm a cloud infrastructure engineer who turns complex systems into elegant,
              efficient solutions. Whether it's optimising Azure costs or building personal
              finance dashboards, I bring the same intensity to everything.
            </p>
          </div>

          <div ref={block2Ref} className={styles.block} style={{opacity:0,transform:'translateY(24px)',position:'absolute',top:0,left:0,right:0,padding:'inherit'}}>
            <p className={styles.p}>
              Based in the UK, I'm passionate about financial independence, open-source tools,
              and software that helps people make better decisions with their money and time.
            </p>
            <div ref={tagsRef} className={styles.tags} style={{opacity:0,transform:'translateY(16px)'}}>
              {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
