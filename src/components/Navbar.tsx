import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-title">★ USMC HQ ★</span>
          <span className="brand-subtitle">[1940s]</span>
        </div>

        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <li><button onClick={() => scrollToSection('hero')}>HQ</button></li>
          <li><button onClick={() => scrollToSection('command')}>Command Structure</button></li>
          <li><button onClick={() => scrollToSection('enlist')}>Enlistment</button></li>
          <li><button onClick={() => scrollToSection('archives')}>Archives</button></li>
        </ul>
      </div>
    </nav>
  );
}
