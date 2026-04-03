import { useRef, useEffect } from 'react'
import { pct } from '../hooks/useScroll'
import styles from './Journey.module.css'

interface Props { scrollY: number }

const cards = [
  { num:'01', year:'Education',   title:'Computer Science Degree',   body:'Built the foundation: algorithms, systems, and a love for solving hard problems that would shape everything that followed.' },
  { num:'02', year:'Early Career', title:'IT & Infrastructure',       body:'Hands-on work with servers, networking, and on-prem infrastructure — the start of a deep fascination with how systems scale.' },
  { num:'03', year:'Cloud Era',    title:'Azure Cloud Engineering',   body:'Designing resilient, cost-optimised cloud infrastructure. Reservations, savings plans, utilisation reporting in GBP.' },
  { num:'04', year:'Side Project', title:'Built INFolio',             body:'A full-stack portfolio tracker for the Indian market. React 18 + TypeScript + Supabase. Built for myself, polished for everyone.' },
  { num:'05', year:'Now',          title:"What's Next",               body:'Deeper into cloud cost intelligence, new side projects, and always learning. The best chapter is still being written.' },
]

export default function Journey({ scrollY }: Props) {
  const spacerRef  = useRef<HTMLDivElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)
  const cardRefs   = useRef<(HTMLDivElement|null)[]>([])
  const dotRefs    = useRef<(HTMLButtonElement|null)[]>([])

  useEffect(() => {
    const spacer = spacerRef.current
    const track  = trackRef.current
    if (!spacer || !track) return

    const top = spacer.offsetTop
    const h   = spacer.offsetHeight
    const vh  = window.innerHeight
    const end = top + h - vh

    const raw = pct(scrollY, top, end) * cards.length
    const idx = Math.min(Math.floor(raw), cards.length - 1)

    // slide track
    track.style.transform = `translateX(${-idx * 100}vw)`

    // highlight active card num
    cardRefs.current.forEach((c, i) => {
      if (!c) return
      const numEl = c.querySelector('[data-num]') as HTMLElement
      if (numEl) numEl.style.color = i === idx ? 'var(--accent)' : 'var(--border)'
    })

    // dots
    dotRefs.current.forEach((d, i) => {
      if (d) d.dataset.active = String(i === idx)
    })
  })

  const scrollToCard = (i: number) => {
    const spacer = spacerRef.current
    if (!spacer) return
    const top = spacer.offsetTop
    const h   = spacer.offsetHeight
    const vh  = window.innerHeight
    window.scrollTo({ top: top + (i / cards.length) * (h - vh) + 8, behavior: 'smooth' })
  }

  return (
    <div ref={spacerRef} className={styles.spacer} id="journey">
      <div className={styles.sticky}>
        <div className={styles.header}>
          <span className={styles.label}>My journey</span>
          <h2 className={styles.h2}>The road so far.</h2>
        </div>

        <div className={styles.trackWrap}>
          <div ref={trackRef} className={styles.track}>
            {cards.map((c, i) => (
              <div key={i} ref={el => { cardRefs.current[i] = el }} className={styles.card}>
                <div className={styles.cardInner}>
                  <div data-num className={styles.num} style={{ color: i===0?'var(--accent)':'var(--border)' }}>{c.num}</div>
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
            <button key={i} ref={el => { dotRefs.current[i] = el }}
              className={styles.dot} data-active={i===0}
              onClick={() => scrollToCard(i)} />
          ))}
        </div>
      </div>
    </div>
  )
}
