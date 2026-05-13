import { useEffect, useRef } from 'react'

/**
 * ThreeCanvas — fondo animado del hero.
 *
 * Usa Canvas 2D nativo (sin WebGL, sin Three.js) para evitar:
 *  - El límite de contextos WebGL del navegador (máx ~8-16)
 *  - El doble-montaje de React StrictMode que agota esos contextos
 *
 * Efecto: partículas flotantes beige/gris + cuadrados rotantes que
 * responden al movimiento del mouse.
 */

// Singleton pattern: un solo canvas y loop compartido entre remontajes
let _canvas    = null
let _ctx       = null
let _rafId     = null
let _instances = 0

const PALETTE = ['#c2bdb5', '#8a8680', '#d4cfc7', '#6b6762', '#504d4a', '#3a3835']

function buildScene(W, H) {
  const COUNT = 110
  const particles = Array.from({ length: COUNT }, () => ({
    x:     Math.random() * W,
    y:     Math.random() * H,
    r:     Math.random() * 1.8 + 0.3,
    vx:    (Math.random() - 0.5) * 0.22,
    vy:    (Math.random() - 0.5) * 0.22,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    alpha: Math.random() * 0.42 + 0.08,
  }))

  const squareDefs = [
    { cx: 0.72, cy: 0.28, size: 64,  rot: 0.18,  dRot: 0.0028,  vyBase: 0.06,  color: '#2c2a28', alpha: 0.55 },
    { cx: 0.18, cy: 0.62, size: 40,  rot:-0.22,  dRot:-0.0018,  vyBase:-0.05,  color: '#3f3c39', alpha: 0.45 },
    { cx: 0.55, cy: 0.18, size: 28,  rot: 0.55,  dRot: 0.0035,  vyBase: 0.04,  color: '#524f4b', alpha: 0.40 },
    { cx: 0.85, cy: 0.70, size: 52,  rot:-0.10,  dRot:-0.0022,  vyBase:-0.07,  color: '#1e1d1b', alpha: 0.50 },
    { cx: 0.10, cy: 0.20, size: 20,  rot: 0.80,  dRot: 0.004,   vyBase: 0.05,  color: '#6b6762', alpha: 0.38 },
    { cx: 0.88, cy: 0.40, size: 90,  rot: 0.12,  dRot: 0.0012,  vyBase: 0.03,  color: '#3d3a37', alpha: 0.22, wire: true },
    { cx: 0.08, cy: 0.75, size: 62,  rot:-0.30,  dRot:-0.0015,  vyBase:-0.04,  color: '#504d4a', alpha: 0.20, wire: true },
  ]

  const squares = squareDefs.map(d => ({
    ...d,
    x:     d.cx * W,
    y:     d.cy * H,
    baseY: d.cy * H,
    vy:    d.vyBase,
  }))

  return { particles, squares }
}

export default function ThreeCanvas() {
  const mountRef = useRef(null)
  const sceneRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    _instances++
    const container = mountRef.current
    if (!container) return

    // ── Singleton canvas ─────────────────────────────────
    if (!_canvas) {
      _canvas              = document.createElement('canvas')
      _canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;'
      _ctx = _canvas.getContext('2d')
    }
    // Remove from previous parent if any, then attach here
    if (_canvas.parentNode !== container) {
      if (_canvas.parentNode) _canvas.parentNode.removeChild(_canvas)
      container.appendChild(_canvas)
    }

    const resize = () => {
      const W = container.clientWidth  || window.innerWidth
      const H = container.clientHeight || window.innerHeight
      _canvas.width  = W
      _canvas.height = H
      sceneRef.current = buildScene(W, H)
    }
    resize()

    // ── Mouse parallax ───────────────────────────────────
    const onMouse = (e) => {
      const W = _canvas.width
      const H = _canvas.height
      mouseRef.current.x = (e.clientX / W - 0.5)
      mouseRef.current.y = (e.clientY / H - 0.5)
    }
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('resize',    resize)

    // ── Draw loop ────────────────────────────────────────
    if (_rafId) {
      cancelAnimationFrame(_rafId)
      _rafId = null
    }

    function draw() {
      if (!_ctx || !sceneRef.current) return
      _rafId = requestAnimationFrame(draw)

      const ctx              = _ctx
      const W                = _canvas.width
      const H                = _canvas.height
      const { particles, squares } = sceneRef.current
      const mx               = mouseRef.current.x
      const my               = mouseRef.current.y

      ctx.clearRect(0, 0, W, H)

      // Particles
      for (const p of particles) {
        p.x += p.vx + mx * 0.05
        p.y += p.vy + my * 0.05
        if (p.x < -2)    p.x = W + 2
        if (p.x > W + 2) p.x = -2
        if (p.y < -2)    p.y = H + 2
        if (p.y > H + 2) p.y = -2

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle   = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Squares
      for (const sq of squares) {
        sq.rot += sq.dRot
        sq.y   += sq.vy * 0.35
        if (Math.abs(sq.y - sq.baseY) > 28) sq.vy *= -1

        ctx.save()
        ctx.translate(sq.x + mx * 22, sq.y + my * 14)
        ctx.rotate(sq.rot)
        ctx.globalAlpha = sq.alpha

        if (sq.wire) {
          ctx.strokeStyle = sq.color
          ctx.lineWidth   = 1
          ctx.strokeRect(-sq.size / 2, -sq.size / 2, sq.size, sq.size)
        } else {
          ctx.fillStyle = sq.color
          ctx.fillRect(-sq.size / 2, -sq.size / 2, sq.size, sq.size)
        }

        ctx.globalAlpha = 1
        ctx.restore()
      }
    }

    draw()

    // ── Cleanup ──────────────────────────────────────────
    return () => {
      _instances--
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize',    resize)

      if (_instances <= 0) {
        cancelAnimationFrame(_rafId)
        _rafId     = null
        if (_canvas && _canvas.parentNode) {
          _canvas.parentNode.removeChild(_canvas)
        }
        _canvas    = null
        _ctx       = null
        _instances = 0
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  )
}