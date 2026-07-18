import { Trophy, MapPin, Code2, Clock, Award, Droplets, Cpu, Leaf } from 'lucide-react'
import AnimateOnScroll from './AnimateOnScroll'

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <AnimateOnScroll className="section-header">
          <span className="section-tag">&lt;achievements&gt;</span>
          <h2 className="section-title">Awards & <span className="text-gradient">Achievements</span></h2>
          <p className="section-subtitle">Recognition for innovation and problem-solving</p>
        </AnimateOnScroll>
        <AnimateOnScroll className="achievement-showcase">
          <div className="achievement-card-featured">
            <div className="achievement-glow"></div>
            <div className="achievement-icon-large"><Trophy size={26} /></div>
            <div className="achievement-details">
              <h3>9th Rank — Odoo x Amalthea Hackathon</h3>
              <div className="achievement-location"><MapPin size={14} />IIT Gandhinagar · 2025</div>
              <p>Built a production-ready full-stack expense management web app within an 8-hour window, placing 9th among all competing teams.</p>
              <div className="achievement-highlights">
                {[{ icon: <Code2 size={16} />, t: 'Full-Stack Web App' },{ icon: <Clock size={16} />, t: '8-Hour Build Window' },{ icon: <Award size={16} />, t: '9th of All Teams' },{ icon: <Trophy size={16} />, t: 'Expense Management' }].map(h => (
                  <div className="highlight-item" key={h.t}>{h.icon}<span>{h.t}</span></div>
                ))}
              </div>
            </div>
          </div>
          <div className="achievement-card-featured">
            <div className="achievement-glow"></div>
            <div className="achievement-icon-large"><Droplets size={26} /></div>
            <div className="achievement-details">
              <h3>Participant — Zinnovatio 3.0</h3>
              <div className="achievement-location"><MapPin size={14} />National Innovation Competition · 2025</div>
              <p>Presented BIOLINK, recognized for its innovative IoT + AI application in environmental conservation and real-time water-quality monitoring.</p>
              <div className="achievement-highlights">
                {[{ icon: <Cpu size={16} />, t: 'IoT + AI Innovation' },{ icon: <Droplets size={16} />, t: 'Water-Quality Monitoring' },{ icon: <Leaf size={16} />, t: 'Environmental Impact' },{ icon: <Award size={16} />, t: 'National Recognition' }].map(h => (
                  <div className="highlight-item" key={h.t}>{h.icon}<span>{h.t}</span></div>
                ))}
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
