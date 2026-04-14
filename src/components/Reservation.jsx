import { useState } from 'react'
import styles from './Reservation.module.css'

const timeSlots = [
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM',
]

const today = new Date().toISOString().split('T')[0]

function Toast({ message, type, onClose }) {
  return (
    <div className={`${styles.toast} ${type === 'error' ? styles.toastError : ''}`}>
      <span>{message}</span>
      <button onClick={onClose} className={styles.toastClose} aria-label="Dismiss">✕</button>
    </div>
  )
}

export default function Reservation() {
  const [form, setForm] = useState({ name: '', date: '', time: '', guests: '', email: '' })
  const [toast, setToast] = useState(null)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, date, time, guests, email } = form
    if (!name || !date || !time || !guests || !email) {
      setToast({ message: 'Please fill in all fields to complete your reservation.', type: 'error' })
      return
    }
    const formatted = new Date(date + 'T12:00').toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric',
    })
    setToast({
      message: `Thank you, ${name}! Your table for ${guests} on ${formatted} at ${time} has been requested. We'll confirm via email shortly.`,
      type: 'success',
    })
    setForm({ name: '', date: '', time: '', guests: '', email: '' })
  }

  return (
    <section id="reservation" className={styles.section}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <div className={styles.inner}>
        <span className="section-label reveal">Reserve Your Evening</span>
        <h2 className="section-title reveal reveal-delay-1">
          Secure Your <em>Table</em>
        </h2>
        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: '1rem auto 3rem' }}>
          Join us for an evening you won't forget. We recommend booking at least 48 hours in advance.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.row3}>
            <div className={`${styles.field} reveal`}>
              <label className={styles.label} htmlFor="name">Full Name</label>
              <input id="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} autoComplete="name" />
            </div>
            <div className={`${styles.field} reveal reveal-delay-1`}>
              <label className={styles.label} htmlFor="date">Date</label>
              <input id="date" type="date" min={today} value={form.date} onChange={handleChange} />
            </div>
            <div className={`${styles.field} reveal reveal-delay-2`}>
              <label className={styles.label} htmlFor="time">Time</label>
              <select id="time" value={form.time} onChange={handleChange}>
                <option value="">Select time</option>
                {timeSlots.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.row2}>
            <div className={`${styles.field} reveal`}>
              <label className={styles.label} htmlFor="guests">Guests</label>
              <select id="guests" value={form.guests} onChange={handleChange}>
                <option value="">Number of guests</option>
                {[1,2,3,4,5,6].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                ))}
                <option value="7+">7+ Guests</option>
              </select>
            </div>
            <div className={`${styles.field} reveal reveal-delay-1`}>
              <label className={styles.label} htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} autoComplete="email" />
            </div>
          </div>

          <button type="submit" className={`${styles.submit} reveal`}>
            Confirm Reservation
          </button>
        </form>

        <p className={`${styles.note} reveal`}>
          For parties of 8 or more, please call us at{' '}
          <strong style={{ color: 'var(--gold)' }}>+1 (212) 555-0194</strong>
        </p>
      </div>
    </section>
  )
}
