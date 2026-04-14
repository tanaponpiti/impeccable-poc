import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to all .reveal elements
 * inside the given container ref (defaults to document).
 * Call this once in App.jsx after mount.
 */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

/**
 * Animates a number counting up when the element enters the viewport.
 */
export function useCountUp() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target
            const target = parseInt(el.dataset.count)
            const suffix = el.dataset.suffix || ''
            let start = 0
            const duration = 1800
            const step = Math.ceil(target / (duration / 16))
            const timer = setInterval(() => {
              start = Math.min(start + step, target)
              el.textContent = start + suffix
              if (start >= target) clearInterval(timer)
            }, 16)
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.5 }
    )

    const elements = document.querySelectorAll('[data-count]')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
