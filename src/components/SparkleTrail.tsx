import { useEffect, useRef } from 'react'
import { reducedMotion } from '../hooks'

type Spark = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  ttl: number
  size: number
  tone: number
}

type Ring = { x: number; y: number; r: number; life: number; ttl: number }

const GOLD = ['177, 138, 70', '216, 181, 108', '241, 217, 163']
const MAX_SPARKS = 150

/**
 * Fine gold dust that follows the cursor and bursts outward on click.
 * Desktop / fine-pointer only; does nothing for reduced-motion users.
 */
export default function SparkleTrail({ enabled }: { enabled: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const sparks: Spark[] = []
    const rings: Ring[] = []
    let frame = 0
    let last = performance.now()
    let lastX = 0
    let lastY = 0
    let hasLast = false
    let lastSpawn = 0

    const spawn = (x: number, y: number, vx: number, vy: number, ttl: number, size: number) => {
      if (sparks.length >= MAX_SPARKS) sparks.shift()
      sparks.push({ x, y, vx, vy, life: ttl, ttl, size, tone: Math.floor(Math.random() * GOLD.length) })
    }

    const tick = (now: number) => {
      const dt = Math.min(48, now - last) / 16.667
      last = now
      ctx.clearRect(0, 0, width, height)

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.life -= dt * 16.667
        if (s.life <= 0) {
          sparks.splice(i, 1)
          continue
        }
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.vx *= Math.pow(0.94, dt)
        s.vy = s.vy * Math.pow(0.94, dt) + 0.02 * dt
        const t = s.life / s.ttl
        ctx.beginPath()
        ctx.fillStyle = `rgba(${GOLD[s.tone]}, ${(t * 0.95).toFixed(3)})`
        ctx.arc(s.x, s.y, s.size * (0.45 + t * 0.55), 0, Math.PI * 2)
        ctx.fill()
      }

      // faint constellation lines between nearby sparks
      ctx.lineWidth = 0.6
      for (let i = 0; i < sparks.length; i++) {
        const a = sparks[i]
        if (a.life / a.ttl < 0.25) continue
        for (let j = i + 1; j < sparks.length; j++) {
          const b = sparks[j]
          if (b.life / b.ttl < 0.25) continue
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > 4900) continue
          const alpha = (1 - Math.sqrt(d2) / 70) * 0.22 * Math.min(a.life / a.ttl, b.life / b.ttl)
          ctx.strokeStyle = `rgba(177, 138, 70, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i]
        r.life -= dt * 16.667
        if (r.life <= 0) {
          rings.splice(i, 1)
          continue
        }
        const t = 1 - r.life / r.ttl
        const radius = r.r + (1 - Math.pow(1 - t, 3)) * 44
        ctx.beginPath()
        ctx.strokeStyle = `rgba(197, 158, 86, ${((1 - t) * 0.5).toFixed(3)})`
        ctx.lineWidth = 1.2 * (1 - t * 0.6)
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      if (sparks.length || rings.length) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
        ctx.clearRect(0, 0, width, height)
      }
    }

    const wake = () => {
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const now = performance.now()
      if (!hasLast) {
        lastX = e.clientX
        lastY = e.clientY
        hasLast = true
        return
      }
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      const dist = Math.hypot(dx, dy)
      lastX = e.clientX
      lastY = e.clientY
      if (dist < 2.5 || now - lastSpawn < 16) return
      lastSpawn = now
      const count = Math.min(4, Math.max(1, Math.round(dist / 14)))
      for (let i = 0; i < count; i++) {
        const ox = (Math.random() - 0.5) * 7
        const oy = (Math.random() - 0.5) * 7
        spawn(
          e.clientX + ox,
          e.clientY + oy,
          -dx * 0.05 + (Math.random() - 0.5) * 0.9,
          -dy * 0.05 + (Math.random() - 0.5) * 0.9 - 0.25,
          540 + Math.random() * 460,
          1.1 + Math.random() * 1.8,
        )
      }
      wake()
    }

    const onLeave = () => {
      hasLast = false
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      rings.push({ x: e.clientX, y: e.clientY, r: 6, life: 520, ttl: 520 })
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.4
        const speed = 1.5 + Math.random() * 3
        spawn(
          e.clientX,
          e.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed - 0.4,
          460 + Math.random() * 380,
          1.2 + Math.random() * 1.6,
        )
      }
      wake()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('resize', resize)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, width, height)
    }
  }, [enabled])

  return <canvas ref={canvasRef} className="sparkle-canvas" aria-hidden="true" />
}
