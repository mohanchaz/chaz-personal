import { useState, useEffect, useRef } from 'react'
import styles from './Hobbies.module.css'

const hobbies = [
  { key: 'investing', icon: '📈', label: 'Investing & Finance', desc: 'Tracking every rupee across stocks, mutual funds, crypto, and FDs.', bg: 'linear-gradient(135deg,#1e3a5f,#2563eb)', modal: "Money fascinates me — not just making it, but understanding it. I track every asset across Zerodha stocks, mutual funds, crypto, and fixed deposits. That obsession led me to build INFolio, a full-stack portfolio tracker built specifically for the Indian market." },
  { key: 'tech', icon: '⚡', label: 'Building Tech', desc: 'Side projects, automations, tools that make life better.', bg: 'linear-gradient(135deg,#1e1b4b,#4f46e5)', modal: "If I see a problem and there's no perfect tool for it, I build one. From automating Azure cost reports to Supabase Edge Functions for monthly email backups — I love the process of going from idea to shipped product." },
  { key: 'travel', icon: '✈️', label: 'Travel', desc: 'Exploring new cultures and collecting memories.', bg: 'linear-gradient(135deg,#064e3b,#059669)', modal: "Travel gives me perspective that no book or course can. From the UK to places across the world, I love experiencing different cultures, foods, and ways of thinking. Every trip feeds back into my work." },
  { key: 'music', icon: '🎵', label: 'Music', desc: 'Deep work playlists and discovering new artists.', bg: 'linear-gradient(135deg,#4a1942,#9d174d)', modal: "Music is my constant companion — whether deep in cloud architecture or debugging at midnight. Instrumental and lo-fi for focus, but I'll explore any genre. A good playlist turns a 4-hour session into something meditative." },
  { key: 'food', icon: '🍜', label: 'Food & Cooking', desc: 'South Indian classics and kitchen experiments.', bg: 'linear-gradient(135deg,#78350f,#d97706)', modal: "South Indian home cooking will always be comfort food for me. I love recreating dishes from scratch and experimenting with new recipes. Some of my best thinking happens in the kitchen, not at the desk." },
]

export default function Hobbies() {
  const [active, setActive] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  const modal = hobbies.find(h => h.key === active)

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [active])

  return (
    <>
      <section ref={sectionRef} className={styles.section} id="hobbies">
        <div className={styles.header}>
          <span className="sec-label" style={{ textAlign: 'center', marginBottom: 12 }}>Beyond the screen</span>
          <h2 className={styles.heading}>Things that<br />light me up.</h2>
        </div>

        <div className={styles.grid}>
          {hobbies.map((h, i) => (
            <button
              key={h.key}
              className={`${styles.card} ${i === 0 ? styles.tall : ''} ${visible ? styles.in : ''}`}
              style={{ background: h.bg, transitionDelay: `${i * 90}ms` }}
              onClick={() => setActive(h.key)}
            >
              <div className={styles.cardBg}>{h.icon}</div>
              <div className={styles.cardOver}>
                <h3>{h.label}</h3>
                <p>{h.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Modal */}
      <div
        className={`${styles.overlay} ${active ? styles.open : ''}`}
        onClick={() => setActive(null)}
      >
        <div className={styles.modal} onClick={e => e.stopPropagation()}>
          <button className={styles.close} onClick={() => setActive(null)}>✕</button>
          {modal && (
            <>
              <div className={styles.modalIcon}>{modal.icon}</div>
              <h3 className={styles.modalTitle}>{modal.label}</h3>
              <p className={styles.modalBody}>{modal.modal}</p>
            </>
          )}
        </div>
      </div>
    </>
  )
}
