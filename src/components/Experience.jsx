import { BrainCircuit, Binary } from 'lucide-react'
import AnimateOnScroll from './AnimateOnScroll'

const experiences = [
  {
    icon: <BrainCircuit size={16} />,
    date: '2026',
    title: 'AI & ML Learning with Python',
    org: 'Training Program · VENURA TECH',
    points: [
      'Completed structured training covering core AI/ML concepts — supervised learning, model evaluation, and data preprocessing.',
      'Applied Python, NumPy, Pandas, and scikit-learn to build and evaluate machine learning models.',
    ],
  },
  {
    icon: <Binary size={16} />,
    date: '2026',
    title: 'Advanced Mastering in DSA',
    org: 'Internship Training Program',
    points: [
      'Strengthened problem-solving ability through intensive practice in advanced data structures and algorithms, including trees, graphs, and dynamic programming.',
      "Designed and developed a Smart Route Optimization System as the capstone project, applying graph-based algorithms (Dijkstra's / A*) to compute optimal routes.",
    ],
  },
]

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <AnimateOnScroll className="section-header">
          <span className="section-tag">&lt;experience&gt;</span>
          <h2 className="section-title">Experience & <span className="text-gradient">Training</span></h2>
          <p className="section-subtitle">Hands-on programs that shaped my skills</p>
        </AnimateOnScroll>
        <div className="timeline">
          {experiences.map((item, i) => (
            <AnimateOnScroll key={i} className="timeline-item">
              <div className="timeline-marker">{item.icon}</div>
              <div className="timeline-card">
                <div className="timeline-date">{item.date}</div>
                <h3>{item.title}</h3>
                <p className="timeline-org">{item.org}</p>
                <ul className="timeline-points">
                  {item.points.map((p, idx) => <li key={idx}>{p}</li>)}
                </ul>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
