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
  const [isOpen, setIsOpen] = useState(false);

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
    setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; }
  }, [isOpen]);

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-[200]
        flex items-center justify-between md:justify-center
        px-6 md:px-12 py-4 md:py-6
        transition-all duration-500 ease-out
        ${scrolled && !isOpen ? 'md:py-4' : ''}
      `}
    >
      {/* ── MENÚ DESKTOP (Floating & Delgado) ── */}
      <div className={`
        hidden md:flex items-center justify-between w-full max-w-6xl
        transition-all duration-500
      `}>
        {/* LOGO */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xs md:text-sm font-extrabold tracking-[0.2em] text-[#f0ece4] no-underline uppercase"
        >
          TOMÁS<span className="text-white/30">.</span>
        </a>

        {/* Links Centrados (La "Píldora") */}
        <ul className={`
          flex items-center p-1 rounded-full list-none relative
          transition-all duration-500
          ${scrolled ? 'bg-[#0a0a0a]/60 backdrop-blur-md shadow-lg border border-white/5' : 'bg-transparent'}
        `}>
          {links.map(({ label, href, section }) => (
            <li key={section} className="relative">
              <a
                href={href}
                onClick={() => handleLinkClick(section)}
                className={`
                  relative px-5 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] uppercase no-underline
                  transition-colors duration-300 z-10 block
                  ${active === section ? 'text-black font-medium' : 'text-white/50 hover:text-white'}
                `}
              >
                {label}
              </a>
              {/* Indicador Activo (Fondo blanco) */}
              {active === section && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[#f0ece4] rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </li>
          ))}
        </ul>
        
        {/* Espaciador fantasma para centrar el menú perfectamente entre el logo y el borde derecho */}
        <div className="w-[80px]"></div> 
      </div>

      {/* ── VISTA MÓVIL (Totalmente transparente siempre) ── */}
      <div className="md:hidden flex items-center justify-between w-full">
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="font-display text-sm font-extrabold tracking-[0.2em] text-[#f0ece4] no-underline uppercase z-50 relative"
        >
          TOMÁS<span className="text-white/30">.</span>
        </a>

        <button
          className="relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-[4px]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <motion.span 
            animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 5 : 0 }}
            className="w-5 h-[1px] bg-[#f0ece4] block origin-center transition-transform"
          />
          <motion.span 
            animate={{ opacity: isOpen ? 0 : 1, x: isOpen ? 10 : 0 }}
            className="w-5 h-[1px] bg-[#f0ece4] block transition-all"
          />
          <motion.span 
            animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -5 : 0 }}
            className="w-5 h-[1px] bg-[#f0ece4] block origin-center transition-transform"
          />
        </button>
      </div>

      {/* ── OVERLAY MENÚ MÓVIL ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-0 left-0 w-full h-[100dvh] bg-[#080808]/98 backdrop-blur-2xl flex flex-col items-center justify-center z-40"
          >
            <ul className="flex flex-col gap-8 list-none text-center">
              {links.map(({ label, href, section }, i) => (
                <motion.li 
                  key={section}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                >
                  <a
                    href={href}
                    onClick={() => handleLinkClick(section)}
                    className={`
                      font-display text-2xl tracking-[0.15em] uppercase no-underline
                      transition-colors duration-200
                      ${active === section ? 'text-[#f0ece4]' : 'text-white/30 hover:text-white'}
                    `}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.4 }}
              className="absolute bottom-10 flex gap-8 font-mono text-[0.6rem] tracking-[0.2em] text-white/40 uppercase"
            >
              <a href="https://www.linkedin.com/in/tomas-yanardi/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://github.com/tomiiyanardi" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}