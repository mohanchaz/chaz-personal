import { useRef } from 'react'
import { useScrollY, useElementTop } from '../hooks/useScroll'
import styles from './Work.module.css'

const panels = [
  {
    icon: '☁️',
    bg: '#bfdbfe',
    title: 'Cloud\nInfrastructure.',
    body: 'Designing and managing scalable Azure environments that power enterprise workloads — from reservations to savings plans, keeping systems lean and resilient.',
    stats: [{ num: '99.9%', label: 'Uptime target' }, { num: 'Azure', label: 'Primary cloud' }],
  },
  {
    icon: '📊',
    bg: '#d1fae5',
    title: 'Cost\nOptimisation.',
    body: 'Turning raw Azure CSV reservation data into clear GBP savings reports. Finding inefficiencies, quantifying impact, and making every pound count.',
    stats: [{ num: '£££', label: 'Savings identified' }, { num: 'Data', label: 'Driven decisions' }],
  },
  {
    icon: '💰',
    bg: '#fef3c7',
    title: 'WealthTrack\n/ INFolio.',
    body: 'A React 18 + TypeScript + Supabase portfolio tracker for the Indian market — Zerodha stocks, mutual funds, crypto, fixed deposits, and more.',
    stats: [{ num: 'INR', label: 'Denominated' }, { num: 'Full stack', label: 'React + Supabase' }],
  },
  {
    icon: '🛠️',
    bg: '#ede9fe',
    title: 'Side\nProjects.',
    body: 'From automated monthly email backups via Supabase Edge Functions to rebalancing dashboards and analytics — I build the tools I wish existed.',
    stats: [{ num: '∞', label: 'Ideas in queue' }, { num: 'Always', label: 'Shipping' }],
  },
]

export default function Work() {
  const lockRef = useRef<HTMLDivElement>(null)
  const scrollY = useScrollY()
  const { top, height } = useElementTop(lockRef)
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800

  const p = Math.min(Math.max((scrollY - top) / (height - vh), 0), 1)
  const idx = Math.min(Math.floor(p * panels.length), panels.length - 1)

  const scrollToPanel = (i: number) => {
    const target = top + (i / panels.length) * (height - vh) + 10
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  return (
    <div ref={lockRef} className={styles.lock} id="work">
      <div className={styles.sticky}>
        {/* Visual left */}
        <div className={styles.visual}>
          {panels.map((p, i) => (
            <div
              key={i}
              className={`${styles.frame} ${i === idx ? styles.active : ''}`}
            >
              <div className={styles.blob} style={{ background: p.bg }} />
              <div className={styles.emoji}>{p.icon}</div>
            </div>
          ))}
        </div>

        {/* Text right */}
        <div className={styles.textSide}>
          <span className="sec-label" style={{ marginBottom: 0, position: 'absolute', top: 72, left: 68 }}>
            What I do
          </span>
          {panels.map((panel, i) => (
            <div
              key={i}
              className={`${styles.item} ${i === idx ? styles.itemActive : ''}`}
            >
              <h3 className={styles.title}>
                {panel.title.split('\n').map((line, li) => (
                  <span key={li}>{line}{li < panel.title.split('\n').length - 1 && <br />}</span>
                ))}
              </h3>
              <p className={styles.body}>{panel.body}</p>
              <div className={styles.stats}>
                {panel.stats.map(s => (
                  <div key={s.label}>
                    <div className={styles.statNum}>{s.num}</div>
                    <div className={styles.statLabel}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Dots */}
          <div className={styles.dots}>
            {panels.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === idx ? styles.dotActive : ''}`}
                onClick={() => scrollToPanel(i)}
                aria-label={`Panel ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
