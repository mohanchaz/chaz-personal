import { useEffect, useRef, useState } from 'react'
import styles from './Contact.module.css'

const socials = [
  { icon:'💼', label:'LinkedIn',    href:'#' },
  { icon:'🐙', label:'GitHub',      href:'#' },
  { icon:'🐦', label:'Twitter / X', href:'#' },
  { icon:'📧', label:'Email',       href:'mailto:hello@mohan.dev' },
]

export default function Contact() {
  const [vis, setVis] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true) },
      { threshold: 0.2 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className={styles.section} id="contact">
      <span className={`${styles.label} ${vis ? styles.in : ''}`} style={{ transitionDelay: '0ms' }}>
        Let's connect
      </span>
      <h2 className={`${styles.h2} ${vis ? styles.in : ''}`} style={{ transitionDelay: '80ms' }}>
        Ready to build<br />something great?
      </h2>
      <p className={`${styles.sub} ${vis ? styles.in : ''}`} style={{ transitionDelay: '160ms' }}>
        Whether it's a collaboration, opportunity, or just a chat about cloud,
        finance, or tech — I'd love to hear from you.
      </p>
      <a
        href="mailto:hello@mohan.dev"
        className={`${styles.cta} ${vis ? styles.in : ''}`}
        style={{ transitionDelay: '240ms' }}
      >
        Say hello →
      </a>
      <div className={`${styles.pills} ${vis ? styles.in : ''}`} style={{ transitionDelay: '320ms' }}>
        {socials.map(s => (
          <a key={s.label} href={s.href} className={styles.pill}>
            <span>{s.icon}</span>{s.label}
          </a>
        ))}
      </div>
    </section>
  )
}
