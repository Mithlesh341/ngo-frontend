import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Welcome to Basti ki Pathshala</h1>
          <p>Empowering the future through free education for all.</p>
          <a href="#volunteer" className="hero-button">Become a Volunteer</a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
