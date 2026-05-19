// Hero.jsx
import { motion, useMotionValue, useTransform } from 'framer-motion';
import ThreeCanvas from '../components/ThreeCanvas';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 15, filter: 'blur(4px)' },
  show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { type: 'spring', stiffness: 50, damping: 20 } },
};

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const handleMouseMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top  - r.height / 2);
  };

  const rotateX = useTransform(my, [-500, 500], [5, -5]);
  const rotateY = useTransform(mx, [-500, 500], [-5, 5]);

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex items-center justify-center min-h-screen overflow-hidden px-4 md:px-8 py-12"
      style={{ perspective: '1200px' }}
    >
      {/* Canvas de humo + partículas */}
      <ThreeCanvas />

      {/* Viñeta suave para enfocar el centro */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 10%, #050505 100%)' }}
      />

      {/* Tarjeta con tilt 3D */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative z-10 w-full max-w-xl"
      >
        {/* ── LIQUID GLASS CARD: TRASLUCENCIA REAL ── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative flex flex-col items-center text-center rounded-3xl overflow-hidden"
          style={{
            /* 1. Fondo extremadamente transparente. Casi puro cristal. */
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(0, 0, 0, 0.15) 100%)',
            
            /* 2. LA CLAVE: Blur bajo (5px). Si lo subís, las partículas se borran. */
            backdropFilter: 'blur(5px) saturate(120%) contrast(110%)', 
            WebkitBackdropFilter: 'blur(5px) saturate(120%) contrast(110%)',
            
            /* 3. Borde fino para contener el cristal */
            border: '1px solid rgba(255, 255, 255, 0.08)',
            
            /* 4. Sombra para despegar la tarjeta del fondo */
            boxShadow: `
              inset 0 1px 1px rgba(255, 255, 255, 0.1),
              0 25px 50px rgba(0,0,0,0.8)
            `,
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
          }}
        >
          {/* Reflejos líquidos (Glare) */}
          <div className="absolute top-0 left-[15%] w-[70%] h-[1px] pointer-events-none" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent)' }} />
          <div className="absolute top-[10%] left-0 w-[1px] h-[40%] pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.15), transparent)' }} />
          
          {/* Mancha de luz interior (liquid lensing) - Opacidad al mínimo absoluto */}
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.02, 0.05, 0.02] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 65%)', filter: 'blur(20px)' }}
          />

          {/* Etiqueta Rol */}
          <motion.p
            variants={item}
            className="font-mono text-[0.65rem] tracking-[0.25em] uppercase mb-4"
            style={{ color: 'rgba(240,236,228,0.5)' }}
          >
            Full-Stack Developer
          </motion.p>

          {/* Nombre */}
          <motion.h1
            variants={item}
            className="font-display font-extrabold leading-none tracking-tight mb-2"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3rem)', color: '#f0ece4' }}
          >
            Tomás Yanardi
          </motion.h1>

          {/* Subtítulo Académico */}
          <motion.p
            variants={item}
            className="font-serif italic font-light mb-5"
            style={{ color: 'rgba(240,236,228,0.6)', fontSize: 'clamp(1rem, 2vw, 1.15rem)' }}
          >
            Ingeniería en Sistemas · UTN
          </motion.p>

          {/* Divisor */}
          <motion.div
            variants={item}
            className="w-10 h-[1px] mx-auto mb-5"
            style={{ background: 'rgba(255,255,255,0.15)' }}
          />

          {/* Descripción */}
          <motion.p
            variants={item}
            className="font-mono font-light leading-relaxed mb-6 max-w-[400px] mx-auto text-shadow-sm"
            style={{ fontSize: '0.8rem', color: 'rgba(240,236,228,0.9)', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }} // Sombra extra al texto para legibilidad sobre fondo ruidoso
          >
            Diseño y desarrollo sistemas de gestión a medida y aplicaciones web de alto impacto. 
            Combino bases sólidas de ingeniería con un enfoque pragmático orientado a resultados.
            Con ambición de aprendizaje.
          </motion.p>

          {/* Chips de skills técnicos */}
          <motion.div
            variants={item}
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {['React & Vite','Spring Boot', 'Java', 'PostgreSQL', 'Sistemas a Medida'].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[0.65rem] tracking-[0.1em] uppercase px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(0,0,0,0.2)', // Fondo oscuro para que resalte contra el cristal
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(240,236,228,0.9)',
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
          >
            <a
              href="#projects"
              className="group relative w-full sm:w-auto text-center font-display font-bold text-[0.75rem] tracking-[0.12em] uppercase px-8 py-3.5 overflow-hidden rounded-sm transition-transform active:scale-95 shadow-[0_5px_20px_rgba(0,0,0,0.5)]"
              style={{ background: '#f0ece4', color: '#080808' }}
            >
              <div className="absolute inset-0 bg-white/40 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out" />
              <span className="relative flex items-center justify-center gap-2">
                Ver proyectos <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto text-center font-mono text-[0.7rem] tracking-[0.15em] uppercase px-8 py-3.5 rounded-sm transition-all duration-300"
              style={{ 
                border: '1px solid rgba(255,255,255,0.2)', 
                color: 'rgba(240,236,228,0.9)',
                background: 'rgba(0,0,0,0.3)' // Fondo oscuro para el botón secundario
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.color = 'rgba(240,236,228,0.9)';
                e.currentTarget.style.background = 'rgba(0,0,0,0.3)';
              }}
            >
              Contactar
            </a>
          </motion.div>

          {/* Reflejo inferior */}
          <div className="absolute bottom-0 left-[25%] w-[50%] h-[1px] pointer-events-none" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)' }} />
        </motion.div>

        {/* Ubicación */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-mono text-center mt-6"
          style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'rgba(240,236,228,0.4)' }}
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400/60 animate-pulse mr-2 align-middle shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
          GODOY CRUZ, MENDOZA
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="hidden md:flex absolute bottom-8 right-8 z-10 flex-col items-center gap-3"
      >
        <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ writingMode: 'vertical-rl', color: 'rgba(240,236,228,0.3)' }}>
          Scroll
        </span>
        <div className="w-[1px] h-10 overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <div className="w-full h-1/2 bg-white/50 animate-[scrollDown_2s_ease-in-out_infinite]" />
        </div>
      </motion.div>

      <style>{`
        @keyframes scrollDown {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}