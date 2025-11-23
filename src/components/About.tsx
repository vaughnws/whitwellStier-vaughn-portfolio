import React, { useState } from 'react';
import { useInterval } from '../hooks/useInterval';
import { aboutImages, clientLogos, aboutText, projectlogos } from '../utils/data';

const About: React.FC = () => {
  const [imageIndex, setImageIndex] = useState(0);

  // Rotate images every 30 seconds
  useInterval(() => {
    setImageIndex((prev) => (prev + 1) % aboutImages.length);
  }, 30000);

  return (
    <section className="about" id="about">
      <div className="section-header">
        <h2>About Me</h2>
        <p>Get to know who I am and what I do</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          {aboutText.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="about-image-container">
          <img
            id="about-picture"
            src={aboutImages[imageIndex]}
            alt="Vaughn WS"
            key={imageIndex}
          />
        </div>
      </div>

      <div className="about-stats">
        <div className="stat-card">
          <div className="stat-number">20+</div>
          <div className="stat-label">Projects Completed</div>
          <div className="stat-logos">
            {Object.entries(projectlogos).map(([id, src]) => (
              <div key={id} className="logo-item">
                <img src={src} alt={`Project ${id}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-number">10+</div>
          <div className="stat-label">Happy Clients</div>
          <div className="stat-logos">
            {clientLogos.map((logo, index) => (
              <div key={index} className="logo-item">
                <img src={logo.src} alt={logo.alt} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
