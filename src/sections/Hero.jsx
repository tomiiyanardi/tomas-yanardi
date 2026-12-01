import { useRef } from 'react'
import { LazyMotion, domAnimation, m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import './Hero.css'

function CodeObject({ progress }) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const tiltX = useSpring(pointerX, { stiffness: 135, damping: 19 })
  const tiltY = useSpring(pointerY, { stiffness: 135, damping: 19 })
  const travel = useTransform(progress, [0, 0.85], [0, 160])
  const rotateX = useTransform(progress, [0, 0.82], [10, -8])
  const rotateY = useTransform(progress, [0, 0.82], [-18, 32])
  const rotateZ = useTransform(progress, [0, 0.85], [-7, 12])
  const opacity = useTransform(progress, [0, 0.62, 0.94], [1, 1, 0])

  function tiltToPointer(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 16)
    pointerY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 20)
  }

  function resetTilt() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <div className="hero-code" aria-hidden="true" onPointerMove={tiltToPointer} onPointerLeave={resetTilt}>
      <div className="hero-code__ground" />
      <m.div
        className="hero-code__rig"
        style={reduceMotion ? undefined : { y: travel, rotateX, rotateY, rotateZ, opacity }}
      >
        <m.div className="hero-code__tilt" style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}>
          <div className="hero-code__float">
            <div className="hero-code__layer hero-code__layer--back" />
            <div className="hero-code__layer hero-code__layer--middle" />
            <div className="hero-code__editor">
              <div className="hero-code__file">
                <span className="hero-code__dot" />
                <span>BookingService.java</span>
                <span className="hero-code__brackets">{'{ }'}</span>
              </div>
              <pre className="hero-code__snippet"><code>
                <span className="hero-code__annotation">@Transactional</span>{'\n'}
                <span className="hero-code__keyword">public</span>{' Booking reserve(Slot slot) {\n'}
                {'  '}<span className="hero-code__keyword">var</span>{' seat = lockAvailableSeat(slot);\n'}
                {'  '}<span className="hero-code__keyword">return</span>{' bookingRepository.save(\n'}
                {'      '}<span className="hero-code__keyword">new</span>{' Booking(seat, slot)\n'}
                {'  );\n}'}
              </code></pre>
            </div>
          </div>
        </m.div>
      </m.div>
    </div>
  )
}

export default function Hero({ github }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  return (
    <section className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <div className="shell hero__layout">
        <div className="hero__content">
          <p className="hero__role">Desarrollador Full Stack Junior</p>
          <h1 id="hero-title">Tomás<br />Yanardi<span>.</span></h1>
          <p className="hero__description">
            Desarrollo sistemas de reservas, ventas e inventario, con foco en <strong>Java, Spring Boot</strong> y análisis funcional.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">Ver proyectos <span aria-hidden="true">↓</span></a>
            <a className="button button--quiet" href={github}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <LazyMotion features={domAnimation} strict>
          <CodeObject progress={scrollYProgress} />
        </LazyMotion>
      </div>
    </section>
  )
}
