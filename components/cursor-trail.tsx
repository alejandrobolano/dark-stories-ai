'use client'

import { useEffect, useRef } from 'react'

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const points = useRef<{ x: number; y: number; alpha: number; time: number }[]>([])
  const mouse = useRef({ x: 0, y: 0 })
  const raf = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      points.current.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 0.4,
        time: Date.now(),
      })
      if (points.current.length > 50) {
        points.current.shift()
      }
    }
    window.addEventListener('mousemove', onMove)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const now = Date.now()

      points.current = points.current.filter(p => {
        const age = now - p.time
        p.alpha = Math.max(0, 0.4 - age / 600)
        return p.alpha > 0
      })

      for (let i = 1; i < points.current.length; i++) {
        const p0 = points.current[i - 1]
        const p1 = points.current[i]
        ctx.beginPath()
        ctx.moveTo(p0.x, p0.y)
        ctx.lineTo(p1.x, p1.y)
        ctx.strokeStyle = `rgba(200, 200, 210, ${p1.alpha})`
        ctx.lineWidth = 1.5
        ctx.filter = 'blur(1px)'
        ctx.stroke()
        ctx.filter = 'none'
      }

      raf.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9998]"
      aria-hidden="true"
    />
  )
}
