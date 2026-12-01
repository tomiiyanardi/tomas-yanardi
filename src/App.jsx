import Hero from './sections/Hero.jsx'
import Projects from './sections/Projects.jsx'
import Contact from './sections/Contact.jsx'

const profileLinks = {
  github: 'https://github.com/tomiiyanardi',
  linkedin: 'https://www.linkedin.com/in/tomas-yanardi/',
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Saltar al contenido</a>
      <header className="site-header" id="home">
        <div className="shell site-header__inner">
          <a className="wordmark" href="#home" aria-label="Tomás Yanardi, inicio">
            <span className="wordmark__mark" aria-hidden="true">T</span>
            <span>Tomás Yanardi</span>
          </a>
          <nav aria-label="Navegación principal">
            <a href="#projects">Proyectos</a>
            <a href="#about">Sobre mí</a>
            <a href="#contact">Contacto</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <Hero github={profileLinks.github} />

        <Projects />

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="shell about__inner">
            <h2 id="about-title">Sobre mí</h2>
            <div className="about__content">
              <p>Estudio Ingeniería en Sistemas de Información en la UTN Mendoza. Me quedan seis materias, incluido Proyecto Final, y la pasantía.</p>
              <p>Mi experiencia en atención al cliente y control de stock me ayuda a entender cómo se usan los sistemas en el día a día. Uso inteligencia artificial para explorar alternativas, diagnosticar errores y preparar casos de prueba.</p>
              <dl className="about__skills">
                <div><dt>Backend</dt><dd>Java, Spring Boot, APIs REST, Python, Django y .NET</dd></div>
                <div><dt>Frontend</dt><dd>React, Next.js y TypeScript</dd></div>
                <div><dt>Datos</dt><dd>SQL, PostgreSQL y SQLite</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <Contact links={profileLinks} />
      </main>

      <footer className="site-footer">
        <div className="shell site-footer__inner">
          <span>Tomás Yanardi <span aria-hidden="true">·</span> Mendoza, Argentina</span>
          <a href="#home">Volver al inicio <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  )
}
