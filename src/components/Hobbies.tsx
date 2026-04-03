import { useState, useEffect, useRef } from 'react'
import styles from './Hobbies.module.css'

const cards = [
  { key:'investing', icon:'📈', label:'Investing & Finance', sub:'Tracking every rupee across stocks, mutual funds, crypto, and FDs.', bg:'linear-gradient(140deg,#1e3a5f,#2563eb)', body:"Money fascinates me — not just making it, but understanding it. I track every asset across Zerodha stocks, mutual funds, crypto, and fixed deposits. That obsession led me to build INFolio, a full-stack portfolio tracker built specifically for the Indian market." },
  { key:'tech',      icon:'⚡', label:'Building Tech',        sub:'Side projects, automations, tools that make life better.',         bg:'linear-gradient(140deg,#1e1b4b,#4f46e5)', body:"If I see a problem and there's no perfect tool for it, I build one. From automating Azure cost reports to Supabase Edge Functions for monthly email backups — I love going from idea to shipped product." },
  { key:'travel',    icon:'✈️', label:'Travel',               sub:'Exploring new cultures and collecting memories.',                   bg:'linear-gradient(140deg,#064e3b,#059669)', body:"Travel gives me perspective that no book can. From the UK to places around the world, I love different cultures, foods, and ways of thinking. Every trip feeds back into my work." },
  { key:'music',     icon:'🎵', label:'Music',                sub:'Deep work playlists and discovering new artists.',                  bg:'linear-gradient(140deg,#4a1942,#9d174d)', body:"Music is my constant companion — whether deep in cloud architecture or debugging at midnight. Instrumental and lo-fi for focus, but I'll explore any genre." },
  { key:'food',      icon:'🍜', label:'Food & Cooking',       sub:'South Indian classics and kitchen experiments.',                   bg:'linear-gradient(140deg,#78350f,#d97706)', body:"South Indian home cooking will always be comfort food for me. I love recreating dishes and experimenting with new recipes. Some of my best thinking happens in the kitchen." },
]

export default function Hobbies() {
  const [modal, setModal] = useState<string|null>(null)
  const [vis, setVis]     = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => { document.body.style.overflow = modal ? 'hidden' : '' }, [modal])

  const current = cards.find(c => c.key === modal)

  return (
    <>
      <section ref={sectionRef} className={styles.section} id="life">
        <div className={styles.header}>
          <span className={styles.label}>Beyond the screen</span>
          <h2 className={styles.h2}>Things that<br/>light me up.</h2>
        </div>
        <div className={styles.grid}>
          {cards.map((c,i) => (
            <button key={c.key} className={`${styles.card} ${c.key==='investing'?styles.tall:''} ${vis?styles.in:''}`}
              style={{ background: c.bg, transitionDelay: `${i*80}ms` }}
              onClick={() => setModal(c.key)}>
              <div className={styles.cardEmoji}>{c.icon}</div>
              <div className={styles.cardOver}>
                <h3>{c.label}</h3>
                <p>{c.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Modal */}
      <div className={`${styles.overlay} ${modal?styles.open:''}`} onClick={()=>setModal(null)}>
        <div className={styles.modal} onClick={e=>e.stopPropagation()}>
          <button className={styles.close} onClick={()=>setModal(null)}>✕</button>
          {current && <>
            <div className={styles.mIcon}>{current.icon}</div>
            <h3 className={styles.mTitle}>{current.label}</h3>
            <p className={styles.mBody}>{current.body}</p>
          </>}
        </div>
      </div>
    </>
  )
}
