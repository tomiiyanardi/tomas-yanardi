import { motion, useMotionValue, useTransform } from 'framer-motion';
import ThreeCanvas from '../components/ThreeCanvas';

export default function Hero() {
  // --- LÓGICA DEL EFECTO 3D (TILT) SUTIL ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Calculamos la posición del mouse relativa al centro del contenedor
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  // Mapeamos el movimiento a una rotación minúscula (max 3 grados)
  const rotateX = useTransform(y, [-500, 500], [3, -3]);
  const rotateY = useTransform(x, [-500, 500], [-3, 3]);

  // --- VARIANTES DE ANIMACIÓN DE ENTRADA ---
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, filter: 'blur(4px)' },
    show: { 
      opacity: 1, y: 0, filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 50, damping: 20 } 
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex items-center justify-center min-h-screen overflow-hidden px-4 md:px-8 py-20 perspective-[1000px]"
    >
      {/* Fondo 3D base */}
      <ThreeCanvas />

      {/* Viñeta para centrar la atención */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 10%, #080808 100%)',
        }}
      />

      {/* ── Tarjeta Principal (Con efecto Tilt 3D) ─────────────────────────────── */}
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative z-10 flex flex-col items-center text-center w-full max-w-2xl"
      >
        
        {/* Manchas de luz difusas de fondo */}
        <div className="absolute inset-0 -z-10 overflow-hidden blur-[80px] opacity-20 pointer-events-none rounded-[40%]">
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute w-64 h-64 bg-white/20 top-[-10%] left-[-10%] rounded-full mix-blend-screen"
          />
        </div>

        {/* Contenedor de Cristal Refinado */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="bg-[#0f0f0f]/40 backdrop-blur-2xl border border-white/5 rounded-2xl p-8 md:p-16 w-full shadow-[0_0_80px_rgba(0,0,0,0.8)] relative overflow-hidden"
        >
          {/* Brillo dinámico en el borde superior del cristal */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />

          {/* Etiqueta / Rol */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-3 mb-6">
            <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-white/50">
              Ingeniería en Sistemas
            </p>
          </motion.div>

          {/* Nombre (Tamaño refinado, tipografía limpia y efecto shine continuo) */}
          <motion.h1
            variants={itemVariants}
            className="font-sans font-medium tracking-tight mb-2 text-3xl md:text-[3.5rem] leading-tight text-transparent bg-clip-text relative inline-block"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.8) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,1) 60%, rgba(255,255,255,0.8) 100%)',
              backgroundSize: '200% auto',
              animation: 'shine 6s linear infinite'
            }}
          >
            Tomás Yanardi
          </motion.h1>

          {/* Subtítulo (Más profesional) */}
          <motion.p
            variants={itemVariants}
            className="font-serif italic font-light text-white/40 mb-8 text-xl md:text-2xl"
          >
            Analista Sistémico & Desarrollador
          </motion.p>

          <motion.div variants={itemVariants} className="w-8 h-[1px] bg-white/10 mx-auto mb-8" />

          {/* Descripción Corta */}
          <motion.p
            variants={itemVariants}
            className="font-mono font-light text-[0.75rem] md:text-[0.8rem] leading-[1.8] text-white/60 mb-10 max-w-[400px] mx-auto"
          >
            Traduciendo requerimientos complejos en arquitecturas escalables. Foco en optimización de procesos y entrega de software orientado a resultados.
          </motion.p>

          {/* Botones de Acción (Con micro-interacciones) */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="group relative w-full sm:w-auto text-center bg-white text-black font-sans font-semibold text-[0.75rem] tracking-[0.1em] uppercase px-8 py-4 overflow-hidden rounded-sm transition-transform active:scale-95"
            >
              {/* Efecto hover deslizable dentro del botón */}
              <div className="absolute inset-0 w-full h-full bg-white/50 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out z-0" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explorar Trabajo <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto text-center border border-white/10 text-white/60 font-mono text-[0.7rem] tracking-[0.15em] uppercase px-8 py-4 transition-all duration-300 hover:border-white/40 hover:text-white rounded-sm hover:bg-white/5"
            >
              Contactar
            </a>
          </motion.div>
        </motion.div>

        {/* Ubicación (Separada sutilmente) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-mono text-[0.65rem] tracking-[0.2em] text-white/30 mt-8"
        >
            <span className="w-2 h-2 rounded-full bg-white/20 animate-pulse" />
           GODOY CRUZ, MENDOZA
        </motion.p>
      </motion.div>

      {/* ── Elementos Periféricos ─────────────────────── */}
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="hidden lg:flex absolute bottom-12 right-12 z-10 flex-col items-center gap-4"
      >
        <span className="font-mono text-[0.55rem] tracking-[0.3em] text-white/30 uppercase" style={{ writingMode: 'vertical-rl' }}>
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[scrollDown_2s_ease-in-out_infinite]" />
        </div>
      </motion.div>

      {/* Definición de Keyframes inyectados para las micro-animaciones */}
      <style>{`
        @keyframes shine {
          to { background-position: 200% center; }
        }
        @keyframes scrollDown {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}