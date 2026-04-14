import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>Impe<span>cc</span>able</div>
      <div className={styles.tagline}>Fine Dining · Est. 2018 · Midtown</div>

      <div className={styles.social}>
        {/* Instagram */}
        <a href="#" aria-label="Follow on Instagram" className={styles.socialLink}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
          </svg>
        </a>
        {/* Facebook */}
        <a href="#" aria-label="Follow on Facebook" className={styles.socialLink}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
          </svg>
        </a>
        {/* Globe */}
        <a href="#" aria-label="Visit our website" className={styles.socialLink}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
          </svg>
        </a>
      </div>

      <div className={styles.bottom}>
        &copy; {new Date().getFullYear()} Impeccable Fine Dining. All rights reserved.
      </div>
    </footer>
  )
}
