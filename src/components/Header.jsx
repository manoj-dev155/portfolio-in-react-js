import React, { useState, useEffect } from 'react';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <div className="header-inner">
        <a href="#hero" className="logo">
          <img src="projects/avater.png" alt="MK Avatar" />
        </a>

        <nav>
          <ul>
            <li><a href="#hero" className="nav-link">&lt;/Home&gt;</a></li>
            <li><a href="#about" className="nav-link">&lt;/AboutMe&gt;</a></li>
            <li><a href="#experience" className="nav-link">&lt;/Experience&gt;</a></li>
            <li><a href="#skills" className="nav-link">&lt;/Skills&gt;</a></li>
            <li><a href="#projects" className="nav-link">&lt;/Projects&gt;</a></li>
          </ul>
        </nav>

        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          id="hamburger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>

      <div className={`mobile-nav${menuOpen ? ' open' : ''}`} id="mobile-nav">
        <ul>
          <li><a href="#hero" className="mobile-link" onClick={closeMenu}>&lt;/Home&gt;</a></li>
          <li><a href="#about" className="mobile-link" onClick={closeMenu}>&lt;/AboutMe&gt;</a></li>
          <li><a href="#experience" className="mobile-link" onClick={closeMenu}>&lt;/Experience&gt;</a></li>
          <li><a href="#skills" className="mobile-link" onClick={closeMenu}>&lt;/Skills&gt;</a></li>
          <li><a href="#projects" className="mobile-link" onClick={closeMenu}>&lt;/Projects&gt;</a></li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
