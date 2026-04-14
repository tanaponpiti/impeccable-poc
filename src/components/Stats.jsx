import styles from './Stats.module.css'

const stats = [
  { count: 12,  label: 'Years of Excellence' },
  { count: 3,   label: 'Michelin Stars' },
  { count: 48,  label: 'Curated Dishes' },
  { count: 25,  label: 'Happy Guests', suffix: 'K' },
]

export default function Stats() {
  return (
    <section id="stats" className={styles.stats}>
      {stats.map(({ count, label, suffix = '' }, i) => (
        <div
          key={label}
          className={`${styles.item} reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}
        >
          <div
            className={styles.number}
            data-count={count}
            data-suffix={suffix}
          >
            0{suffix}
          </div>
          <div className={styles.label}>{label}</div>
        </div>
      ))}
    </section>
  )
}
