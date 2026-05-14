import { useState } from 'react';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    // Tu Access Key real de Web3Forms
    formData.append("access_key", "5f6c2ca0-1131-4a4f-86db-c4af0211544b"); 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      if (response.ok) {
        setIsSuccess(true);
        e.target.reset(); // Limpia el formulario
        // Vuelve al estado normal después de 5 segundos
        setTimeout(() => setIsSuccess(false), 5000); 
      }
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative pt-32 pb-24 px-6 md:px-16 bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
      
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 0.02, x: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute bottom-0 right-0 text-[18vw] font-display font-extrabold tracking-tighter text-white pointer-events-none z-0 whitespace-nowrap select-none"
      >
        CONTACTO
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
        
        <Reveal>
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-4 mb-8">
              <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-white/50">
                Contacto
              </p>
              <span className="w-12 h-[1px] bg-[rgba(255,255,255,0.07)]" />
            </div>

            <h2 className="font-display font-extrabold leading-[1.02] tracking-tight mb-8 text-[clamp(2.5rem,5vw,4.2rem)] text-[#f0ece4]">
              ¿Analizamos<br />
              tu próximo<br />
              <em className="font-serif italic font-light text-[#f0ece4]/40">proyecto?</em>
            </h2>

            <p className="font-mono text-[0.8rem] md:text-[0.85rem] leading-loose text-[#f0ece4]/60 mb-12 max-w-md">
              Actualmente abierto a oportunidades como Ingeniero de Preventa o Analista de Soluciones.
            </p>

            <div className="flex flex-col mt-auto border-t border-white/5">
              {[
                { 
                  label: 'tomasyanardi@gmail.com', 
                  sub: 'email →', 
                  link: 'mailto:tomasyanardi@gmail.com' 
                },
                { 
                  label: 'LinkedIn', 
                  sub: 'red profesional →', 
                  link: 'https://www.linkedin.com/in/tomas-yanardi/' 
                },
                { 
                  label: 'GitHub', 
                  sub: 'repositorios →', 
                  link: 'https://github.com/tomiiyanardi' 
                }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.link} 
                  target={item.link.startsWith('mailto:') ? "_self" : "_blank"}
                  rel={item.link.startsWith('mailto:') ? "" : "noopener noreferrer"}
                  className="flex items-center justify-between py-5 md:py-6 border-b border-white/5 text-[0.85rem] md:text-[0.95rem] text-[#f0ece4]/70 hover:text-white transition-all duration-300 group"
                >
                  <span className="transform group-hover:translate-x-2 transition-transform duration-300">
                    {item.label}
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-white/30 group-hover:text-white transition-colors">
                    {item.sub}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ── DERECHA: Formulario Funcional ── */}
        <Reveal delay={0.2}>
          <div className="flex flex-col lg:pt-0">
            <div className="flex items-center gap-4 mb-8">
              <p className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-white/50">
                Mensaje directo
              </p>
              <span className="w-12 h-[1px] bg-[rgba(255,255,255,0.07)]" />
            </div>
            
            <form className="flex flex-col" onSubmit={handleSubmit}>
              
              {/* Input: Nombre */}
              <div className="relative border-b border-white/10 focus-within:border-white transition-colors duration-300 group">
                <label className="block font-mono text-[0.65rem] tracking-[0.2em] text-white/40 uppercase pt-4 pb-1 group-focus-within:text-white transition-colors">
                  Tu nombre
                </label>
                <input 
                  type="text" 
                  name="name" // Obligatorio para Web3Forms
                  className="w-full py-2 bg-transparent outline-none text-[0.85rem] md:text-[0.95rem] font-sans text-[#f0ece4] placeholder-white/20" 
                  placeholder="Ej: Equipo de RRHH" 
                  required 
                />
              </div>

              {/* Input: Email */}
              <div className="relative border-b border-white/10 focus-within:border-white transition-colors duration-300 group mt-4">
                <label className="block font-mono text-[0.65rem] tracking-[0.2em] text-white/40 uppercase pt-4 pb-1 group-focus-within:text-white transition-colors">
                  Email
                </label>
                <input 
                  type="email" 
                  name="email" // Obligatorio para Web3Forms
                  className="w-full py-2 bg-transparent outline-none text-[0.85rem] md:text-[0.95rem] font-sans text-[#f0ece4] placeholder-white/20" 
                  placeholder="correo@empresa.com" 
                  required 
                />
              </div>

              <div className="relative border-b border-white/10 focus-within:border-white transition-colors duration-300 group mt-4">
                <label className="block font-mono text-[0.65rem] tracking-[0.2em] text-white/40 uppercase pt-4 pb-1 group-focus-within:text-white transition-colors">
                  Mensaje
                </label>
                <textarea 
                  name="message" 
                  rows="4" 
                  className="w-full py-2 bg-transparent outline-none text-[0.85rem] md:text-[0.95rem] font-sans text-[#f0ece4] placeholder-white/20 resize-none" 
                  placeholder="Detalles de la propuesta..." 
                  required 
                ></textarea>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting || isSuccess}
                className={`mt-10 px-8 py-5 border font-display text-[0.75rem] font-bold tracking-[0.15em] uppercase flex items-center justify-between transition-all duration-300
                  ${isSuccess 
                    ? 'border-[#f0ece4] bg-[#f0ece4] text-black' 
                    : 'border-white/20 text-[#f0ece4] hover:bg-white/5 hover:border-white/50'
                  }
                  ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}
                `}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-3">
                    <span className="w-4 h-4 border-2 border-[#f0ece4] border-t-transparent rounded-full animate-spin"></span>
                    Enviando...
                  </span>
                ) : isSuccess ? (
                  <span className="w-full text-center">¡Mensaje Enviado ✓!</span>
                ) : (
                  <>
                    Enviar mensaje <span className="text-lg leading-none transform translate-y-[-1px]">→</span>
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}