import styles from './Marquee.module.css'

const items = [
  { label: 'Azure', icon: '☁️' },
  { label: 'Cost Optimisation', icon: '📊' },
  { label: 'INFolio', icon: '💰' },
  { label: 'React 18', icon: '⚡' },
  { label: 'TypeScript', icon: '🛠️' },
  { label: 'Indian Markets', icon: '📈' },
  { label: 'Supabase', icon: '🔧' },
  { label: 'UK Based', icon: '🌍' },
]

export default function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <span key={i} className={styles.item}>
            {item.icon} <b>{item.label}</b>
          </span>
        ))}
      </div>
    </div>
  )
}
