import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Mohan. Crafted with care in the UK. 🇬🇧</p>
    </footer>
  )
}
