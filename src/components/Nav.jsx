import { useEffect, useState } from 'react'
import styles from './Nav.module.css'

const links = [
  { label: 'Our Story', href: '#about' },
  { label: 'Menu',      href: '#menu' },
  { label: 'Experience', href: '#experience' },
  { label: 'Reserve',  href: '#reservation' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} id="main-nav">
      <a href="#hero" className={styles.logo}>
        Impe<span>cc</span>able
      </a>

      <ul className={styles.links}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>

      <a href="#reservation" className={styles.cta}>Book a Table</a>
    </nav>
  )
}
