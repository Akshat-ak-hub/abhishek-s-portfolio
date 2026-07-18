import { Brain, Zap, Rocket } from 'lucide-react'
import AnimateOnScroll from './AnimateOnScroll'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <AnimateOnScroll className="section-header">
          <span className="section-tag">&lt;about&gt;</span>
          <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
          <p className="section-subtitle">Get to know the developer behind the code</p>
        </AnimateOnScroll>
        <div className="about-grid">
          <AnimateOnScroll className="about-text" direction="left">
            <p>I'm a <strong>Computer Science Engineering</strong> student at <strong>Chandigarh University</strong> with strong foundations in <span className="text-accent">Data Structures & Algorithms</span>, <span className="text-accent2">Object-Oriented Programming</span>, and <span className="text-gold">DBMS</span>. I'm proficient in Python, C++, Java, and SQL, and enjoy turning complex problems into clean, working solutions.</p>
            <p>My hands-on experience spans <strong>web development</strong>, <strong>AI/ML</strong>, and <strong>IoT</strong> applications — from building an AI-powered water-quality monitoring network to developing NLP-based career guidance tools. I'm actively seeking <strong>Software Development</strong> and <strong>Data Engineering</strong> internships where I can build impactful, real-world systems.</p>
          </AnimateOnScroll>
          <AnimateOnScroll className="about-cards" direction="right">
            {[
              { icon: <Brain size={22} />, title: 'Problem Solver', desc: 'Strong grasp of DSA, dynamic programming, and algorithm design honed through intensive practice.' },
              { icon: <Zap size={22} />, title: 'Rapid Prototyper', desc: 'Quickly build and iterate on web, AI/ML, and IoT prototypes across the full stack.' },
              { icon: <Rocket size={22} />, title: 'AI & IoT Explorer', desc: 'Passionate about applying AI/ML and IoT to solve meaningful, real-world challenges.' },
            ].map(c => (
              <div className="about-card" key={c.title}>
                <div className="about-card-icon">{c.icon}</div>
                <div><h3>{c.title}</h3><p>{c.desc}</p></div>
              </div>
            ))}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
