import React from 'react';
import './Intern.css';

const interns = [
  {
    name: "Ritika Patel",

    testimonial: "Basti ki Pathshala gave me a life-changing experience...",
  },
  {
    name: "Mohit Kumar",
 
    testimonial: "Teaching here helped me understand the power of service.",
  },
  {
    name: "Aarti Sharma",
  
    testimonial: "It was amazing to connect with children and give back.",
  },
];

const InternInsights = () => {
  return (
    <section id="intern-insights" className="intern-insights">
      <h2>Intern Insights</h2>
      <div className="intern-grid">
        {interns.map((intern, idx) => (
          <div className="intern-card" key={idx}>
           
            <h3>{intern.name}</h3>
            <p>{intern.testimonial}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InternInsights;
