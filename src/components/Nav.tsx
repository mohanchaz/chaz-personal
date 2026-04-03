import { useScrollY } from '../hooks/useScroll'
import styles from './Nav.module.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Life', href: '#hobbies' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const scrollY = useScrollY()
  const solid = scrollY > 60

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`${styles.nav} ${solid ? styles.solid : ''}`}>
      <a href="#" className={styles.logo}>Mohan.</a>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={e => scrollTo(e, l.href)}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
