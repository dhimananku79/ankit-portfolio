import { useEffect } from 'react'

/**
 * useScrollReveal
 * Attaches a high-performance IntersectionObserver to elements with the `.reveal-on-scroll` class.
 * As the user scrolls down, elements smoothly fade in and move slightly upward into view.
 */
export const useScrollReveal = (): void => {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Fallback: If IntersectionObserver is not supported, reveal all elements immediately
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-revealed')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            // Once revealed, unobserve so it stays visible without unnecessary observer callbacks
            obs.unobserve(entry.target)
          }
        })
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08,
      }
    )

    const elements = document.querySelectorAll('.reveal-on-scroll')
    elements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [])
}
