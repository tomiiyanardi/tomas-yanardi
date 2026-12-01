import './Projects.css'

const otherProjects = [
  {
    id: 'motoparts',
    title: 'MotoParts Platform',
    description: 'Proyecto colaborativo en desarrollo para comercios y talleres de motocicletas. Trabajo en el catálogo, la búsqueda, los filtros, el carrito y los permisos por rol. También colaboro en el backend, los modelos de datos y la revisión de cambios con Git.',
    stack: 'Next.js, React, TypeScript, Tailwind CSS, Python, Django REST Framework y PostgreSQL',
  },
  {
    id: 'sport-fitness',
    title: 'Sport Fitness',
    description: 'Aplicación de escritorio para gestionar socios, cuotas y pagos en un gimnasio. El personal de recepción valida el ingreso por QR según el estado de la cuota.',
    stack: 'C#, ASP.NET Core, React y SQLite',
  },
  {
    id: 'full-growers',
    title: 'Full Growers / Green Feeling',
    description: 'Tienda y panel de gestión para pedidos, ventas presenciales e inventario. Integré la facturación electrónica de ARCA en homologación para Full Growers.',
    stack: 'Next.js, TypeScript, PostgreSQL y Prisma',
  },
  {
    id: 'alcorta',
    title: 'Alcorta Descartables',
    description: 'Sistema de registro de ventas e inventario con alertas de stock crítico y cálculo de márgenes por venta.',
    stack: 'React, Django, API REST y Chart.js',
    link: 'https://github.com/tomiiyanardi/AlcortaDescartables',
  },
]

export default function Projects() {
  return (
    <section className="shell work" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <h2 id="projects-title" className="work__title">Proyectos</h2>

      <article className="work-feature" id="curva-uno" aria-labelledby="curva-uno-title">
        <div className="work-feature__intro">
          <h3 id="curva-uno-title">Curva Uno</h3>
          <p className="work-feature__summary">Una plataforma de reservas y pagos para un centro de simracing que desarrollé de punta a punta.</p>
          <p className="work-stack">Java, Spring Boot, React y PostgreSQL</p>
          <a className="text-link" href="https://github.com/tomiiyanardi/curvaunoproyect">Ver código del backend <span aria-hidden="true">↗</span></a>
        </div>

        <figure className="work-feature__visual">
          <img src="/img/curva-uno-reservas.png" width="1865" height="863" alt="Terminal de reservas de Curva Uno con selección de fecha, horario y simuladores del Sector Pro" loading="lazy" decoding="async" />
        </figure>

        <div className="work-feature__process">
          <div>
            <h4>Relevamiento y planificación</h4>
            <p>Relevé los requisitos del negocio, definí las reglas de disponibilidad, señas y pagos, y planifiqué la implementación del sistema.</p>
          </div>
          <div>
            <h4>Desarrollo y pruebas</h4>
            <p>Desarrollé el frontend y el backend. Implementé el bloqueo temporal de butacas para evitar reservas duplicadas e integré Mercado Pago. Verifiqué con pruebas locales los avisos de seña y el cálculo del saldo con descuentos.</p>
          </div>
          <div>
            <h4>Despliegue y mantenimiento</h4>
            <p>Desplegué el frontend en Vercel y el backend en Railway. Me ocupé del mantenimiento, la resolución de incidencias y las actualizaciones posteriores.</p>
          </div>
        </div>
      </article>

      <div className="work-list">
        {otherProjects.map(({ id, title, description, stack, link }) => (
          <article className="work-list__entry" key={id} id={id} aria-labelledby={`title-${id}`}>
            <h3 id={`title-${id}`}>{title}</h3>
            <div>
              <p>{description}</p>
              <p className="work-stack">{stack}</p>
              {link && <a className="text-link" href={link}>Ver repositorio <span aria-hidden="true">↗</span></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
