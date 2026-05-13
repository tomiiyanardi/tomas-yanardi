import CustomCursor from './components/CustomCursor'
import ThreeCanvas  from './components/ThreeCanvas'
import Nav          from './components/Nav'
import Hero         from './sections/Hero'
import About        from './sections/About'
import Projects     from './sections/Projects'
import Contact      from './sections/Contact'
import Footer       from './components/Footer'

export default function App() {
  return (
    <>
      {/* Fixed helpers */}
      <CustomCursor />
      <div className="grid-line" style={{ left: '4rem' }} />
      <div className="grid-line" style={{ right: '4rem' }} />

      {/* Global nav */}
      <Nav />

      {/* Sections */}
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}