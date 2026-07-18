import { useState, useEffect, useRef } from 'react'
import { Code2, Send, Github, Linkedin, Mail } from 'lucide-react'

const phrases = ['Computer Science Engineering Student', 'DSA, OOP & DBMS Enthusiast', 'Python, C++ & Java Developer', 'AI/ML & IoT Explorer', 'Aspiring Software & Data Engineer']

export default function Hero() {
  const [text, setText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const section = heroRef.current
    if (!section) return
    const timeout = setTimeout(() => {
      const els = section.querySelectorAll('.animate-on-scroll')
      els.forEach((el, i) => {
        el.style.transitionDelay = `${i * 150}ms`
        el.classList.add('visible')
      })
    }, 1500)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const current = phrases[phraseIdx]
    const delay = deleting ? 40 : (!deleting && charIdx === current.length) ? 2000 : (deleting && charIdx === 0) ? 400 : 80

    const timer = setTimeout(() => {
      if (deleting) {
        setText(current.substring(0, charIdx - 1))
        setCharIdx(c => c - 1)
        if (charIdx <= 1) { setDeleting(false); setPhraseIdx(p => (p + 1) % phrases.length) }
      } else {
        setText(current.substring(0, charIdx + 1))
        setCharIdx(c => c + 1)
        if (charIdx + 1 === current.length) setDeleting(true)
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [charIdx, deleting, phraseIdx])

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-bg-glow"></div>
      <div className="hero-grid-overlay"></div>
      <div className="container hero-content">
        <div className="hero-left">
          <div className="hero-badge animate-on-scroll"><span className="badge-dot"></span>Available for opportunities</div>
          <h1 className="hero-name animate-on-scroll">Hi, I'm <span className="text-gradient">Abhishek Kumar Tiwari</span></h1>
          <div className="hero-role animate-on-scroll">
            <span className="typing-prefix">&gt; </span>
            <span className="typing-text">{text}</span>
            <span className="typing-cursor">|</span>
          </div>
          <p className="hero-description animate-on-scroll">
            Computer Science Engineering student with strong foundations in <span className="text-accent">DSA, OOP & DBMS</span>.
            Proficient in <span className="text-accent2">Python, C++, Java & SQL</span> with hands-on experience across{' '}
            <span className="text-gold">web, AI/ML, and IoT</span> applications. Seeking Software Development and Data Engineering internships.
          </p>
          <div className="hero-buttons animate-on-scroll">
            <a href="#projects" className="btn btn-primary"><Code2 size={18} />View Projects</a>
            <a href="#contact" className="btn btn-secondary"><Send size={18} />Contact Me</a>

          </div>
          <div className="hero-socials animate-on-scroll">
            <a href="https://github.com/tiwari412-coder" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><Github size={18} /></a>
            <a href="https://linkedin.com/in/abhishek-kumar-tiwari" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="mailto:24bcs10214@cuchd.in" className="social-icon" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <div className="hero-right animate-on-scroll">
          <div className="hero-visual">
            <div className="hero-avatar-ring"><div className="hero-avatar"><span className="avatar-initials">AT</span></div></div>
            <div className="floating-badge badge-1">Python</div>
            <div className="floating-badge badge-2">C++</div>
            <div className="floating-badge badge-3">Java</div>
            <div className="floating-badge badge-4">DSA</div>
            <div className="floating-badge badge-5">IoT</div>
            <div className="floating-badge badge-6">AI/ML</div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator"><div className="scroll-line"></div><span>Scroll</span></div>
    </section>
  )
}
