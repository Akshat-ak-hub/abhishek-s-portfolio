import { Terminal, Braces, BadgeCheck } from 'lucide-react'
import AnimateOnScroll from './AnimateOnScroll'

const certs = [
  { icon: <Terminal size={22} />, title: 'Programming in Python: A Hands-on Introduction', desc: 'Hands-on certification covering Python fundamentals, control flow, data structures, and practical programming techniques.', badge: 'Certified' },
  { icon: <Braces size={22} />, title: 'Object-Oriented Programming', desc: 'Certification strengthening OOP principles — classes, objects, inheritance, polymorphism, and structured problem decomposition.', badge: 'Certified' },
]

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <AnimateOnScroll className="section-header">
          <span className="section-tag">&lt;certifications&gt;</span>
          <h2 className="section-title">Certifications & <span className="text-gradient">Learning</span></h2>
          <p className="section-subtitle">Continuous learning and professional development</p>
        </AnimateOnScroll>
        <div className="certs-grid">
          {certs.map(c => (
            <AnimateOnScroll key={c.title} className="cert-card">
              <div className="cert-icon">{c.icon}</div>
              <div className="cert-content"><h3>{c.title}</h3><p>{c.desc}</p></div>
              <div className="cert-badge"><BadgeCheck size={14} />{c.badge}</div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
