import styles from './Experience.module.css'

const features = [
  {
    id: 'time',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3C7 3 3 7 3 12s4 9 9 9 9-4 9-9-4-9-9-9zm0 5v4l3 3" />
      </svg>
    ),
    title: 'Unhurried Dining',
    desc: 'Evening sittings are never rushed. Allow the rhythm of each course to set your pace for the night.',
  },
  {
    id: 'wine',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    title: 'Sommelière-Curated Wines',
    desc: 'Our resident sommelière hand-picks each pairing — from Burgundian Pinots to rare natural wines.',
  },
  {
    id: 'private',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Private Dining Rooms',
    desc: 'Host intimate gatherings, anniversaries or business dinners in our exclusive private rooms for up to 16.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.grid}>
        {/* Images */}
        <div className={`${styles.images} reveal`}>
          <div className={styles.imgMain}>
            <img src="/dish1.png" alt="Fine dining ambiance" />
          </div>
          <div className={styles.imgAccent}>
            <img src="/dish2.png" alt="Artisan plating detail" />
          </div>
        </div>

        {/* Text */}
        <div className={styles.text}>
          <span className="section-label reveal">The Impeccable Experience</span>
          <h2 className="section-title reveal reveal-delay-1">
            More Than a Meal.<br /><em>An Occasion.</em>
          </h2>
          <div className={styles.features}>
            {features.map(({ id, icon, title, desc }, i) => (
              <div
                key={id}
                className={`${styles.feature} reveal reveal-delay-${i + 1}`}
              >
                <div className={styles.featureIcon}>{icon}</div>
                <div>
                  <div className={styles.featureTitle}>{title}</div>
                  <div className={styles.featureDesc}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
