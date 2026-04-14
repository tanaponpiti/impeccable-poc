import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current && window.scrollY < window.innerHeight) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.35}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bg}>
        <img ref={bgRef} src="/hero.png" alt="Impeccable — elegant candlelit dining room" />
      </div>
      <div className={styles.overlay} />
      <div className={styles.overlayBottom} />

      <div className={styles.content}>
        <div className={`${styles.tagline} reveal`}>
          <span>Est. 2018 · Fine Dining</span>
        </div>
        <h1 className={`${styles.title} reveal reveal-delay-1`}>
          Where Every Meal<br />Becomes a{' '}
          <em>Memory.</em>
        </h1>
        <p className={`${styles.desc} reveal reveal-delay-2`}>
          A sanctuary of flavour, craft, and elegance. Each dish is a conversation
          between season, tradition, and artistry — composed for those who savour
          life's finest moments.
        </p>
        <div className={`${styles.actions} reveal reveal-delay-3`}>
          <a href="#reservation" className="btn-primary">Reserve a Table</a>
          <a href="#menu" className={styles.ghost}>
            Explore Menu
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </div>
    </section>
  )
}
