import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} Basti Ki Pathshala. All rights reserved.</p>
        <p>Made with ❤️ for a better tomorrow.</p>
      </div>
    </footer>
  );
};

export default Footer;
