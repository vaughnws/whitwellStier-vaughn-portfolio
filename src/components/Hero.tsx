import React, { useState, useEffect } from 'react';
import { useInterval } from '../hooks/useInterval';
import { flavorTexts, codeSnippets } from '../utils/data';

const Hero: React.FC = () => {
  const [flavorTextIndex, setFlavorTextIndex] = useState(0);
  const [codeIndex, setCodeIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = 'Full Stack Developer';

  // Typewriter effect
  useEffect(() => {
    let timeout: number;

    if (!isDeleting && typewriterText.length < fullText.length) {
      timeout = setTimeout(() => {
        setTypewriterText(fullText.slice(0, typewriterText.length + 1));
      }, 150);
    } else if (isDeleting && typewriterText.length > 0) {
      timeout = setTimeout(() => {
        setTypewriterText(fullText.slice(0, typewriterText.length - 1));
      }, 100);
    } else if (!isDeleting && typewriterText.length === fullText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typewriterText.length === 0) {
      setIsDeleting(false);
    }

    return () => clearTimeout(timeout);
  }, [typewriterText, isDeleting]);

  // Rotate flavor text every 30 seconds
  useInterval(() => {
    setFlavorTextIndex((prev) => (prev + 1) % flavorTexts.length);
  }, 30000);

  // Rotate code snippets every 10 seconds
  useInterval(() => {
    setCodeIndex((prev) => (prev + 1) % codeSnippets.length);
  }, 10000);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentSnippet = codeSnippets[codeIndex];

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Vaughn WS</h1>
          <div className="typewriter">
            <p>
              <span className="typewriter-text">{typewriterText}</span>
            </p>
          </div>
          <p className="hero-description">{flavorTexts[flavorTextIndex]}</p>
          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={() => scrollToSection('contact')}
            >
              Get in touch
            </button>
            <button
              className="secondary-button"
              onClick={() => scrollToSection('projects')}
            >
              View my work
            </button>
          </div>
        </div>

        <div className="code-snippet">
          <div className="code-header">
            <div className="code-dot red"></div>
            <div className="code-dot yellow"></div>
            <div className="code-dot green"></div>
          </div>
          <pre>{currentSnippet.code}</pre>
        </div>
      </div>
    </section>
  );
};

export default Hero;
