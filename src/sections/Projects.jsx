import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from '../components/Reveal';

const projects = [
  {
    num: '01',
    tag: 'AGENCIA',
    name: 'PrimeLogic LT',
    desc: 'Agencia de desarrollo de software a medida. Construcción de plataformas empresariales, landing pages de alta conversión y aplicaciones web escalables. Cero deuda técnica. Desde Mendoza para el mundo.',
    extendedDesc: 'Para PrimeLogic LT desarrollé la infraestructura completa de la marca. El enfoque principal fue crear un ecosistema digital que transmitiera profesionalismo técnico y alta conversión comercial. Se implementaron pipelines de CI/CD para despliegues automatizados y una arquitectura frontend altamente optimizada para SEO.',
    tech: ['React', 'Next.js', 'Django', 'PostgreSQL', 'Vercel'],
    link: 'https://www.primelogiclt.com/',
    linkLabel: 'primelogiclt.com',
    images: ['/img/prime-1.jpg', '/img/prime-2.jpg']
  },
  {
    num: '02',
    tag: 'GESTIÓN',
    name: 'Alcorta Descartables',
    desc: 'Sistema integral para negocio de descartables. Control de stock en tiempo real, registro de ventas y dashboard económico.',
    extendedDesc: 'El desafío principal de Alcorta era la pérdida de mercancía por falta de control manual. Desarrollé un sistema que no solo controla el inventario, sino que alerta sobre stock crítico y calcula márgenes de ganancia brutos y netos por venta, permitiendo una toma de decisiones basada en datos reales.',
    tech: ['React', 'Django', 'REST API', 'Chart.js'],
    link: null,
    linkLabel: 'Ver detalles',
    images: ['/img/alcorta-1.jpg', '/img/alcorta-2.jpg']
  },
  {
    num: '03',
    tag: 'RESERVAS',
    name: 'Curva Uno',
    desc: 'Plataforma de reserva de butacas para centro de simracing. Gestión de calendario, bloqueo de fechas y pagos integrados.',
    extendedDesc: 'Curva Uno sufría de problemas operativos por el solapamiento de turnos. Implementé un motor de reservas interactivo donde los usuarios pueden seleccionar butacas específicas. Al integrar MercadoPago y Google Calendar, el proceso de reserva se redujo de varios minutos (vía WhatsApp) a menos de 1 minuto.',
    tech: ['React', 'OAuth 2.0', 'MercadoPago', 'Google Calendar'],
    link: 'https://www.curvauno.com/',
    linkLabel: 'Ver proyecto',
    images: ['/img/curva-1.jpg', '/img/curva-2.jpg']
  },
  {
    num: '04',
    tag: 'E-COMMERCE',
    name: 'Ecommerce Genérico',
    desc: 'Tienda online modular. Variantes, carrito persistente, autenticación de usuarios y checkout con pasarela de pagos.',
    extendedDesc: 'Desarrollo de un núcleo (core) de comercio electrónico adaptable a diferentes rubros. Cuenta con manejo de estado global complejo para el carrito, persistencia de datos y un panel administrativo para la gestión de productos, categorías y control de órdenes.',
    tech: ['React', 'Django', 'Auth JWT', 'Pagos'],
    link: null,
    linkLabel: 'Ver detalles',
    images: ['/img/ecommerce-1.jpg', '/img/ecommerce-2.jpg']
  },
];

// COMPONENTE MODAL MEJORADO (SCROLL UNIFICADO Y MOCKUP PERFECTO)
function ProjectModal({ project, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const nextImage = (e) => { e.stopPropagation(); setCurrentImageIndex((prev) => (prev + 1) % project.images.length); };
  const prevImage = (e) => { e.stopPropagation(); setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length); };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center bg-black/80 backdrop-blur-xl p-0 md:p-6"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl bg-[#141414] border-t md:border border-white/5 rounded-t-3xl md:rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-y-auto relative"
      >
        
        {/* Cabecera Fija (Sticky) */}
        <div className="sticky top-0 left-0 w-full flex justify-between items-center p-4 md:p-5 z-50 bg-[#141414]/90 backdrop-blur-md border-b border-white/5">
          <div className="bg-black/40 px-4 py-1.5 rounded-full border border-white/5 font-mono text-[0.65rem] text-white tracking-[0.15em] uppercase">
            {project.num} / {project.tag}
          </div>
          <button 
            onClick={onClose} 
            className="w-10 h-10 rounded-full bg-black/40 border border-white/5 text-white/60 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Galería con BROWSER MOCKUP - Ajustado para no cortar la imagen */}
        <div className="w-full bg-[#080808] p-4 md:p-10 lg:p-12 flex flex-col items-center justify-center relative group">
          
          <div className="w-full max-w-4xl bg-[#1a1a1a] rounded-lg border border-white/5 shadow-2xl p-2 relative z-10">
            {/* Puntos de control (Mockup macOS) */}
            <div className="flex gap-1.5 mb-2 pl-1.5 pt-1">
              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
            </div>

            {/* Contenedor de la Imagen: No fuerza el alto, se adapta al contenido */}
            <div className="bg-black rounded-sm flex items-center justify-center overflow-hidden w-full">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={project.images[currentImageIndex]} 
                  alt={`${project.name} preview`} 
                  /* max-h-[55vh] asegura que no sea ridículamente gigante, pero object-contain evita que se corte */
                  className="w-full h-auto max-h-[55vh] md:max-h-[65vh] object-contain" 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200' }}
                />
              </AnimatePresence>
            </div>
          </div>
          
          {/* Controles de navegación */}
          {project.images.length > 1 && (
            <div className="w-full max-w-4xl mt-6 flex justify-between items-center z-20">
              <button onClick={prevImage} className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 text-white/60 hover:text-white transition-colors font-mono text-xs tracking-widest">
                ← ANTERIOR
              </button>
              
              <div className="flex gap-2">
                {project.images.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(i); }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === currentImageIndex ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/70'}`} 
                  />
                ))}
              </div>

              <button onClick={nextImage} className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 text-white/60 hover:text-white transition-colors font-mono text-xs tracking-widest">
                SIGUIENTE →
              </button>
            </div>
          )}
        </div>

        {/* Cuerpo del Modal (Ahora tiene todo el espacio que necesite) */}
        <div className="p-6 md:p-10 lg:p-12 bg-[#141414] flex-grow">
          <h3 className="font-display font-extrabold text-3xl md:text-5xl mb-6 tracking-tight text-white leading-tight">
            {project.name}
          </h3>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map(t => (
              <span key={t} className="px-3 py-1.5 bg-white/5 rounded-md border border-white/5 font-mono text-[0.65rem] tracking-[0.1em] text-white/60 uppercase">
                {t}
              </span>
            ))}
          </div>

          <p className="font-mono text-[0.85rem] md:text-sm leading-relaxed md:leading-loose text-white/70 mb-10 max-w-3xl">
            {project.extendedDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-white/5">
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-white rounded-xl text-black font-bold text-[0.75rem] tracking-[0.1em] uppercase transition-transform active:scale-95 hover:bg-white/80">
                Visitar Web Real ↗
              </a>
            ) : (
              <span className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-white/10 rounded-xl text-white/50 font-mono text-[0.7rem] tracking-[0.1em] uppercase bg-black/20">
                Sistema Privado
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// COMPONENTE PRINCIPAL
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedProject]);

  return (
    <section id="projects" className="px-6 md:px-16 py-20 md:py-28 relative">
      
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4 relative">
          <div>
            <h2 className="font-display font-extrabold leading-[0.92] tracking-tight text-5xl md:text-[clamp(2.5rem,5vw,4.2rem)] text-white relative">
              Proyectos
              <span className="block font-serif font-light text-white/40 text-[0.55em] mt-2">
                trabajo selecto
              </span>
            </h2>
          </div>
          <span className="font-mono text-[0.65rem] tracking-widest text-white/40 border-b border-white/40 pb-1 self-start md:self-auto relative">
            (04) trabajos
          </span>
        </div>
      </Reveal>

      {/* Grid Unificado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[2px] bg-white/5 border border-white/5 rounded-2xl md:rounded-none overflow-hidden relative">
        
        {projects.map((p, i) => (
          <Reveal key={p.num} delay={(i) * 0.1} className="bg-[#080808]">
            <div 
              onClick={() => setSelectedProject(p)}
              className="cursor-pointer group flex flex-col bg-[#080808] h-full hover:bg-[#141414] transition-colors relative"
            >
              {/* Miniatura de la tarjeta */}
              <div className="w-full aspect-[16/10] overflow-hidden border-b border-white/5 relative bg-[#050505] p-6 md:p-8 lg:p-10 flex flex-col items-center justify-center">
                <div className="w-full h-full bg-[#111111] rounded-md border border-white/5 shadow-inner p-1.5 flex flex-col relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
                  <div className="flex gap-1 mb-1.5 pl-1 pt-0.5">
                    <div className="w-2 h-2 rounded-full bg-white/5"></div>
                    <div className="w-2 h-2 rounded-full bg-white/5"></div>
                    <div className="w-2 h-2 rounded-full bg-white/5"></div>
                  </div>
                  <div className="flex-grow overflow-hidden bg-black rounded-sm relative aspect-video flex items-center justify-center">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover md:object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-700" 
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800' }}/>
                  </div>
                </div>
              </div>

              {/* Textos de la Tarjeta */}
              <div className="p-6 md:p-8 flex-grow flex flex-col relative">
                <p className="font-mono text-[0.6rem] tracking-widest text-white/50 uppercase mb-3">
                  {p.num} / {p.tag}
                </p>
                <h3 className="font-display font-bold leading-tight mb-3 text-2xl tracking-tight text-white group-hover:text-white transition-colors relative">
                  {p.name}
                </h3>
                <p className="font-mono font-light text-[0.75rem] leading-relaxed text-white/60 mb-6 flex-grow relative">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6 relative">
                  {p.tech.slice(0, 3).map(t => (
                    <span key={t} className="rounded-md border border-white/5 bg-white/5 font-mono text-[0.6rem] tracking-widest text-white/50 px-2 py-1 uppercase relative">
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 3 && <span className="text-white/30 text-xs align-bottom">...</span>}
                </div>
              </div>
              
              <div className="px-6 md:px-8 pb-6 md:pb-8 mt-auto border-t border-transparent group-hover:border-white/5 pt-4 transition-colors relative">
                 <span className="font-mono text-[0.7rem] font-medium tracking-widest uppercase text-white/60 inline-flex items-center gap-2 group-hover:gap-3 group-hover:text-white transition-all relative">
                  Ver Detalles ↗
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

    </section>
  )
}