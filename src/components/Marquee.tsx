import styles from './Marquee.module.css'
const items = ['☁️ Azure','📊 Cost Optimisation','💰 INFolio','⚡ React 18','🛠️ TypeScript','📈 Indian Markets','🔧 Supabase','🌍 UK Based']
export default function Marquee() {
  const all = [...items,...items]
  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {all.map((it,i)=><span key={i} className={styles.item}>{it}</span>)}
      </div>
    </div>
  )
}
