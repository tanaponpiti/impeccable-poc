import styles from './Testimonials.module.css'

const testimonials = [
  {
    id: 'a',
    initial: 'A',
    name: 'Alexandra Fontaine',
    text: 'An absolutely transcendent experience. The duck magret was perfection — the cherry reduction balanced every note of the dish. We\'ll be back for every anniversary from now on.',
  },
  {
    id: 'j',
    initial: 'J',
    name: 'James Whitmore',
    text: 'The wine pairing was out of this world. Our sommelière guided us through each course with such passion and knowledge — it elevated every bite. Truly world-class.',
  },
  {
    id: 'm',
    initial: 'M',
    name: 'Maya Chen',
    text: 'We reserved the private room for a business dinner and it was flawless. The staff anticipated our every need. Impeccable by name, impeccable by nature — this place is special.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.header}>
        <span className="section-label reveal">Guest Reviews</span>
        <h2 className="section-title reveal reveal-delay-1">
          Words from Our <em>Guests</em>
        </h2>
      </div>

      <div className={styles.grid}>
        {testimonials.map(({ id, initial, name, text }, i) => (
          <div
            key={id}
            className={`${styles.card} reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}
          >
            <div className={styles.quote}>"</div>
            <p className={styles.text}>{text}</p>
            <div className={styles.author}>
              <div className={styles.avatar}>{initial}</div>
              <div>
                <div className={styles.name}>{name}</div>
                <div className={styles.stars}>★★★★★</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
