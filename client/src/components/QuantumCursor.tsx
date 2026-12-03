import React, { useEffect, useRef } from 'react'
import '../styles/components/QuantumCursor.css'

interface TrailPoint {
  x: number
  y: number
  age: number
}

type ParticleKind = 'spark' | 'star' | 'diamond'

interface CursorParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  decay: number
  rotation: number
  vr: number
  kind: ParticleKind
  isDarkBg: boolean
}

interface PulseRipple {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
  isDarkBg: boolean
}

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  '.luxury-gallery-card',
  '.capability-luxury-card',
  '.precision-card',
  '.telemetry-box',
  '.banner-card',
  '.sculpted-metric-card',
  '.visual-card-inner',
  '.hero-showcase-stage',
  '.ai-hero-orb-wrapper',
].join(', ')

const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]'

const DARK_SURFACE_SELECTOR = [
  '.visual-card-inner',
  '.cinematic-hero-section',
  '.sculpted-dark-section',
  '.precision-manifesto-section',
  '.dual-banners-section',
  '.cinematic-cta-section',
  '.luxury-watermark-footer',
].join(', ')

const LIGHT_SURFACE_SELECTOR = [
  '.editorial-story-section',
  '.gallery-portfolio-section',
  '.capabilities-grid-section',
].join(', ')

/**
 * Determines whether the element under the cursor sits on a light background
 * so golden particles and the telemetry reticle preserve crisp luxury contrast.
 */
function detectDarkSurface(target: Element | null): boolean {
  if (!target) {
    return document.documentElement.getAttribute('data-theme') !== 'light'
  }
  const darkMatch = target.closest(DARK_SURFACE_SELECTOR)
  const lightMatch = target.closest(LIGHT_SURFACE_SELECTOR)

  // Nested dark element inside a light section (e.g. code card inside editorial section)
  if (darkMatch && lightMatch) {
    return lightMatch.contains(darkMatch)
  }
  if (darkMatch) return true
  if (lightMatch) return false

  return document.documentElement.getAttribute('data-theme') !== 'light'
}

/**
 * Draws a crisp 4-point star ("✦") matching the portfolio's telemetry aesthetic.
 */
function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerRadius: number,
  rotation: number,
) {
  const innerRadius = outerRadius * 0.28
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4
    const r = i % 2 === 0 ? outerRadius : innerRadius
    const px = Math.cos(angle) * r
    const py = Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.restore()
}

export const QuantumCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!supportsHover || prefersReducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()

    // Pointer & spring-physics follower state
    let mouseX = -200
    let mouseY = -200
    let prevMouseX = -200
    let prevMouseY = -200
    let ringX = -200
    let ringY = -200
    let ringScale = 1
    let targetRingScale = 1
    let ringRotation = 0
    let isPointerInside = false
    let isHoveringInteractive = false
    let isHoveringText = false
    let isDarkBg = true
    let hasMovedOnce = false
    let lastMoveTimestamp = 0

    const trail: TrailPoint[] = []
    const particles: CursorParticle[] = []
    const ripples: PulseRipple[] = []
    const MAX_TRAIL_POINTS = 18
    const MAX_PARTICLES = 90

    let rafId: number | null = null

    const spawnParticles = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      count: number,
      burst: boolean,
    ) => {
      const kinds: ParticleKind[] = ['spark', 'star', 'diamond']
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift()
        }
        const angle = burst
          ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35
          : Math.random() * Math.PI * 2
        const speed = burst ? 1.6 + Math.random() * 2.8 : 0.35 + Math.random() * 1.15
        const kind = burst
          ? i % 2 === 0
            ? 'star'
            : 'spark'
          : kinds[Math.floor(Math.random() * kinds.length)]

        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed + vx * (burst ? 0.05 : 0.14),
          vy: Math.sin(angle) * speed + vy * (burst ? 0.05 : 0.14),
          size: kind === 'star' ? 3.2 + Math.random() * 3.4 : 1.6 + Math.random() * 2.2,
          alpha: burst ? 0.95 : 0.78 + Math.random() * 0.2,
          decay: burst ? 0.022 + Math.random() * 0.014 : 0.026 + Math.random() * 0.018,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.12,
          kind,
          isDarkBg,
        })
      }
    }

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return

      const x = e.clientX
      const y = e.clientY

      if (!hasMovedOnce) {
        ringX = x
        ringY = y
        prevMouseX = x
        prevMouseY = y
        hasMovedOnce = true
      }

      const dx = x - prevMouseX
      const dy = y - prevMouseY
      const speed = Math.hypot(dx, dy)

      mouseX = x
      mouseY = y
      isPointerInside = true
      lastMoveTimestamp = performance.now()

      const target = e.target instanceof Element ? e.target : null
      isDarkBg = detectDarkSurface(target)
      isHoveringText = Boolean(target?.closest(TEXT_INPUT_SELECTOR))
      isHoveringInteractive = !isHoveringText && Boolean(target?.closest(INTERACTIVE_SELECTOR))
      targetRingScale = isHoveringText ? 0.65 : isHoveringInteractive ? 1.55 : 1

      // Record smooth ribbon control point when movement is meaningful
      if (speed > 2) {
        trail.push({ x, y, age: 1 })
        if (trail.length > MAX_TRAIL_POINTS) {
          trail.shift()
        }

        const spawnCount = speed > 28 ? 3 : speed > 10 ? 2 : 1
        if (speed > 4) {
          spawnParticles(x, y, dx, dy, spawnCount, false)
        }
      }

      prevMouseX = x
      prevMouseY = y
      startLoop()
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return

      mouseX = e.clientX
      mouseY = e.clientY
      isPointerInside = true
      lastMoveTimestamp = performance.now()

      const target = e.target instanceof Element ? e.target : null
      isDarkBg = detectDarkSurface(target)

      ripples.push({
        x: mouseX,
        y: mouseY,
        radius: 6,
        maxRadius: isHoveringInteractive ? 54 : 42,
        alpha: 0.9,
        isDarkBg,
      })

      spawnParticles(mouseX, mouseY, 0, 0, 10, true)
      ringScale = Math.max(ringScale, 1.35)
      startLoop()
    }

    const handlePointerLeave = () => {
      isPointerInside = false
      isHoveringInteractive = false
      isHoveringText = false
      startLoop()
    }

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height)

      // 1. Update and draw tapered golden fluid ribbon
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age -= 0.055
        if (trail[i].age <= 0) {
          trail.splice(i, 1)
        }
      }

      if (trail.length > 2) {
        ctx.save()
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'

        for (let i = 1; i < trail.length - 1; i++) {
          const p0 = trail[i - 1]
          const p1 = trail[i]
          const p2 = trail[i + 1]
          const midX1 = (p0.x + p1.x) / 2
          const midY1 = (p0.y + p1.y) / 2
          const midX2 = (p1.x + p2.x) / 2
          const midY2 = (p1.y + p2.y) / 2

          const progress = i / trail.length
          const alpha = Math.max(0, p1.age * progress * (isDarkBg ? 0.55 : 0.45))
          const lineWidth = Math.max(0.8, progress * 4.5 * p1.age)

          ctx.beginPath()
          ctx.moveTo(midX1, midY1)
          ctx.quadraticCurveTo(p1.x, p1.y, midX2, midY2)
          ctx.strokeStyle = isDarkBg
            ? `rgba(250, 204, 21, ${alpha})`
            : `rgba(202, 138, 4, ${alpha})`
          ctx.lineWidth = lineWidth
          ctx.stroke()
        }
        ctx.restore()
      }

      // 2. Subtle quantum constellation lines between recent active sparks
      if (particles.length > 1) {
        ctx.save()
        for (let i = Math.max(0, particles.length - 14); i < particles.length; i++) {
          const a = particles[i]
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j]
            const dist = Math.hypot(a.x - b.x, a.y - b.y)
            if (dist < 42) {
              const linkAlpha = (1 - dist / 42) * Math.min(a.alpha, b.alpha) * 0.28
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.strokeStyle = a.isDarkBg
                ? `rgba(250, 204, 21, ${linkAlpha})`
                : `rgba(180, 83, 9, ${linkAlpha})`
              ctx.lineWidth = 0.8
              ctx.stroke()
            }
          }
        }
        ctx.restore()
      }

      // 3. Update & render geometric sparks, 4-point stars, and diamonds
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.94
        p.vy *= 0.94
        p.vy += 0.015 // Delicate golden ember drift
        p.rotation += p.vr
        p.alpha -= p.decay

        if (p.alpha <= 0.02) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        const primaryFill = p.isDarkBg
          ? `rgba(250, 204, 21, ${p.alpha})`
          : `rgba(202, 138, 4, ${p.alpha})`
        const coreHighlight = p.isDarkBg
          ? `rgba(255, 255, 255, ${p.alpha * 0.85})`
          : `rgba(15, 23, 42, ${p.alpha * 0.45})`

        if (p.kind === 'star') {
          drawFourPointStar(ctx, p.x, p.y, p.size, p.rotation)
          ctx.fillStyle = primaryFill
          ctx.fill()

          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * 0.24, 0, Math.PI * 2)
          ctx.fillStyle = coreHighlight
          ctx.fill()
        } else if (p.kind === 'diamond') {
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.beginPath()
          ctx.moveTo(0, -p.size)
          ctx.lineTo(p.size * 0.72, 0)
          ctx.lineTo(0, p.size)
          ctx.lineTo(-p.size * 0.72, 0)
          ctx.closePath()
          ctx.strokeStyle = primaryFill
          ctx.lineWidth = 1.1
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = primaryFill
          ctx.fill()
        }
        ctx.restore()
      }

      // 4. Update & render click pulse shockwaves
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.radius += (r.maxRadius - r.radius) * 0.14 + 0.8
        r.alpha -= 0.035

        if (r.alpha <= 0.02) {
          ripples.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
        ctx.strokeStyle = r.isDarkBg
          ? `rgba(250, 204, 21, ${r.alpha})`
          : `rgba(202, 138, 4, ${r.alpha})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Inner trailing ring
        if (r.radius > 10) {
          ctx.beginPath()
          ctx.arc(r.x, r.y, r.radius * 0.58, 0, Math.PI * 2)
          ctx.strokeStyle = r.isDarkBg
            ? `rgba(255, 255, 255, ${r.alpha * 0.45})`
            : `rgba(15, 23, 42, ${r.alpha * 0.3})`
          ctx.lineWidth = 0.8
          ctx.stroke()
        }
        ctx.restore()
      }

      // 5. Spring-physics architectural telemetry reticle around pointer
      if (isPointerInside && hasMovedOnce) {
        const spring = 0.2
        ringX += (mouseX - ringX) * spring
        ringY += (mouseY - ringY) * spring
        ringScale += (targetRingScale - ringScale) * 0.18
        ringRotation += isHoveringInteractive ? 0.025 : 0.008

        const idleFade = Math.max(0.28, 1 - Math.max(0, now - lastMoveTimestamp - 1600) / 1400)
        const reticleAlpha = isHoveringInteractive ? 0.92 : 0.65 * idleFade
        const baseRadius = 15 * ringScale

        ctx.save()
        ctx.translate(ringX, ringY)

        // Subtle ambient halo on hover
        if (isHoveringInteractive) {
          const halo = ctx.createRadialGradient(0, 0, baseRadius * 0.3, 0, 0, baseRadius * 1.45)
          halo.addColorStop(0, isDarkBg ? 'rgba(250, 204, 21, 0.16)' : 'rgba(202, 138, 4, 0.14)')
          halo.addColorStop(1, 'rgba(250, 204, 21, 0)')
          ctx.beginPath()
          ctx.arc(0, 0, baseRadius * 1.45, 0, Math.PI * 2)
          ctx.fillStyle = halo
          ctx.fill()
        }

        // Precision outer ring
        ctx.beginPath()
        ctx.arc(0, 0, baseRadius, 0, Math.PI * 2)
        ctx.strokeStyle = isDarkBg
          ? `rgba(250, 204, 21, ${reticleAlpha * 0.65})`
          : `rgba(202, 138, 4, ${reticleAlpha * 0.75})`
        ctx.lineWidth = isHoveringInteractive ? 1.5 : 1.1
        ctx.stroke()

        // 4 Rotating architectural bracket ticks
        ctx.rotate(ringRotation)
        const tickCount = 4
        for (let t = 0; t < tickCount; t++) {
          const angle = (t * Math.PI) / 2
          const inner = baseRadius - 2.5
          const outer = baseRadius + (isHoveringInteractive ? 5 : 3)
          ctx.beginPath()
          ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner)
          ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer)
          ctx.strokeStyle = isDarkBg
            ? `rgba(255, 255, 255, ${reticleAlpha * 0.85})`
            : `rgba(15, 23, 42, ${reticleAlpha * 0.75})`
          ctx.lineWidth = 1.4
          ctx.stroke()
        }

        // Orbiting golden spark on interactive hover
        if (isHoveringInteractive) {
          const orbitX = Math.cos(ringRotation * 2.2) * (baseRadius + 5)
          const orbitY = Math.sin(ringRotation * 2.2) * (baseRadius + 5)
          drawFourPointStar(ctx, orbitX, orbitY, 4.2, ringRotation)
          ctx.fillStyle = isDarkBg ? '#facc15' : '#ca8a04'
          ctx.fill()
        }

        ctx.restore()
      }

      // Pause loop gracefully when idle and everything has settled/faded
      const reticleSettled =
        !isPointerInside ||
        (Math.abs(mouseX - ringX) < 0.25 &&
          Math.abs(mouseY - ringY) < 0.25 &&
          now - lastMoveTimestamp > 3100 &&
          !isHoveringInteractive)

      if (
        trail.length === 0 &&
        particles.length === 0 &&
        ripples.length === 0 &&
        reticleSettled
      ) {
        rafId = null
        return
      }

      rafId = window.requestAnimationFrame(renderFrame)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('resize', resizeCanvas)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return <canvas ref={canvasRef} className="quantum-cursor-canvas" aria-hidden="true" />
}

export default QuantumCursor
