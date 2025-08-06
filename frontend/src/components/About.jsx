import React from 'react';
import './About.css';

const AboutUs = () => {
  return (
    <section className="about-us" id="about">
      <div className="about-container">
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            Basti Ki Pathshala is a non-profit initiative focused on providing free education to underprivileged children in urban slums. Our mission is to empower these children by ensuring they have access to quality learning, moral support, and the guidance necessary to thrive in life.
          </p>
        </div>
        <div className="about-image">
          <img src="https://bastikipathshala.org/wp-content/uploads/2024/02/image-1024x653.jpg" alt="Children learning in open class" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
