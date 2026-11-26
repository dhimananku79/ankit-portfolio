import React, { useEffect, useRef, useState } from 'react'
import '../styles/components/AiHeroOrb.css'

interface Node3D {
  x: number
  y: number
  z: number
  baseX: number
  baseY: number
  baseZ: number
  color: string
  radius: number
  pulseSpeed: number
  pulsePhase: number
}

interface PulseWave {
  radius: number
  maxRadius: number
  alpha: number
  speed: number
}

export const AiHeroOrb: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [activeTelemetry, setActiveTelemetry] = useState({
    fps: 60,
    synapses: 142,
    mode: 'QUANTUM STABLE',
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let width = (canvas.width = canvas.parentElement?.clientWidth || 440)
    let height = (canvas.height = canvas.parentElement?.clientHeight || 440)

    // Handle high-DPI displays
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    // 3D Nodes generation on a sphere using Fibonacci spiral
    const nodeCount = 96
    const sphereRadius = Math.min(width, height) * 0.36
    const nodes: Node3D[] = []
    const colors = ['#facc15', '#ca8a04', '#00e599', '#38bdf8', '#fbbf24', '#10b981']

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i

      const x = sphereRadius * Math.sin(phi) * Math.cos(theta)
      const y = sphereRadius * Math.sin(phi) * Math.sin(theta)
      const z = sphereRadius * Math.cos(phi)

      nodes.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        color: colors[i % colors.length],
        radius: 2 + Math.random() * 2,
        pulseSpeed: 1.5 + Math.random() * 2,
        pulsePhase: Math.random() * Math.PI * 2,
      })
    }

    // Interactive mouse rotation tracking
    let targetRotX = 0.003
    let targetRotY = 0.005
    let rotX = 0.002
    let rotY = 0.004
    let isInteracting = false
    let lastMouseX = 0
    let lastMouseY = 0

    // Pulse shockwaves
    const pulseWaves: PulseWave[] = []

    const triggerShockwave = () => {
      pulseWaves.push({
        radius: 10,
        maxRadius: sphereRadius * 1.5,
        alpha: 1,
        speed: 4,
      })
      setActiveTelemetry((prev) => ({
        ...prev,
        mode: 'NEURAL PULSE DISCHARGED',
      }))
      setTimeout(() => {
        setActiveTelemetry((prev) => ({
          ...prev,
          mode: 'QUANTUM STABLE',
        }))
      }, 1400)
    }

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
      const rect = canvas.getBoundingClientRect()
      const x = clientX - rect.left - width / 2
      const y = clientY - rect.top - height / 2

      if (isInteracting) {
        const dx = clientX - lastMouseX
        const dy = clientY - lastMouseY
        rotY += dx * 0.005
        rotX -= dy * 0.005
      } else {
        targetRotY = (x / width) * 0.03
        targetRotX = -(y / height) * 0.03
      }

      lastMouseX = clientX
      lastMouseY = clientY
    }

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      isInteracting = true
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
      lastMouseX = clientX
      lastMouseY = clientY
      triggerShockwave()
    }

    const handlePointerUp = () => {
      isInteracting = false
    }

    const handleResize = () => {
      if (!canvas.parentElement) return
      width = canvas.parentElement.clientWidth || 440
      height = canvas.parentElement.clientHeight || 440
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }

    window.addEventListener('resize', handleResize)
    canvas.addEventListener('mousemove', handlePointerMove)
    canvas.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('mouseup', handlePointerUp)
    canvas.addEventListener('touchmove', handlePointerMove, { passive: true })
    canvas.addEventListener('touchstart', handlePointerDown, { passive: true })
    window.addEventListener('touchend', handlePointerUp)

    // 3D Matrix Rotation Math
    let angleX = 0
    let angleY = 0
    let angleZ = 0
    let ringAngle = 0
    let frameCount = 0
    let lastTime = performance.now()

    const render = (time: number) => {
      // FPS measurement
      frameCount++
      if (time - lastTime >= 1000) {
        setActiveTelemetry((prev) => ({ ...prev, fps: frameCount }))
        frameCount = 0
        lastTime = time
      }

      // Smooth inertia
      rotX += (targetRotX - rotX) * 0.05
      rotY += (targetRotY - rotY) * 0.05

      angleX += rotX + 0.002
      angleY += rotY + 0.003
      angleZ += 0.001
      ringAngle += 0.008

      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2
      const fov = 420

      // Calculate projected 3D coordinates
      const cosX = Math.cos(angleX)
      const sinX = Math.sin(angleX)
      const cosY = Math.cos(angleY)
      const sinY = Math.sin(angleY)
      const cosZ = Math.cos(angleZ)
      const sinZ = Math.sin(angleZ)

      const projected = nodes.map((node) => {
        // Y rotation
        let x1 = node.baseX * cosY - node.baseZ * sinY
        let z1 = node.baseX * sinY + node.baseZ * cosY

        // X rotation
        let y2 = node.baseY * cosX - z1 * sinX
        let z2 = node.baseY * sinX + z1 * cosX

        // Z rotation
        let x3 = x1 * cosZ - y2 * sinZ
        let y3 = x1 * sinZ + y2 * cosZ

        const scale = fov / (fov + z2 + sphereRadius)
        const projX = centerX + x3 * scale
        const projY = centerY + y3 * scale
        const alpha = Math.max(0.15, Math.min(1, (z2 + sphereRadius) / (sphereRadius * 2)))

        return {
          x: projX,
          y: projY,
          z: z2,
          scale,
          alpha,
          color: node.color,
          radius: node.radius * scale,
          pulse: Math.sin(time * 0.003 * node.pulseSpeed + node.pulsePhase),
        }
      })

      // Sort by depth (painters algorithm)
      projected.sort((a, b) => a.z - b.z)

      // Draw Center Energy Singularity Glow
      const centerGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        sphereRadius * 0.8
      )
      centerGrad.addColorStop(0, 'rgba(250, 204, 21, 0.22)')
      centerGrad.addColorStop(0.4, 'rgba(0, 229, 153, 0.14)')
      centerGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = centerGrad
      ctx.beginPath()
      ctx.arc(centerX, centerY, sphereRadius * 0.85, 0, Math.PI * 2)
      ctx.fill()

      // Draw Holographic Orbital Ring 1
      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(ringAngle)
      ctx.scale(1, 0.38)
      ctx.beginPath()
      ctx.arc(0, 0, sphereRadius * 1.15, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)'
      ctx.lineWidth = 1.5
      ctx.setLineDash([8, 12, 24, 8])
      ctx.stroke()
      ctx.restore()

      // Draw Holographic Orbital Ring 2 (Counter-rotating)
      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(-ringAngle * 0.8)
      ctx.scale(0.38, 1)
      ctx.beginPath()
      ctx.arc(0, 0, sphereRadius * 1.22, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(0, 229, 153, 0.4)'
      ctx.lineWidth = 1.2
      ctx.setLineDash([12, 18, 6, 14])
      ctx.stroke()
      ctx.restore()

      // Render Synaptic Neural Connections
      const maxDistance = sphereRadius * 0.55
      let activeConnections = 0

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x
          const dy = projected[i].y - projected[j].y
          const dist = Math.hypot(dx, dy)

          if (dist < maxDistance) {
            activeConnections++
            const connAlpha = (1 - dist / maxDistance) * 0.35 * Math.min(projected[i].alpha, projected[j].alpha)
            ctx.beginPath()
            ctx.moveTo(projected[i].x, projected[i].y)
            ctx.lineTo(projected[j].x, projected[j].y)
            ctx.strokeStyle = `rgba(250, 204, 21, ${connAlpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Draw Nodes
      for (const p of projected) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(1.5, p.radius * (1 + p.pulse * 0.25)), 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.shadowBlur = 10 * p.scale
        ctx.shadowColor = p.color
        ctx.fill()

        // Core bright highlight
        if (p.z > 0) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, Math.max(1, p.radius * 0.4), 0, Math.PI * 2)
          ctx.fillStyle = '#ffffff'
          ctx.globalAlpha = p.alpha * 0.9
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      // Render Shockwaves
      for (let i = pulseWaves.length - 1; i >= 0; i--) {
        const wave = pulseWaves[i]
        wave.radius += wave.speed
        wave.alpha = Math.max(0, 1 - wave.radius / wave.maxRadius)

        ctx.beginPath()
        ctx.arc(centerX, centerY, wave.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(0, 229, 153, ${wave.alpha * 0.7})`
        ctx.lineWidth = 2
        ctx.stroke()

        if (wave.alpha <= 0) {
          pulseWaves.splice(i, 1)
        }
      }

      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('mousemove', handlePointerMove)
      canvas.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('mouseup', handlePointerUp)
      canvas.removeEventListener('touchmove', handlePointerMove)
      canvas.removeEventListener('touchstart', handlePointerDown)
      window.removeEventListener('touchend', handlePointerUp)
    }
  }, [])

  return (
    <div className="ai-orb-container">
      {/* 3D Interactive WebGL/Canvas Matrix */}
      <canvas ref={canvasRef} className="ai-orb-canvas" />

      {/* Futuristic Floating Telemetry HUD Card */}
      <div className="orb-hud-card hud-top-right">
        <div className="hud-badge-dot pulse-cyan"></div>
        <div className="hud-info">
          <span className="hud-title">NEURAL AI CORE</span>
          <span className="hud-stat">QUANTUM LATTICE // v4.2</span>
        </div>
      </div>

      <div className="orb-hud-card hud-bottom-left">
        <div className="hud-badge-dot pulse-purple"></div>
        <div className="hud-info">
          <span className="hud-title">REALTIME MATRIX</span>
          <span className="hud-stat">{activeTelemetry.fps} FPS • {activeTelemetry.mode}</span>
        </div>
      </div>

      {/* Cyber Reticle Guides */}
      <div className="cyber-reticle reticle-tl" aria-hidden="true"></div>
      <div className="cyber-reticle reticle-tr" aria-hidden="true"></div>
      <div className="cyber-reticle reticle-bl" aria-hidden="true"></div>
      <div className="cyber-reticle reticle-br" aria-hidden="true"></div>
    </div>
  )
}

export default AiHeroOrb