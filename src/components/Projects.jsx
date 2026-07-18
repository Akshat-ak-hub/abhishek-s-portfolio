import { Droplets, FileSearch, Route, PlusCircle, Github, ExternalLink } from 'lucide-react'
import AnimateOnScroll from './AnimateOnScroll'

const projects = [
  { icon: <Droplets size={24} />, title: 'BIOLINK — AI-Powered Internet of Water Bodies',
    desc: 'Deployed an ESP-32 sensor network streaming 3 live water-quality parameters (temperature, pH, TDS) to environmental agencies and local authorities. Built an AI anomaly-detection pipeline flagging critical deviations in real time. Demonstrated the complete hardware–software system at Zinnovatio 3.0, a national innovation competition.',
    tech: ['ESP-32', 'Python', 'IoT Sensors', 'Real-time Streaming', 'AI/ML Analytics', 'Data Visualization'],
    gh: 'https://github.com/tiwari412-coder' },

  { icon: <FileSearch size={24} />, title: 'AI-Based Resume Skill Gap Analysis & Career Guidance',
    desc: 'Developed an AI-based system that analyzes resumes and job descriptions to identify missing skills and learning gaps for students and job seekers. Compared traditional text-based matching with modern embedding techniques to improve skill-gap detection accuracy. Built a responsive React frontend and a Python (Flask REST API) backend handling NLP preprocessing, embedding generation, and gap-analysis logic.',
    tech: ['Python', 'NLP', 'Machine Learning', 'Data Preprocessing', 'Flask', 'React'],
    gh: 'https://github.com/tiwari412-coder' },

  { icon: <Route size={24} />, title: 'Smart Route Optimization System',
    desc: "Capstone project for the Advanced DSA internship. Applies graph-based algorithms (Dijkstra's / A*) to compute optimal routes, built through intensive practice in advanced data structures including trees, graphs, and dynamic programming.",
    tech: ['C++', 'Graph Algorithms', 'Dijkstra', 'A*', 'Dynamic Programming'],
    gh: 'https://github.com/tiwari412-coder' },
]

export default function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <AnimateOnScroll className="section-header">
          <span className="section-tag">&lt;projects&gt;</span>
          <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
          <p className="section-subtitle">Real proof of technical ability</p>
        </AnimateOnScroll>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <AnimateOnScroll key={p.title} className="project-card" delay={i * 100}>
              <div className="project-card-glow"></div>
              <div className="project-header">
                <div className="project-icon">{p.icon}</div>
                <div className="project-links">
                  <a href={p.gh} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="GitHub"><Github size={18} /></a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="Live Demo"><ExternalLink size={18} /></a>
                  )}
                </div>
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-description">{p.desc}</p>
              <div className="project-tech">{p.tech.map(t => <span className="tech-tag" key={t}>{t}</span>)}</div>
            </AnimateOnScroll>
          ))}
          <AnimateOnScroll className="project-card project-card-cta">
            <div className="project-card-glow"></div>
            <div className="project-cta-content">
              <div className="project-icon"><PlusCircle size={24} /></div>
              <h3 className="project-title">More Coming Soon</h3>
              <p className="project-description">Currently building more projects. Check my GitHub for the latest work.</p>
              <a href="https://github.com/tiwari412-coder" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm"><Github size={16} />View GitHub</a>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
