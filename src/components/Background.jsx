import { useEffect, useRef } from 'react'

export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -999, y: -999 }
    let dots = [], frame, t = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.min(90, Math.floor(canvas.width / 16))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * 0.4, dy: (Math.random() - 0.5) * 0.4,
      }))
      if (still) draw()
    }
    const line = (a, b, alpha) => {
      ctx.strokeStyle = `rgba(56,189,248,${alpha})`
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
    }
    const beat = x => {
      const p = x % 300
      if (p > 130 && p < 145) return -60
      if (p >= 145 && p < 160) return 30
      return 0
    }
    function draw() {
      const { width: w, height: h } = canvas
      ctx.clearRect(0, 0, w, h)
      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 250)
      glow.addColorStop(0, 'rgba(14,165,233,0.18)')
      glow.addColorStop(1, 'transparent')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      dots.forEach((d, i) => {
        d.x = (d.x + d.dx + w) % w
        d.y = (d.y + d.dy + h) % h
        ctx.fillStyle = '#38bdf880'
        ctx.fillRect(d.x - 2, d.y - 2, 4, 4)
        for (const o of dots.slice(i + 1))
          if (Math.hypot(d.x - o.x, d.y - o.y) < 120) line(d, o, 0.12)
        if (Math.hypot(d.x - mouse.x, d.y - mouse.y) < 180) line(d, mouse, 0.5)
      })

      t += 2
      ctx.strokeStyle = 'rgba(45,212,191,0.35)'
      ctx.beginPath()
      for (let x = 0; x < w; x += 4) ctx.lineTo(x, h * 0.8 + beat(x + t))
      ctx.stroke()
      if (!still) frame = requestAnimationFrame(draw)
    }
    const move = e => { mouse.x = e.clientX; mouse.y = e.clientY }

    resize()
    if (!still) draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />
}