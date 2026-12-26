import React from 'react';
import './Hero.css';
import heroImage from '../../assets/Me.jpg';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>Carla N. Hacuman</h1>
          <p className="subtitle">IT Graduate | Web Developer | Graphic Design &amp; Quality Control</p>
          <p className="description">
            An IT graduate with experience in web development, graphic design, and quality control. Passionate about creating functional, visually appealing designs and continuously learning new skills. Detail-oriented, adaptable, and always eager to take on new challenges.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn">Contact Me</a>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="hero-card-floating">
            <div className="hero-card-glow"></div>
            <div className="hero-card">
              <img src={heroImage} alt="Carla N. Hacuman" className="hero-img-element" />
            </div>
            {/* Elegant spinning/glowing rings */}
            <div className="hero-ring hero-ring-1"></div>
            <div className="hero-ring hero-ring-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
