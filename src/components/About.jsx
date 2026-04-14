import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      {/* Image column */}
      <div className={`${styles.imageWrap} reveal`}>
        <div className={styles.imageMain}>
          <img src="/hero.png" alt="Elegant candlelit dining room at Impeccable" />
        </div>
        <div className={styles.badge}>
          <div className={styles.badgeNum}>★★★</div>
          <div className={styles.badgeText}>Michelin<br />Starred</div>
        </div>
      </div>

      {/* Text column */}
      <div className={styles.text}>
        <span className={`section-label reveal`}>Our Story</span>
        <h2 className={`section-title reveal reveal-delay-1`}>
          A Labour of <em>Love</em><br />on Every Plate
        </h2>
        <blockquote className={`${styles.quote} reveal reveal-delay-2`}>
          "We don't just cook food — we craft experiences that linger long after
          the last bite."
        </blockquote>
        <p className={`${styles.body} reveal reveal-delay-3`}>
          Founded in 2018 by Chef Élise Moreau, Impeccable was born from a single
          belief: that a great meal should touch all the senses. Our kitchen sources
          only the finest seasonal ingredients from trusted local farmers and artisan
          producers, transforming them through classical technique and modern imagination.
        </p>
        <p className={`${styles.body} reveal reveal-delay-4`}>
          Nestled in the heart of the city, our intimate dining room seats just 48 guests
          — because excellence cannot be rushed. Every table, every evening, receives the
          same meticulous attention.
        </p>
      </div>
    </section>
  )
}
