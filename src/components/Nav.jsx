import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'Inicio',    href: '#home',    section: 'home'    },
  { label: 'Perfil',    href: '#about',   section: 'about'   },
  { label: 'Proyectos', href: '#projects', section: 'projects' },
  { label: 'Contacto',  href: '#contact',  section: 'contact'  },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [isOpen, setIsOpen] = useState(false); // Estado para el menú móvil

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = ['home', 'about', 'projects', 'contact'];
      let current = 'home';
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 220) current = id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (section) => {
    setActive(section);
    setIsOpen(false); // Cierra el menú en celular al clickear
  };

  // Bloquear scroll cuando el menú móvil está abierto
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; }
  }, [isOpen]);

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-[200]
        flex items-center justify-between
        px-6 md:px-16 py-5 md:py-6
        transition-all duration-500 ease-out
        ${scrolled
          ? 'border-b border-white/5 backdrop-blur-xl bg-[#0a0a0a]/80'
          : 'border-b border-transparent bg-transparent'}
      `}
    >
      {/* LOGO */}
      <a
        href="#home"
        onClick={() => handleLinkClick('home')}
        className="font-display text-sm md:text-base font-extrabold tracking-[0.15em] text-[#f0ece4] no-underline relative z-50 uppercase"
      >
        TOMÁS<span className="text-white/30">.</span>
      </a>

      {/* ── MENÚ DESKTOP (Con efecto "Magic Pill") ── */}
      <ul className="hidden md:flex items-center p-1 bg-white/5 border border-white/5 rounded-md list-none relative">
        {links.map(({ label, href, section }) => (
          <li key={section} className="relative">
            <a
              href={href}
              onClick={() => handleLinkClick(section)}
              className={`
                relative px-6 py-2 font-mono text-[0.65rem] tracking-[0.15em] uppercase no-underline
                transition-colors duration-300 z-10 block
                ${active === section ? 'text-black font-bold' : 'text-white/60 hover:text-white'}
              `}
            >
              {label}
            </a>
            {/* El cuadro blanco que se desliza por detrás */}
            {active === section && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-[#f0ece4] rounded-sm"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </li>
        ))}
      </ul>

      {/* ── BOTÓN MENÚ MÓVIL (Hamburguesa animada) ── */}
      <button
        className="md:hidden relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <motion.span 
          animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6.5 : 0 }}
          className="w-6 h-[1px] bg-[#f0ece4] block origin-center transition-transform"
        />
        <motion.span 
          animate={{ opacity: isOpen ? 0 : 1, x: isOpen ? 20 : 0 }}
          className="w-6 h-[1px] bg-[#f0ece4] block transition-all"
        />
        <motion.span 
          animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6.5 : 0 }}
          className="w-6 h-[1px] bg-[#f0ece4] block origin-center transition-transform"
        />
      </button>

      {/* ── OVERLAY MENÚ MÓVIL (Pantalla completa) ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-0 left-0 w-full h-[100dvh] bg-[#0a0a0a]/95 backdrop-blur-2xl flex flex-col items-center justify-center z-40 border-b border-white/5"
          >
            <ul className="flex flex-col gap-10 list-none text-center">
              {links.map(({ label, href, section }, i) => (
                <motion.li 
                  key={section}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <a
                    href={href}
                    onClick={() => handleLinkClick(section)}
                    className={`
                      font-display text-3xl tracking-[0.1em] uppercase no-underline
                      transition-colors duration-200
                      ${active === section ? 'text-[#f0ece4]' : 'text-white/30 hover:text-white'}
                    `}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Links extras en el menú móvil para rellenar */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 flex gap-6 font-mono text-[0.65rem] tracking-[0.2em] text-white/40 uppercase"
            >
              <a href="https://linkedin.com" className="hover:text-white">LinkedIn</a>
              <a href="https://github.com" className="hover:text-white">GitHub</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}