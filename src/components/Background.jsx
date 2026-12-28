import { useEffect, useRef } from 'react'

export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -999, y: -999 }
    let traces = [], frame

    const dot = (p, r, color) => {
      ctx.fillStyle = color
      ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill()
    }
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.min(45, Math.floor(canvas.width / 30))
      traces = Array.from({ length: count }, () => {
        const x = Math.random() * canvas.width, y = Math.random() * canvas.height
        const a = 40 + Math.random() * 100, b = 20 + Math.random() * 50
        const s = Math.random() < 0.5 ? -1 : 1
        return {
          pts: [[x, y], [x + a, y], [x + a + b, y + b * s], [x + 2 * a + b, y + b * s]],
          t: Math.random() * 3,
        }
      })
      if (still) draw()
    }
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220)
      glow.addColorStop(0, 'rgba(245,158,11,0.15)')
      glow.addColorStop(1, 'transparent')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (const tr of traces) {
        const { pts } = tr
        const near = Math.hypot(pts[1][0] - mouse.x, pts[1][1] - mouse.y) < 200
        ctx.strokeStyle = near ? '#dcc9a3cc' : '#10b98133'
        ctx.lineWidth = 2
        ctx.beginPath()
        pts.forEach(p => ctx.lineTo(p[0], p[1]))
        ctx.stroke()
        dot(pts[0], 4, ctx.strokeStyle)
        dot(pts[3], 4, ctx.strokeStyle)

        tr.t = (tr.t + 0.012) % 3
        const i = Math.floor(tr.t), f = tr.t - i
        const [p, q] = [pts[i], pts[i + 1]]
        dot([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f], 2.5, '#efe4cc')
      }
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

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-45" />
}