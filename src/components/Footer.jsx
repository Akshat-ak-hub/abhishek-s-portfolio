import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-left">
          <a href="#hero" className="nav-logo">
            <span className="logo-bracket">&lt;</span>Abhishek<span className="logo-bracket"> /&gt;</span>
          </a>
          <p>Built with precision, animation, and a love for clean code.</p>
        </div>
        <div className="footer-center">
          <p>© {new Date().getFullYear()} Abhishek Kumar Tiwari. All rights reserved.</p>
        </div>
        <div className="footer-right">
          <a href="https://github.com/tiwari412-coder" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://linkedin.com/in/abhishek-kumar-tiwari" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href="mailto:24bcs10214@cuchd.in" className="social-icon" aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
