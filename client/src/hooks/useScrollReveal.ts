import { useEffect } from 'react'

/**
 * useScrollReveal
 * Attaches a dynamic IntersectionObserver to animate content into view on scroll.
 * Supports: .reveal-on-scroll, .reveal-fade-up, .reveal-scale-up, .reveal-slide-left,
 * .reveal-slide-right, and .reveal-stagger-group.
 * Triggers 40px inside the visible screen so the transitions visibly play as you scroll.
 * Automatically resets when elements scroll back below the viewport so scrolling down
 * consistently delivers the animation.
 */
export const useScrollReveal = (): void => {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const selector =
      '.reveal-on-scroll, .reveal-fade-up, .reveal-scale-up, .reveal-slide-left, .reveal-slide-right, .reveal-stagger-group'

    // Fallback if IntersectionObserver is unsupported
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add('is-revealed')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
          } else {
            // When an element scrolls back below the screen, reset it so scrolling down triggers animation again
            const rect = entry.boundingClientRect
            if (rect.top > window.innerHeight) {
              entry.target.classList.remove('is-revealed')
            }
          }
        })
      },
      {
        root: null,
        // Trigger 40px inside the visible screen so the animation is clearly and attractively seen
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1,
      }
    )

    const elements = document.querySelectorAll(selector)
    elements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [])
}
