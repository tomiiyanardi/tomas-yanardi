import { useEffect, useRef, useState } from 'react'
import './SiteHeader.css'

const sections = [
  ['#projects', 'Proyectos'],
  ['#about', 'Sobre mí'],
  ['#contact', 'Contacto'],
]

function Wordmark({ onClick }) {
  return (
    <a className="wordmark" href="#home" aria-label="Tomás Yanardi, inicio" onClick={onClick}>
      <span className="wordmark__mark" aria-hidden="true">T</span>
      <span>Tomás Yanardi</span>
    </a>
  )
}

export default function SiteHeader({ links }) {
  const dialog = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)')
    function onResize() {
      if (desktop.matches && dialog.current.open) dialog.current.close()
    }
    desktop.addEventListener('change', onResize)
    return () => desktop.removeEventListener('change', onResize)
  }, [])

  function navigate(event) {
    dialog.current.close()
    const target = document.querySelector(event.currentTarget.hash)
    target?.focus({ preventScroll: true })
  }

  return (
    <>
      <header className="site-header" id="home" tabIndex={-1}>
        <div className="shell site-header__inner">
          <Wordmark />
          <nav aria-label="Navegación principal">
            {sections.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <button type="button" className="menu-toggle" aria-label="Abrir menú" aria-haspopup="dialog"
            aria-expanded={open} aria-controls="mobile-menu"
            onClick={() => { dialog.current.showModal(); setOpen(true) }}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <dialog className="mobile-menu" id="mobile-menu" ref={dialog}
        aria-label="Menú de navegación" onClose={() => setOpen(false)}>
        <div className="mobile-menu__bar">
          <Wordmark onClick={navigate} />
          <button type="button" autoFocus className="menu-toggle menu-toggle--close"
            aria-label="Cerrar menú" onClick={() => dialog.current.close()}><span /><span /></button>
        </div>
        <nav className="mobile-menu__links" aria-label="Secciones">
          {sections.map(([href, label]) => <a key={href} href={href} onClick={navigate}>{label}<span aria-hidden="true">↘</span></a>)}
        </nav>
        <div className="mobile-menu__socials">
          <a href={links.github}>GitHub ↗</a><a href={links.linkedin}>LinkedIn ↗</a>
        </div>
      </dialog>
    </>
  )
}
