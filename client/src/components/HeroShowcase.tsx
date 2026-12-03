import React, { useEffect, useRef, useState } from 'react'
import '../styles/components/HeroShowcase.css'

type ShowcaseMode = 'wave' | 'orbit' | 'matrix'

interface Point3D {
  x: number
  y: number
  z: number
  tx: number
  ty: number
  tz: number
  color: string
  radius: number
  phase: number
  ringGroup: number
}

interface Shockwave {
  radius: number
  maxRadius: number
  alpha: number
}

const NODE_COUNT = 144
const PALETTE = ['#facc15', '#fbbf24', '#eab308', '#ca8a04', '#ffffff']

const MODE_LABELS: { id: ShowcaseMode; label: string; tag: string }[] = [
  { id: 'wave', label: '01 Wave', tag: 'KINETIC WAVE' },
  { id: 'orbit', label: '02 Orbit', tag: 'GYRO ASTROLABE' },
  { id: 'matrix', label: '03 Matrix', tag: 'SYSTEM LATTICE' },
]

/**
 * Computes 3D target coordinates for each sculpture mode so particles
 * morph fluidly between forms on mode transitions.
 */
function computeTargetPosition(
  index: number,
  mode: ShowcaseMode,
  scaleRadius: number,
  timeSec: number,
): { x: number; y: number; z: number } {
  if (mode === 'wave') {
    const cols = 18
    const rows = 8
    const uIdx = index % cols
    const vIdx = Math.floor(index / cols)
    const u = (uIdx / cols) * Math.PI * 2
    const v = (vIdx / (rows - 1) - 0.5) * 1.45

    const majorR = scaleRadius * 0.78
    const minorR = scaleRadius * 0.32
    const twist = u * 1.5 + timeSec * 1.15
    const ripple = Math.sin(u * 3 - timeSec * 2.1) * (scaleRadius * 0.08)

    const x = (majorR + (minorR + ripple) * Math.cos(twist) * v) * Math.cos(u)
    const z = (majorR + (minorR + ripple) * Math.cos(twist) * v) * Math.sin(u)
    const y = (minorR + ripple) * Math.sin(twist) * v * 1.35 + Math.cos(u * 2 + timeSec * 1.6) * (scaleRadius * 0.1)

    return { x, y, z }
  }

  if (mode === 'orbit') {
    // 3 tilted precision gimbal rings (36 pts each) + 36 Fibonacci inner core points
    if (index < 108) {
      const ring = Math.floor(index / 36)
      const angle = ((index % 36) / 36) * Math.PI * 2 + timeSec * (ring === 1 ? -0.45 : 0.38)
      const r = scaleRadius * (0.98 - ring * 0.14)
      const rawX = Math.cos(angle) * r
      const rawY = Math.sin(angle) * r

      if (ring === 0) {
        return { x: rawX, y: rawY * 0.42, z: rawY * 0.9 }
      }
      if (ring === 1) {
        return { x: rawX * 0.55, y: rawY, z: rawX * 0.83 }
      }
      return { x: rawX * 0.88 - rawY * 0.4, y: rawY * 0.85, z: rawX * 0.46 }
    }

    const coreIndex = index - 108
    const coreTotal = NODE_COUNT - 108
    const phi = Math.acos(1 - (2 * (coreIndex + 0.5)) / coreTotal)
    const theta = Math.PI * (1 + Math.sqrt(5)) * coreIndex + timeSec * 0.5
    const r = scaleRadius * 0.42
    return {
      x: r * Math.sin(phi) * Math.cos(theta),
      y: r * Math.sin(phi) * Math.sin(theta),
      z: r * Math.cos(phi),
    }
  }

  // 'matrix': 3D Architectural Lattice (4x4x4 = 64 inner + 80 outer chamfered frame/edges)
  if (index < 64) {
    const gx = index % 4
    const gy = Math.floor(index / 4) % 4
    const gz = Math.floor(index / 16)
    const step = scaleRadius * 0.34
    const offset = step * 1.5
    return {
      x: gx * step - offset,
      y: gy * step - offset,
      z: gz * step - offset,
    }
  }

  // Outer architectural hyper-frame points (12 edges * ~6 points + 8 corners)
  const frameIndex = index - 64
  const frameTotal = NODE_COUNT - 64
  const edgeIndex = frameIndex % 12
  const t = ((Math.floor(frameIndex / 12) + 0.5) / Math.ceil(frameTotal / 12)) * 2 - 1
  const s = scaleRadius * 0.82

  const edges: [number, number, number][] = [
    [t * s, -s, -s],
    [t * s, s, -s],
    [t * s, -s, s],
    [t * s, s, s],
    [-s, t * s, -s],
    [s, t * s, -s],
    [-s, t * s, s],
    [s, t * s, s],
    [-s, -s, t * s],
    [s, -s, t * s],
    [-s, s, t * s],
    [s, s, t * s],
  ]

  const [x, y, z] = edges[edgeIndex]
  return { x, y, z }
}

export const HeroShowcase: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const modeRef = useRef<ShowcaseMode>('wave')

  const [activeMode, setActiveMode] = useState<ShowcaseMode>('wave')
  const [fps, setFps] = useState<number>(60)

  const handleModeSwitch = (mode: ShowcaseMode) => {
    modeRef.current = mode
    setActiveMode(mode)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = canvas.parentElement?.clientWidth || 440
    let height = canvas.parentElement?.clientHeight || 340
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const syncSize = () => {
      if (!canvas.parentElement) return
      width = canvas.parentElement.clientWidth || 440
      height = canvas.parentElement.clientHeight || 340
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    syncSize()

    const baseRadius = () => Math.min(width, height) * 0.42
    const points: Point3D[] = []

    for (let i = 0; i < NODE_COUNT; i++) {
      const init = computeTargetPosition(i, modeRef.current, baseRadius(), 0)
      points.push({
        x: init.x,
        y: init.y,
        z: init.z,
        tx: init.x,
        ty: init.y,
        tz: init.z,
        color: PALETTE[i % PALETTE.length],
        radius: i % 5 === 0 ? 2.8 : 1.7 + (i % 3) * 0.45,
        phase: (i * 0.42) % (Math.PI * 2),
        ringGroup: i % 12,
      })
    }

    let angleX = 0.28
    let angleY = 0
    let velX = 0.0018
    let velY = 0.0045
    let targetTiltX = 0.28
    let targetTiltY = 0
    let pointerX = -999
    let pointerY = -999
    let isDragging = false
    let lastClientX = 0
    let lastClientY = 0

    const shockwaves: Shockwave[] = []

    const handleStageMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width
      const ny = (e.clientY - rect.top) / rect.height

      stage.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`)
      stage.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`)
      stage.style.setProperty('--tilt-x', `${((0.5 - ny) * 8).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${((nx - 0.5) * 9).toFixed(2)}deg`)

      const canvasRect = canvas.getBoundingClientRect()
      pointerX = e.clientX - canvasRect.left
      pointerY = e.clientY - canvasRect.top

      if (isDragging) {
        const dx = e.clientX - lastClientX
        const dy = e.clientY - lastClientY
        velY = dx * 0.0045
        velX = dy * 0.0045
        angleY += dx * 0.007
        angleX += dy * 0.007
      } else {
        targetTiltX = 0.25 + (ny - 0.5) * 0.55
        targetTiltY = (nx - 0.5) * 0.55
      }

      lastClientX = e.clientX
      lastClientY = e.clientY
    }

    const handleStageLeave = () => {
      stage.style.setProperty('--tilt-x', '0deg')
      stage.style.setProperty('--tilt-y', '0deg')
      stage.style.setProperty('--spot-x', '50%')
      stage.style.setProperty('--spot-y', '45%')
      pointerX = -999
      pointerY = -999
      isDragging = false
    }

    const handleCanvasDown = (e: PointerEvent) => {
      isDragging = true
      lastClientX = e.clientX
      lastClientY = e.clientY

      shockwaves.push({
        radius: 12,
        maxRadius: baseRadius() * 1.45,
        alpha: 0.9,
      })
    }

    const handleWindowUp = () => {
      isDragging = false
    }

    stage.addEventListener('pointermove', handleStageMove)
    stage.addEventListener('pointerleave', handleStageLeave)
    canvas.addEventListener('pointerdown', handleCanvasDown)
    window.addEventListener('pointerup', handleWindowUp)
    window.addEventListener('resize', syncSize)

    let rafId = 0
    let frames = 0
    let lastFpsStamp = performance.now()

    const render = (now: number) => {
      frames++
      if (now - lastFpsStamp >= 1000) {
        setFps(frames)
        frames = 0
        lastFpsStamp = now
      }

      const timeSec = now * 0.001
      const scaleR = baseRadius()
      const mode = modeRef.current

      ctx.clearRect(0, 0, width, height)

      if (!isDragging) {
        velX += (0.0015 - velX) * 0.04
        velY += (0.0045 - velY) * 0.04
        angleX += (targetTiltX - angleX) * 0.03 + velX
        angleY += velY + (targetTiltY - 0) * 0.015
      }

      const cosX = Math.cos(angleX)
      const sinX = Math.sin(angleX)
      const cosY = Math.cos(angleY)
      const sinY = Math.sin(angleY)
      const cx = width / 2
      const cy = height / 2
      const fov = 460

      // Ambient warm core aura
      const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, scaleR * 1.15)
      aura.addColorStop(0, 'rgba(250, 204, 21, 0.2)')
      aura.addColorStop(0.45, 'rgba(202, 138, 4, 0.07)')
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = aura
      ctx.beginPath()
      ctx.arc(cx, cy, scaleR * 1.15, 0, Math.PI * 2)
      ctx.fill()

      // Subtle outer precision astrolabe bezel rings
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(timeSec * 0.14)
      ctx.beginPath()
      ctx.arc(0, 0, scaleR * 1.12, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.16)'
      ctx.lineWidth = 1
      ctx.setLineDash([4, 10])
      ctx.stroke()
      ctx.restore()

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(-timeSec * 0.1)
      ctx.beginPath()
      ctx.arc(0, 0, scaleR * 1.24, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)'
      ctx.lineWidth = 1
      ctx.setLineDash([18, 26])
      ctx.stroke()
      ctx.restore()

      // Update morph targets & project points into 2D screen space
      const projected = points.map((pt, idx) => {
        const target = computeTargetPosition(idx, mode, scaleR, timeSec)
        pt.tx = target.x
        pt.ty = target.y
        pt.tz = target.z

        pt.x += (pt.tx - pt.x) * 0.09
        pt.y += (pt.ty - pt.y) * 0.09
        pt.z += (pt.tz - pt.z) * 0.09

        const x1 = pt.x * cosY - pt.z * sinY
        const z1 = pt.x * sinY + pt.z * cosY
        const y2 = pt.y * cosX - z1 * sinX
        const z2 = pt.y * sinX + z1 * cosX

        const scale = fov / (fov + z2 + scaleR)
        let sx = cx + x1 * scale
        let sy = cy + y2 * scale

        // Subtle magnetic pointer attraction / energy flare
        const dx = sx - pointerX
        const dy = sy - pointerY
        const pDist = Math.hypot(dx, dy)
        const boost = pDist < 70 ? (1 - pDist / 70) * 0.9 : 0
        if (boost > 0 && pDist > 0.1) {
          sx += (dx / pDist) * boost * 6
          sy += (dy / pDist) * boost * 6
        }

        const alpha = Math.max(0.18, Math.min(1, (z2 + scaleR * 1.1) / (scaleR * 2.1)))
        const pulse = 1 + Math.sin(timeSec * 2.6 + pt.phase) * 0.2 + boost * 0.7

        return {
          idx,
          x: sx,
          y: sy,
          z: z2,
          scale,
          alpha,
          color: pt.color,
          r: Math.max(1.2, pt.radius * scale * pulse),
          boost,
        }
      })

      // Structural hairline connections (strictly gold & warm ivory)
      const connectLimit = mode === 'matrix' ? scaleR * 0.56 : scaleR * 0.44
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i]
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < connectLimit) {
            const lineAlpha =
              (1 - dist / connectLimit) *
              Math.min(a.alpha, b.alpha) *
              (mode === 'wave' ? 0.32 : 0.26)
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle =
              a.boost > 0.25 || b.boost > 0.25
                ? `rgba(255, 255, 255, ${Math.min(0.65, lineAlpha * 1.8)})`
                : `rgba(250, 204, 21, ${lineAlpha})`
            ctx.lineWidth = a.boost > 0.25 ? 1.1 : 0.75
            ctx.stroke()
          }
        }
      }

      // Painter's depth sort and render luminous nodes
      projected.sort((a, b) => a.z - b.z)

      for (const p of projected) {
        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.boost > 0.35 ? '#ffffff' : p.color
        if (p.z > 0 || p.boost > 0.2) {
          ctx.shadowBlur = 12 * p.scale
          ctx.shadowColor = '#facc15'
        }
        ctx.fill()

        if (p.z > scaleR * 0.25) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 0.42, 0, Math.PI * 2)
          ctx.fillStyle = '#ffffff'
          ctx.fill()
        }
        ctx.restore()
      }

      // Click shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i]
        sw.radius += (sw.maxRadius - sw.radius) * 0.12 + 1.8
        sw.alpha = Math.max(0, 1 - sw.radius / sw.maxRadius)

        ctx.save()
        ctx.beginPath()
        ctx.arc(cx, cy, sw.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(250, 204, 21, ${sw.alpha * 0.75})`
        ctx.lineWidth = 1.6
        ctx.stroke()
        ctx.restore()

        if (sw.alpha <= 0.02) {
          shockwaves.splice(i, 1)
        }
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      stage.removeEventListener('pointermove', handleStageMove)
      stage.removeEventListener('pointerleave', handleStageLeave)
      canvas.removeEventListener('pointerdown', handleCanvasDown)
      window.removeEventListener('pointerup', handleWindowUp)
      window.removeEventListener('resize', syncSize)
    }
  }, [])

  const activeLabel = MODE_LABELS.find((m) => m.id === activeMode)?.tag ?? 'KINETIC WAVE'

  return (
    <div ref={stageRef} className="hero-showcase-stage">
      <div className="showcase-grid-bg" aria-hidden="true" />

      <div className="showcase-header">
        <div className="showcase-status-pill">
          <span className="showcase-pulse-dot" />
          <span className="showcase-status-label">{activeLabel}</span>
        </div>
        <span className="showcase-fps-chip">{fps} FPS</span>
      </div>

      <div className="showcase-canvas-wrap">
        <canvas ref={canvasRef} className="showcase-canvas" />
      </div>

      <div className="showcase-footer">
        <div className="showcase-mode-tabs" role="tablist" aria-label="3D visualization mode">
          {MODE_LABELS.map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={activeMode === mode.id}
              className={`showcase-mode-btn ${activeMode === mode.id ? 'is-active' : ''}`}
              onClick={() => handleModeSwitch(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </div>
        <span className="showcase-hint">Drag · Click</span>
      </div>
    </div>
  )
}

export default HeroShowcase
