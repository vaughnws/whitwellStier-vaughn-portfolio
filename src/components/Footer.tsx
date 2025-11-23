import React from 'react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer>
      <div className="footer-content">
        <div className="footer-logo" onClick={scrollToTop}>
          VWS<span style={{ color: 'var(--color-accent)' }}>.</span>
        </div>

        <nav className="footer-nav">
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>
            About
          </a>
          <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>
            Projects
          </a>
          <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>
            Skills
          </a>
          <a href="#setup" onClick={(e) => { e.preventDefault(); scrollToSection('setup'); }}>
            Setup
          </a>
          <a href="#github" onClick={(e) => { e.preventDefault(); scrollToSection('github'); }}>
            GitHub
          </a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
            Contact
          </a>
        </nav>

        <p>&copy; {new Date().getFullYear()} Vaughn WS. All rights reserved.</p>
        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
          Built with React, TypeScript, and passion. Deployed with Docker.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
