import React, { useEffect, useState } from 'react'
import '../styles/components/LuxuryPreloader.css'

interface LuxuryPreloaderProps {
  onRevealStart: () => void
  onComplete: () => void
}

type PreloaderPhase = 'loading' | 'completing' | 'exiting'

const RING_RADIUS = 48
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function getStatusLabel(progress: number): string {
  if (progress < 34) return 'INITIALIZING ARCHITECTURE'
  if (progress < 72) return 'CALIBRATING INTERFACE'
  if (progress < 100) return 'SYNCHRONIZING SYSTEMS'
  return 'READY'
}

export const LuxuryPreloader: React.FC<LuxuryPreloaderProps> = ({
  onRevealStart,
  onComplete,
}) => {
  const [progress, setProgress] = useState<number>(0)
  const [phase, setPhase] = useState<PreloaderPhase>('loading')

  useEffect(() => {
    const root = document.documentElement
    const prevOverflow = document.body.style.overflow
    root.classList.add('app-preloading')
    document.body.style.overflow = 'hidden'

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reducedMotion ? 220 : 1450
    const startTime = performance.now()
    let rafId = 0
    let completeTimer = 0
    let exitTimer = 0
    let cancelled = false

    const tick = (now: number) => {
      if (cancelled) return
      const elapsed = now - startTime
      const raw = Math.min(1, elapsed / duration)
      // Smooth architectural ease-in-out cubic curve
      const eased =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2
      const nextProgress = Math.round(eased * 100)
      setProgress(nextProgress)

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setPhase('completing')
        completeTimer = window.setTimeout(() => {
          if (cancelled) return
          setPhase('exiting')
          root.classList.remove('app-preloading')
          document.body.style.overflow = prevOverflow
          onRevealStart()

          exitTimer = window.setTimeout(() => {
            if (!cancelled) onComplete()
          }, reducedMotion ? 220 : 900)
        }, reducedMotion ? 60 : 200)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(completeTimer)
      window.clearTimeout(exitTimer)
      root.classList.remove('app-preloading')
      document.body.style.overflow = prevOverflow
    }
  }, [onRevealStart, onComplete])

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress / 100)

  return (
    <div
      className={`luxury-preloader ${
        phase === 'completing'
          ? 'is-completing'
          : phase === 'exiting'
            ? 'is-completing is-exiting'
            : ''
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader-curtain preloader-curtain-top" aria-hidden="true" />
      <div className="preloader-curtain preloader-curtain-bottom" aria-hidden="true" />
      <div className="preloader-ambient-glow" aria-hidden="true" />
      <div className="preloader-seam-flash" aria-hidden="true" />

      <div className="preloader-stage">
        <div className="preloader-emblem">
          <svg className="preloader-rings-svg" viewBox="0 0 112 112" aria-hidden="true">
            <defs>
              <linearGradient id="preloaderGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>
            </defs>
            <circle cx="56" cy="56" r={RING_RADIUS} className="preloader-ring-track" />
            <circle
              cx="56"
              cy="56"
              r={RING_RADIUS}
              className="preloader-ring-progress"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
            />
            <circle cx="56" cy="56" r="39" className="preloader-ring-inner" />
          </svg>

          <div className="preloader-monogram">
            <span className="preloader-monogram-letter">A</span>
            <span className="preloader-monogram-star">✦</span>
          </div>
        </div>

        <div className="preloader-identity">
          <div className="preloader-brand-name">ANKIT</div>
          <div className="preloader-status-row">
            <span className="preloader-status-dot" />
            <span>{getStatusLabel(progress)}</span>
            <span className="preloader-percent">{String(progress).padStart(2, '0')}%</span>
          </div>
        </div>

        <div className="preloader-bar-shell" aria-hidden="true">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}

export default LuxuryPreloader
