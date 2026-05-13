export default function Footer() {
  return (
    <footer className="border-t border-white/7 px-16 py-6 flex items-center justify-between">
      <span className="font-mono text-[0.65rem] tracking-wide text-[var(--muted)]">
        © 2025 — Todos los derechos reservados
      </span>
      <a
        href="#home"
        className="font-mono text-[0.65rem] tracking-widest uppercase text-[var(--muted)] no-underline hover:text-[var(--accent)] transition-colors duration-200"
      >
        ↑ Volver al inicio
      </a>
    </footer>
  )
}