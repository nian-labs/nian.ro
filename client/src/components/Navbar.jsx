import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import LoaderLogo from './LoaderLogo';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname === '/') {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '/');
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${sectionId}`);
      }
      return;
    }

    navigate(sectionId === 'home' ? '/' : `/#${sectionId}`);
  };

  const isHome = location.pathname === '/';
  const isArchitecture = location.pathname.startsWith('/architecture');
  const isArticles = location.pathname.startsWith('/articles');

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-wrapper">
        <a href="/" className="logo" onClick={(e) => handleSectionClick(e, 'home')}>
          <LoaderLogo className="nav-svg-logo" />
        </a>

        <div className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''}`} style={mobileMenuOpen ? { display: 'flex', flexDirection: 'column', position: 'absolute', top: '100%', left: 0, width: '100%', background: 'var(--nav-bg)', padding: '20px' } : {}}>
          <a href="/#home" className={isHome ? 'active' : ''} onClick={(e) => handleSectionClick(e, 'home')}>Home</a>
          <a href="/#about" onClick={(e) => handleSectionClick(e, 'about')}>About</a>
          <a href="/#skills" onClick={(e) => handleSectionClick(e, 'skills')}>Skills</a>
          <a href="/#resume" onClick={(e) => handleSectionClick(e, 'resume')}>Experience</a>
          <a href="/#portfolio" className={isArchitecture ? 'active' : ''} onClick={(e) => handleSectionClick(e, 'portfolio')}>Portfolio</a>
          <a href="/#service" onClick={(e) => handleSectionClick(e, 'service')}>Solutions</a>
          <Link to="/articles" className={isArticles ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>Articles</Link>
          <a href="/#contact" onClick={(e) => handleSectionClick(e, 'contact')}>Contact</a>
        </div>

        {/* <div className="nav-btn">
          <a href="/cv.pdf" className="btn-download" download aria-label="Download CV PDF">Download CV</a>
        </div> */}

        <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <i className="fa-solid fa-bars"></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;