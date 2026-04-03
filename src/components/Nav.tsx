import styles from './Nav.module.css'

interface Props { scrollY: number }

const links = ['About','Work','Life','Journey','Contact']

export default function Nav({ scrollY }: Props) {
  const solid = scrollY > 80

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`${styles.nav} ${solid ? styles.solid : ''}`}>
      <a href="#" className={styles.logo}>Mohan.</a>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l}><a href={`#${l.toLowerCase()}`} onClick={e => go(e, l)}>{l}</a></li>
        ))}
      </ul>
    </nav>
  )
}
