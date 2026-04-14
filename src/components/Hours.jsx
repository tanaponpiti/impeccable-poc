import styles from './Hours.module.css'

export default function Hours() {
  return (
    <section id="hours" className={styles.section}>
      <div className={styles.inner}>
        {/* Lunch */}
        <div className={styles.block}>
          <div className={styles.blockTitle}>Lunch Service</div>
          <div className={styles.row}><span className={styles.day}>Tue – Fri</span><span className={styles.time}>12:00 – 14:30</span></div>
          <div className={styles.row}><span className={styles.day}>Sat – Sun</span><span className={styles.time}>12:00 – 15:00</span></div>
          <div className={styles.row}><span className={styles.day}>Monday</span><span className={`${styles.time} ${styles.closed}`}>Closed</span></div>
        </div>

        <div className={styles.divider} />

        {/* Dinner */}
        <div className={styles.block}>
          <div className={styles.blockTitle}>Dinner Service</div>
          <div className={styles.row}><span className={styles.day}>Tue – Sun</span><span className={styles.time}>18:00 – 22:30</span></div>
          <div className={styles.row}><span className={styles.day}>Last Order</span><span className={styles.time}>21:30</span></div>
          <div className={styles.row}><span className={styles.day}>Monday</span><span className={`${styles.time} ${styles.closed}`}>Closed</span></div>
        </div>

        <div className={styles.divider} />

        {/* Contact */}
        <div className={styles.contact}>
          <div className={styles.blockTitle}>Find Us</div>
          <div className={styles.contactItem}>
            <span className={styles.contactLabel}>Address</span>
            <span className={styles.contactValue}>14 Rue de la Paix, Midtown</span>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactLabel}>Phone</span>
            <span className={styles.contactValue}>+1 (212) 555-0194</span>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactLabel}>Email</span>
            <span className={styles.contactValue}>reserve@impeccable.com</span>
          </div>
        </div>
      </div>
    </section>
  )
}
