import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (e, href, idx) => {
    const target = document.querySelector(href);
    if (target) {
      const cls = idx % 2 === 0 ? 'section-enter-left' : 'section-enter-right';
      target.classList.remove('section-enter-left', 'section-enter-right');
      void target.offsetWidth;
      target.classList.add(cls);
      target.addEventListener('animationend', () => target.classList.remove(cls), { once: true });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-bracket">&lt;</span>Abhishek<span className="logo-bracket"> /&gt;</span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`nav-link${activeSection === item.href.slice(1) ? ' active' : ''}`}
                onClick={(e) => handleNavClick(e, item.href, idx)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, '#contact', 0)}>Hire Me</a>
          <button
            className={`nav-toggle${menuOpen ? ' active' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      <div className={`mobile-nav-overlay${menuOpen ? ' active' : ''}`}>
        <div className="mobile-nav-content">
          {NAV_ITEMS.map((item, idx) => (
            <a key={item.label} href={item.href} className="mobile-nav-link" onClick={(e) => handleNavClick(e, item.href, idx)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="mobile-nav-cta" onClick={(e) => handleNavClick(e, '#contact', 0)}>Hire Me</a>
        </div>
      </div>
    </nav>
  );
}
