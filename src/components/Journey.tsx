import { useRef } from 'react'
import { useScrollY, useElementTop } from '../hooks/useScroll'
import styles from './Journey.module.css'

const cards = [
  { num: '01', year: 'Education', title: 'Computer Science Degree', body: 'Built the foundation: algorithms, systems, and a love for solving hard problems that would shape everything that followed.' },
  { num: '02', year: 'Early Career', title: 'IT & Infrastructure', body: 'Hands-on work with servers, networking, and on-prem infrastructure. The start of a deep fascination with how systems scale.' },
  { num: '03', year: 'Cloud Era', title: 'Azure Cloud Engineering', body: 'Designing resilient, cost-optimised cloud infrastructure for enterprise workloads. Reservations, savings plans, utilisation reporting — in GBP.' },
  { num: '04', year: 'Side Project', title: 'Built INFolio', body: 'A full-stack portfolio tracker for the Indian market. React 18 + TypeScript + Supabase. Built for myself, polished for everyone.' },
  { num: '05', year: 'Now', title: "What's Next", body: 'Deeper into cloud cost intelligence, new side projects, and always learning. The best chapter is the one still being written.' },
]

export default function Journey() {
  const lockRef = useRef<HTMLDivElement>(null)
  const scrollY = useScrollY()
  const { top, height } = useElementTop(lockRef)
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800

  const rawP = (scrollY - top) / (height - vh)
  const p = Math.min(Math.max(rawP, 0), 1)
  const idx = Math.min(Math.floor(p * cards.length), cards.length - 1)
  const trackX = -idx * 100

  const scrollToCard = (i: number) => {
    const target = top + (i / cards.length) * (height - vh) + 10
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  return (
    <div ref={lockRef} className={styles.lock} id="journey">
      <div className={styles.sticky}>
        <div className={styles.header}>
          <span className="sec-label" style={{ textAlign: 'center', marginBottom: 8 }}>My journey</span>
          <h2 className={styles.heading}>The road so far.</h2>
        </div>

        <div className={styles.trackWrap}>
          <div
            className={styles.track}
            style={{ transform: `translateX(${trackX}vw)` }}
          >
            {cards.map((c, i) => (
              <div key={i} className={`${styles.card} ${i === idx ? styles.cardActive : ''}`}>
                <div className={styles.cardInner}>
                  <div className={styles.num}>{c.num}</div>
                  <div className={styles.content}>
                    <div className={styles.year}>{c.year}</div>
                    <h3 className={styles.title}>{c.title}</h3>
                    <p className={styles.body}>{c.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.dots}>
          {cards.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === idx ? styles.dotActive : ''}`}
              onClick={() => scrollToCard(i)}
              aria-label={`Card ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
