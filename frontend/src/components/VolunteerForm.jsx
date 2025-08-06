import React, { useState } from 'react';
import './VolunteerForm.css';

const VolunteerForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age:'',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for volunteering!');
   
    setFormData({ name: '', age: '', email: '', message: '' });
  };

  return (
    <section className="volunteer" id="volunteer">
      <div className="volunteer-container">
        <h2>Volunteer With Us</h2>
        <p>Join us in making a difference in the lives of children.</p>
        <form className="volunteer-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />          
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Why do you want to volunteer?"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
};

export default VolunteerForm;
