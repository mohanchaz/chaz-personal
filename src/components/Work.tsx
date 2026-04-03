import { useRef, useEffect } from 'react'
import { pct, lerp } from '../hooks/useScroll'
import styles from './Work.module.css'

interface Props { scrollY: number }

const panels = [
  { icon:'☁️', color:'#bfdbfe', title:'Cloud\nInfrastructure.', body:'Designing and managing scalable Azure environments that power enterprise workloads — from reservations to savings plans, keeping systems lean and resilient.', s1:'99.9%', l1:'Uptime target', s2:'Azure', l2:'Primary cloud' },
  { icon:'📊', color:'#bbf7d0', title:'Cost\nOptimisation.',   body:'Turning raw Azure CSV reservation data into clear GBP savings reports. Finding inefficiencies, quantifying impact, making every pound count.',           s1:'£££',   l1:'Savings found',  s2:'Data', l2:'Driven decisions' },
  { icon:'💰', color:'#fef08a', title:'WealthTrack\n/ INFolio.', body:'A React 18 + TypeScript + Supabase portfolio tracker for the Indian market — Zerodha stocks, mutual funds, crypto, FDs, and more.',                   s1:'INR',   l1:'Denominated',    s2:'Full stack', l2:'React + Supabase' },
  { icon:'🛠️', color:'#ddd6fe', title:'Side\nProjects.',       body:'From Supabase Edge Function email backups to rebalancing dashboards and analytics charts — I build the tools I wish existed.',                             s1:'∞',     l1:'Ideas in queue', s2:'Always', l2:'Shipping' },
]

export default function Work({ scrollY }: Props) {
  const spacerRef = useRef<HTMLDivElement>(null)
  // refs for each panel's visual + text
  const vizRefs  = useRef<(HTMLDivElement|null)[]>([])
  const textRefs = useRef<(HTMLDivElement|null)[]>([])
  const dotRefs  = useRef<(HTMLButtonElement|null)[]>([])

  useEffect(() => {
    const spacer = spacerRef.current
    if (!spacer) return
    const top = spacer.offsetTop
    const h   = spacer.offsetHeight
    const vh  = window.innerHeight
    const end = top + h - vh

    // Current fractional panel index
    const raw = pct(scrollY, top, end) * panels.length
    const idx = Math.min(Math.floor(raw), panels.length - 1)
    // How far into this panel: 0→1
    const within = raw - idx

    panels.forEach((_, i) => {
      const viz  = vizRefs.current[i]
      const text = textRefs.current[i]
      const dot  = dotRefs.current[i]

      // Each panel: fade in for first 30% of its slot, full for middle, fade out last 30%
      let op = 0
      let ty = 0
      if (i === idx) {
        // entering or fully visible
        op = Math.min(within / 0.3, 1)
        ty = lerp(20, 0, Math.min(within / 0.3, 1))
        // if on last panel show full
        if (i === panels.length - 1) { op = 1; ty = 0 }
      } else if (i === idx - 1) {
        // exiting
        op = lerp(1, 0, Math.min(within / 0.3, 1))
        ty = lerp(0, -20, Math.min(within / 0.3, 1))
      } else if (i < idx) {
        op = 0
      } else {
        op = 0
      }

      // First panel always visible before any scroll
      if (scrollY < top + 10 && i === 0) { op = 1; ty = 0 }

      if (viz)  { viz.style.opacity  = String(op); viz.style.transform  = `translateY(${ty}px)` }
      if (text) { text.style.opacity = String(op); text.style.transform = `translateY(${ty}px)` }
      if (dot)  { dot.dataset.active = String(i === idx) }
    })
  })

  const scrollToPanel = (i: number) => {
    const spacer = spacerRef.current
    if (!spacer) return
    const top = spacer.offsetTop
    const h   = spacer.offsetHeight
    const vh  = window.innerHeight
    const end = top + h - vh
    window.scrollTo({ top: top + (i / panels.length) * (end - top) + 8, behavior: 'smooth' })
  }

  return (
    <div ref={spacerRef} className={styles.spacer} id="work">
      <div className={styles.sticky}>

        {/* Left visual area */}
        <div className={styles.visual}>
          {panels.map((p, i) => (
            <div key={i} ref={el => { vizRefs.current[i] = el }} className={styles.frame}
              style={{ opacity: i === 0 ? 1 : 0 }}>
              <div className={styles.blob} style={{ background: p.color }} />
              <div className={styles.emoji}>{p.icon}</div>
            </div>
          ))}
        </div>

        {/* Right text area */}
        <div className={styles.textArea}>
          <div className={styles.sectionLabel}>What I do</div>
          {panels.map((p, i) => (
            <div key={i} ref={el => { textRefs.current[i] = el }} className={styles.panel}
              style={{ opacity: i === 0 ? 1 : 0 }}>
              <h3 className={styles.panelTitle}>
                {p.title.split('\n').map((l,li) => <span key={li}>{l}{li===0&&<br/>}</span>)}
              </h3>
              <p className={styles.panelBody}>{p.body}</p>
              <div className={styles.stats}>
                <div><div className={styles.statNum}>{p.s1}</div><div className={styles.statLbl}>{p.l1}</div></div>
                <div><div className={styles.statNum}>{p.s2}</div><div className={styles.statLbl}>{p.l2}</div></div>
              </div>
            </div>
          ))}

          <div className={styles.dots}>
            {panels.map((_, i) => (
              <button key={i} ref={el => { dotRefs.current[i] = el }}
                className={styles.dot} data-active={i===0}
                onClick={() => scrollToPanel(i)} />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
