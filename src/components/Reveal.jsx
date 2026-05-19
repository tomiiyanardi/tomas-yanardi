import { useEffect, useRef } from 'react'

/**
 * Reveal – wraps children with a scroll-triggered fade-up animation.
 * Props:
 *   delay  – extra CSS transition-delay, e.g. "0.15s"
 *   as     – HTML tag to render, defaults to 'div'
 *   className – extra classes passed to the wrapper
 */
export default function Reveal({ children, delay = '0s', as: Tag = 'div', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </Tag>
  )
}