import { useEffect } from 'react'

/**
 * useSmoothScroll
 * Provides momentum-damped, buttery-smooth scrolling for mousewheel navigation.
 * Emulates the silky, inertial feel of Lenis / Locomotive scroll at 60/120fps.
 */
export const useSmoothScroll = (): void => {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Do not enable on touch/mobile devices or when reduced motion is preferred
    const isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (isTouchDevice || prefersReducedMotion) {
      return
    }

    document.documentElement.classList.add('smooth-scroll-active')

    let currentY = window.scrollY
    let targetY = window.scrollY
    let isRunning = false
    let rafId: number | null = null

    const getMaxScroll = () =>
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      )

    const update = () => {
      const diff = targetY - currentY
      const maxScroll = getMaxScroll()

      targetY = Math.max(0, Math.min(targetY, maxScroll))

      if (Math.abs(diff) < 0.25) {
        currentY = targetY
        window.scrollTo(0, currentY)
        isRunning = false
        rafId = null
        return
      }

      // Smooth critically-damped lerp for silky inertia
      currentY += diff * 0.08
      window.scrollTo(0, currentY)
      rafId = requestAnimationFrame(update)
    }

    const onWheel = (e: WheelEvent) => {
      // Don't intercept if scrolling inside a scrollable child (e.g. textarea, code block)
      const target = e.target as HTMLElement | null
      if (
        target &&
        target.closest('textarea, select, pre, [data-no-smooth-scroll]')
      ) {
        return
      }

      // Normalize delta across browsers
      let delta = e.deltaY
      if (e.deltaMode === 1) {
        delta *= 32
      } else if (e.deltaMode === 2) {
        delta *= window.innerHeight
      }

      e.preventDefault()

      const maxScroll = getMaxScroll()
      targetY = Math.max(0, Math.min(targetY + delta * 0.85, maxScroll))

      if (!isRunning) {
        isRunning = true
        rafId = requestAnimationFrame(update)
      }
    }

    // Keep currentY and targetY in sync if user clicks anchor link or drags scrollbar
    const onScroll = () => {
      if (!isRunning) {
        currentY = window.scrollY
        targetY = window.scrollY
      }
    }

    const onResize = () => {
      const maxScroll = getMaxScroll()
      targetY = Math.max(0, Math.min(targetY, maxScroll))
      currentY = Math.max(0, Math.min(currentY, maxScroll))
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      document.documentElement.classList.remove('smooth-scroll-active')
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (rafId) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])
}
