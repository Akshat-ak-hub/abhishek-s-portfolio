import { useState, useEffect } from 'react'
import './styles/main.css'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import ParticleCanvas from './components/ParticleCanvas'
import GlowTrail from './components/GlowTrail'
import ScrollProgress from './components/ScrollProgress'

function App() {
  const [loading, setLoading] = useState(true)
  const [loaderVisible, setLoaderVisible] = useState(true)

  useEffect(() => {
    const fade = setTimeout(() => setLoading(false), 1900)
    const remove = setTimeout(() => setLoaderVisible(false), 2500)
    return () => { clearTimeout(fade); clearTimeout(remove) }
  }, [])

  return (
    <>
      <a href="#about" className="skip-to-content">Skip to content</a>
      <ScrollProgress />
      <ParticleCanvas />
      <GlowTrail />
      {loaderVisible && <Loader hidden={!loading} />}
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Certifications />
      <Achievements />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
