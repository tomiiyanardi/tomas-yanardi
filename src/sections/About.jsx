import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Reveal from '../components/Reveal';

const skills = [
  'React', 'Django', 'SpringBoot', 'Python',
  'PostgreSQL', 'REST APIs', 'MercadoPago',
  'OAuth 2.0', 'Git', 'Docker', 'JAVA', 'UI/UX',
];

const interests = [
  { num: '01', text: 'Arquitectura de software y sistemas distribuidos' },
  { num: '02', text: 'Startups y product development ágil' },
  { num: '03', text: 'UX engineering — diseño escalable en código' },
  { num: '04', text: 'Inteligencia artificial aplicada a productos' },
  { num: '06', text: 'Analizar gráficos de compra/venta' },
  { num: '07', text: 'Música y café de especialidad' },
  { num: '08', text: 'Aprender algo nuevo todos los días' },
];

// COMPONENTE: Máquina de escribir CORREGIDO (Wrap perfecto)
const TypewriterText = ({ text }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const letters = Array.from(text);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.01, delayChildren: 0.2 * i },
    }),
  };

  const child = {
    visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } },
    hidden: { opacity: 0, y: 5 },
  };

  return (
    <motion.p
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      // whitespace-pre-wrap es la magia para que respete los saltos de línea de la grilla
      className="font-mono font-light text-[0.8rem] md:text-[0.85rem] leading-loose text-[#f0ece4]/60 mb-8 whitespace-pre-wrap"
    >
      {letters.map((letter, index) => (
        <motion.span variants={child} key={index}>
          {/* Ya no forzamos el no-breaking space (\u00A0), dejamos el espacio natural */}
          {letter}
        </motion.span>
      ))}
    </motion.p>
  );
};

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#0f0f0f] px-6 md:px-16 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
    >
      {/* ── IZQUIERDA ── */}
      <div className="flex flex-col min-w-0"> {/* min-w-0 ayuda a que el contenedor no se desborde */}
        <Reveal>
          {/* Header de sección */}
          <div className="flex items-center gap-4 mb-8">
            <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-[#c8f060]">
              Sobre mí
            </p>
            <span className="w-12 h-[1px] bg-[rgba(255,255,255,0.07)]" />
          </div>

          {/* Título Gigante */}
          <h2 className="font-display font-extrabold leading-[1.02] tracking-tight mb-10 text-[clamp(2rem,3.5vw,3rem)] text-[#f0ece4]">
            Apasionado por<br />
            <em className="font-serif italic font-light text-[#f0ece4]/40">
              el código que
            </em>
            <br />
            importa
          </h2>
        </Reveal>

        {/* Textos con efecto Typwriter (Ahora respetan su columna) */}
        <div className="w-full">
          <TypewriterText text="Estudiante avanzado de Ingeniería en Sistemas con foco en desarrollo web moderno. Me especializo en construir aplicaciones escalables, bien diseñadas y con impacto real en negocios." />
          <TypewriterText text="Fundador de PrimeLogic LT, una agencia donde transformo ideas en plataformas sólidas — desde e-commerce hasta sistemas de gestión y reservas. Me mueve la intersección entre tecnología, diseño y negocio." />
        </div>

        {/* Grilla de Skills */}
        <Reveal delay={0.2}>
          <div className="flex flex-wrap gap-2 mt-4">
            {skills.map((s, index) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (index * 0.05), duration: 0.3 }}
                className="border border-[rgba(255,255,255,0.15)] bg-transparent hover:border-[#c8f060] hover:text-[#c8f060] transition-colors duration-300 font-mono text-[0.65rem] tracking-[0.1em] text-[#f0ece4]/60 px-3 py-1 cursor-default"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ── DERECHA ── */}
      <div className="flex flex-col min-w-0 lg:pt-0">
        <Reveal delay={0.3}>
          {/* Header de sección */}
          <div className="flex items-center gap-4 mb-8">
            <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-white/50">
              Intereses
            </p>
            <span className="w-12 h-[1px] bg-[rgba(255,255,255,0.07)]" />
          </div>

          {/* Lista de Intereses */}
          <ul className="flex flex-col border-t border-[rgba(255,255,255,0.07)]">
            {interests.map(({ num, text }, index) => (
              <motion.li
                key={num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + (index * 0.1), type: 'spring', damping: 20 }}
                className="group flex items-center gap-6 py-5 md:py-6 border-b border-[rgba(255,255,255,0.07)] text-[0.85rem] md:text-[0.95rem] text-[#f0ece4]/60 hover:text-[#f0ece4] transition-colors duration-300 cursor-default"
              >
                <span className="font-mono text-[0.65rem] tracking-[0.2em] text-white/30 group-hover:text-[#c8f060] transition-colors min-w-[32px]">
                  [{num}]
                </span>
                <span className="leading-snug">{text}</span>
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}