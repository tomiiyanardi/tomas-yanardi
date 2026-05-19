import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })
  const rafRef  = useRef(null)
  
  // Estado para saber si es un dispositivo táctil
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    // Verificamos si el dispositivo principal es táctil (celulares, tablets)
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    setIsTouchDevice(isTouch)

    // Si es táctil, salimos del useEffect temprano y no ejecutamos animaciones
    if (isTouch) return

    const onMove = (e) => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
    }
    document.addEventListener('mousemove', onMove)

    const animate = () => {
      const { mx, my } = pos.current
      let { rx, ry } = pos.current

      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px'
        dotRef.current.style.top  = my + 'px'
      }
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      pos.current.rx = rx
      pos.current.ry = ry
      
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px'
        ringRef.current.style.top  = ry + 'px'
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Si es dispositivo táctil, no renderizamos absolutamente nada en el DOM
  if (isTouchDevice) return null

  return (
    <>
      {/* Opcional: Agregamos clases hidden y md:block por precaución extra usando CSS (Tailwind) */}
      <div className="cursor hidden md:block" ref={dotRef} />
      <div className="cursor-ring hidden md:block" ref={ringRef} />
    </>
  )
}